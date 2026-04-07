import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { db } from "./db";
import { listings } from "@shared/schema";
import { sql } from "drizzle-orm";

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: false, limit: '50mb' }));

// Serve attached assets (images, etc)
import path from "path";
app.use('/attached_assets', express.static(path.resolve(import.meta.dirname, '../attached_assets')));

// Serve public directory (PDFs, brochures, etc)
app.use(express.static(path.resolve(import.meta.dirname, '../public')));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  try {
    const server = await registerRoutes(app);

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      log(`Error: ${message}`);
      res.status(status).json({ message });
    });

    // importantly only setup vite in development and after
    // setting up all the other routes so the catch-all route
    // doesn't interfere with the other routes
    if (app.get("env") === "development") {
      await setupVite(app, server);
    } else {
      serveStatic(app);
    }

    // ALWAYS serve the app on the port specified in the environment variable PORT
    // Other ports are firewalled. Default to 5000 if not specified.
    // this serves both the API and the client.
    // It is the only port that is not firewalled.
    const port = parseInt(process.env.PORT || '5000', 10);
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      log(`serving on port ${port}`);
      
      // Clean up incompatible sessions and auto-seed
      setImmediate(async () => {
        // First, clear any old/incompatible sessions from previous auth system
        try {
          await db.execute(sql`TRUNCATE TABLE sessions CASCADE`);
          log("🧹 Cleared old sessions");
        } catch (error: any) {
          log(`⚠️ Session cleanup error (non-fatal): ${error.message || error}`);
        }
        
        // Then auto-seed demo data if database is empty or data is corrupted
        try {
          const result = await db.select({ 
            count: sql<number>`count(*)`,
            validPrices: sql<number>`count(CASE WHEN price IS NOT NULL OR current_bid IS NOT NULL THEN 1 END)`
          }).from(listings);
          
          const count = Number(result[0]?.count || 0);
          const validPrices = Number(result[0]?.validPrices || 0);
          
          // Re-seed if database is empty OR has corrupted data (missing prices)
          if (count === 0 || validPrices < count * 0.5) {
            if (count > 0) {
              log(`🔄 Found ${count} listings but ${count - validPrices} have missing prices - clearing and re-seeding...`);
              await db.delete(listings);
            } else {
              log("🌱 Database empty - auto-seeding demo data...");
            }
            const { seedDemoData } = await import("./seed-demo-data");
            await seedDemoData();
            log("✅ Demo data seeded!");
          } else {
            log(`📊 Found ${count} valid listings - skipping seed`);
          }
        } catch (error: any) {
          log(`⚠️ Auto-seed error (non-fatal): ${error.message || error}`);
        }
        
        // Check and seed NFT/ONFA data separately
        try {
          const { nftListings } = await import("@shared/schema");
          const nftResult = await db.select({ 
            count: sql<number>`count(*)`
          }).from(nftListings);
          
          const nftCount = Number(nftResult[0]?.count || 0);
          
          if (nftCount === 0) {
            log("🎨 No ONFA NFT listings found - seeding NFT data...");
            const { seedDemoData } = await import("./seed-demo-data");
            await seedDemoData();
            log("✅ ONFA NFT data seeded!");
          } else {
            log(`🎨 Found ${nftCount} ONFA NFT listings`);
          }
        } catch (error: any) {
          log(`⚠️ ONFA seed error (non-fatal): ${error.message || error}`);
        }
        
        // Ensure the Apple review demo account always exists with the correct password
        try {
          const { users } = await import("@shared/schema");
          const { eq } = await import("drizzle-orm");
          const { scrypt, randomBytes } = await import('crypto');
          const { promisify } = await import('util');
          const scryptAsync = promisify(scrypt);
          const salt = randomBytes(16).toString('hex');
          const buf = await scryptAsync('test65432!', salt, 64) as Buffer;
          const hashedPassword = `${buf.toString('hex')}.${salt}`;
          const existing = await db.select({ id: users.id }).from(users).where(eq(users.username, 'test_account')).limit(1);
          if (existing.length > 0) {
            await db.update(users).set({ password: hashedPassword, updatedAt: new Date() }).where(eq(users.username, 'test_account'));
          } else {
            await db.insert(users).values({
              username: 'test_account',
              password: hashedPassword,
              email: 'reviewer@mettiart.test',
              firstName: 'Demo',
              lastName: 'Account',
              accountType: 'individual',
            });
          }
          log('👤 Demo account ready: test_account / test65432!');
        } catch (error: any) {
          log(`⚠️ Demo account setup error (non-fatal): ${error.message || error}`);
        }

        // Check and seed brand categories for fake detection training
        try {
          const { brandCategories } = await import("@shared/schema");
          const brandResult = await db.select({ 
            count: sql<number>`count(*)`
          }).from(brandCategories);
          
          const brandCount = Number(brandResult[0]?.count || 0);
          
          if (brandCount === 0) {
            log("🏷️ No brand categories found - seeding luxury brands...");
            
            const luxuryBrands = [
              { name: "Louis Vuitton", description: "French luxury fashion house and company" },
              { name: "Gucci", description: "Italian luxury fashion house" },
              { name: "Chanel", description: "French luxury fashion house" },
              { name: "Hermès", description: "French luxury goods manufacturer" },
              { name: "Prada", description: "Italian luxury fashion house" },
              { name: "Dior", description: "French luxury goods company" },
              { name: "Burberry", description: "British luxury fashion house" },
              { name: "Fendi", description: "Italian luxury fashion house" },
              { name: "Balenciaga", description: "Spanish luxury fashion house" },
              { name: "Rolex", description: "Swiss luxury watchmaker" },
              { name: "Cartier", description: "French luxury goods conglomerate" },
              { name: "Tiffany & Co.", description: "American luxury jewelry company" },
              { name: "Versace", description: "Italian luxury fashion company" },
              { name: "Givenchy", description: "French luxury fashion house" },
              { name: "Saint Laurent", description: "French luxury fashion house" },
            ];
            
            for (const brand of luxuryBrands) {
              await db.insert(brandCategories).values(brand);
            }
            
            log(`✅ Seeded ${luxuryBrands.length} luxury brand categories!`);
          } else {
            log(`🏷️ Found ${brandCount} brand categories`);
          }
        } catch (error: any) {
          log(`⚠️ Brand seed error (non-fatal): ${error.message || error}`);
        }
      });
    });
  } catch (error: any) {
    log(`FATAL: Server failed to start - ${error.message || error}`);
    console.error("Full error:", error);
    process.exit(1);
  }
})();
