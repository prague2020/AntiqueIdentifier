import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import { storage } from "./storage";
import { db } from "./db";
import { users, insertPosSaleSchema, listings, transactions, brandCategories, brandSamples, insertBrandCategorySchema, type BrandCategory, type BrandSample, brandLabels, trainingSamples, insertBrandLabelSchema, insertTrainingSampleSchema, type BrandLabel, type TrainingSample, authCheckpoints, authSessions, authCheckpointResults, humanAuthRequests, bugs, insertBugSchema, fieldReports, insertFieldReportSchema } from "@shared/schema";
import { eq, and, ne, sql, inArray } from "drizzle-orm";
import { setupAuth } from "./auth";

// Middleware to check if user is authenticated
function isAuthenticated(req: any, res: any, next: any) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).send('Unauthorized');
}
import { nyckelClient, extractLabel } from "./nyckelClient";
import { enhancedSearchService } from "./enhancedSearchService";
import { importService } from "./importService";
import { syncBrandToNyckel, syncAllBrandsToNyckel, getSyncStatus, getSyncProgress, isSyncRunning, uploadTrainingImageToBrand } from "./nyckel-sync";
import { onfaApi, type ONFAListing, type ONFAUserAsset } from "./onfa-api";
import { buildBrandDatabase, getMasterListPlan, getTotalBrandsCount, getTotalProductsCount, getTotalLabelsCount, LUXURY_BRAND_MASTER_LIST, populateLabelImages, getLabelsNeedingImagesCount, runFullAutomatedImagePopulation, getBackgroundJobStatus, runNyckelBackfillJob, getBackfillJobStatus } from "./brand-builder";
import { findMatchingBrand } from "./brandMatcher";
import multer from "multer";
import { z } from "zod";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-09-30.clover",
});

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Backup download route
  app.get('/download-backup', async (req, res) => {
    const path = await import('path');
    const fs = await import('fs');
    const backupPath = path.join(process.cwd(), 'public', 'metti-backup-20260106.tar.gz');
    if (fs.existsSync(backupPath)) {
      res.download(backupPath, 'metti-backup-20260106.tar.gz');
    } else {
      res.status(404).send('Backup file not found');
    }
  });

  app.get('/api/bugs', async (_req, res) => {
    try {
      const allBugs = await db.select().from(bugs).orderBy(bugs.createdAt);
      res.json(allBugs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/bugs', async (req, res) => {
    try {
      const parsed = insertBugSchema.parse(req.body);
      const [newBug] = await db.insert(bugs).values(parsed).returning();
      res.json(newBug);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch('/api/bugs/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { completed } = req.body;
      const [updated] = await db.update(bugs).set({ completed }).where(eq(bugs.id, id)).returning();
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete('/api/bugs/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await db.delete(bugs).where(eq(bugs.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/api/field-reports', async (_req, res) => {
    try {
      const reports = await db.select().from(fieldReports).orderBy(fieldReports.createdAt);
      res.json(reports);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/field-reports', async (req, res) => {
    try {
      const parsed = insertFieldReportSchema.parse(req.body);
      const [report] = await db.insert(fieldReports).values(parsed).returning();
      res.json(report);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/api/field-reports/stats', async (_req, res) => {
    try {
      const total = await db.select({ count: sql<number>`count(*)` }).from(fieldReports);
      const byVerdict = await db.select({
        verdict: fieldReports.userVerdict,
        count: sql<number>`count(*)`
      }).from(fieldReports).groupBy(fieldReports.userVerdict);
      res.json({ total: total[0]?.count || 0, byVerdict });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Business overview HTML page
  app.get('/business-overview', async (req, res) => {
    const fs = await import('fs');
    const path = await import('path');
    const filePath = path.join(process.cwd(), 'METTI_ART_BUSINESS_OVERVIEW.md');
    
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      // Simple markdown to HTML conversion
      const html = content
        .replace(/^# (.*$)/gm, '<h1>$1</h1>')
        .replace(/^## (.*$)/gm, '<h2>$1</h2>')
        .replace(/^### (.*$)/gm, '<h3>$1</h3>')
        .replace(/^#### (.*$)/gm, '<h4>$1</h4>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/```[\s\S]*?```/g, (match) => `<pre>${match.slice(3, -3)}</pre>`)
        .replace(/\|(.+)\|/g, (match) => `<tr>${match.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('')}</tr>`)
        .replace(/^- (.*$)/gm, '<li>$1</li>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/---/g, '<hr>');
      
      res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Metti Art Business Overview</title>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 900px; margin: 0 auto; padding: 40px 20px; line-height: 1.6; color: #333; }
    h1 { color: #1a365d; border-bottom: 3px solid #3182ce; padding-bottom: 10px; }
    h2 { color: #2c5282; margin-top: 40px; }
    h3 { color: #2b6cb0; }
    table { border-collapse: collapse; width: 100%; margin: 20px 0; }
    td, th { border: 1px solid #e2e8f0; padding: 12px; text-align: left; }
    tr:nth-child(even) { background: #f7fafc; }
    pre { background: #1a202c; color: #e2e8f0; padding: 20px; border-radius: 8px; overflow-x: auto; }
    li { margin: 8px 0; }
    hr { border: none; border-top: 2px solid #e2e8f0; margin: 40px 0; }
    strong { color: #2d3748; }
  </style>
</head>
<body>
${html}
</body>
</html>`);
    } catch (err) {
      res.status(404).send('File not found');
    }
  });

  // Stripe webhook - MUST be before express.json() middleware
  app.post('/api/webhooks/stripe', 
    express.raw({ type: 'application/json' }),
    async (req, res) => {
      const sig = req.headers['stripe-signature'];
      
      if (!sig) {
        console.log('Webhook error: No signature provided');
        return res.status(400).send('No signature');
      }

      let event;
      try {
        // Parse the raw body as JSON
        const payload = req.body.toString('utf8');
        event = JSON.parse(payload);
        
        console.log(`Webhook received: ${event.type}`);
        
        // Handle the event
        if (event.type === 'checkout.session.completed') {
          const session = event.data.object;
          
          console.log('Processing checkout.session.completed:', {
            sessionId: session.id,
            metadata: session.metadata,
            amountTotal: session.amount_total,
          });

          // Handle human authentication payment — separate flow from marketplace
          if (session.metadata?.type === 'human_authentication') {
            const { userId, brandName, productName, imageUrl } = session.metadata;
            const existing = await db.select().from(humanAuthRequests)
              .where(eq(humanAuthRequests.stripeSessionId, session.id));
            if (existing.length === 0) {
              await db.insert(humanAuthRequests).values({
                userId: userId || null,
                stripeSessionId: session.id,
                brandName,
                productName,
                imageUrl: imageUrl || null,
                status: 'pending',
              });
              console.log(`Human auth request created for user ${userId}: ${brandName} ${productName}`);
            }
            return res.json({ received: true });
          }
          
          // Marketplace purchase flow
          const listingId = parseInt(session.metadata.listingId);
          const buyerId = session.metadata.buyerId;
          const sellerId = session.metadata.sellerId;
          const commissionRate = parseFloat(session.metadata.commissionRate);
          const commissionAmount = parseFloat(session.metadata.commissionAmount);
          const sellerPayout = parseFloat(session.metadata.sellerPayout);
          const isAuction = session.metadata.isAuction === 'true';
          const reserveFee = session.metadata.reserveFee ? parseFloat(session.metadata.reserveFee) : 0;
          
          const totalPaid = session.amount_total / 100;
          const salePrice = isAuction ? totalPaid - reserveFee : totalPaid;
          
          const existingTransaction = await storage.getTransactionByListing(listingId);
          if (existingTransaction) {
            console.log(`Transaction already exists for listing ${listingId}`);
            return res.json({ received: true, message: 'Transaction already processed' });
          }
          
          if (isAuction && reserveFee > 0) {
            await storage.markReserveFeePaid(listingId);
            console.log(`Marked reserve fee as paid for listing ${listingId}`);
          }
          
          const transaction = await storage.createTransaction({
            listingId,
            buyerId,
            sellerId,
            salePrice: salePrice.toString(),
            commissionRate: commissionRate.toString(),
            commissionAmount: commissionAmount.toString(),
            sellerPayout: sellerPayout.toString(),
            stripePaymentId: session.payment_intent as string,
            status: 'completed',
          });
          
          await storage.updateListingStatus(listingId, 'sold');
          
          const commissionType = isAuction ? '10%' : '2.5%';
          console.log(`${isAuction ? 'Auction' : 'Fixed-price'} transaction created for listing ${listingId}, sale price: $${salePrice}, commission: ${commissionType}, reserve fee: $${reserveFee}`);

          const seller = await storage.getUser(sellerId);
          if (seller && seller.stripeAccountId && seller.stripePayoutsEnabled) {
            try {
              const transfer = await stripe.transfers.create({
                amount: Math.round(parseFloat(transaction.sellerPayout) * 100),
                currency: 'usd',
                destination: seller.stripeAccountId,
                transfer_group: `transaction_${transaction.id}`,
                metadata: {
                  transactionId: transaction.id.toString(),
                  sellerId: seller.id,
                },
              });
              
              await storage.createPayout({
                sellerId: seller.id,
                transactionId: transaction.id,
                amount: transaction.sellerPayout,
                stripeTransferId: transfer.id,
                status: 'completed',
                completedAt: new Date(),
              });
              
              console.log(`Automatic payout processed for seller ${seller.id}: $${transaction.sellerPayout}`);
            } catch (error: any) {
              await storage.createPayout({
                sellerId: seller.id,
                transactionId: transaction.id,
                amount: transaction.sellerPayout,
                status: 'failed',
                failureReason: error.message,
              });
              console.error(`Automatic payout failed for seller ${seller.id}:`, error);
            }
          }
        }
        
        res.json({ received: true });
      } catch (err: any) {
        console.error('Webhook error:', err.message, err.stack);
        return res.status(400).send(`Webhook Error: ${err.message}`);
      }
    }
  );

  // Auth middleware
  await setupAuth(app);

  // Admin middleware
  const isAdmin = async (req: any, res: any, next: any) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Authentication required" });
    }
    
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || !user.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      next();
    } catch (error) {
      console.error("Error checking admin status:", error);
      res.status(500).json({ message: "Failed to verify admin status" });
    }
  };

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Admin routes
  app.get('/api/admin/check', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      res.json({ isAdmin: user?.isAdmin || false });
    } catch (error) {
      console.error("Error checking admin status:", error);
      res.status(500).json({ message: "Failed to check admin status" });
    }
  });

  app.get('/api/admin/settings', isAdmin, async (req: any, res) => {
    try {
      await storage.initializeDefaultSettings();
      const settings = await storage.getAdminSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching admin settings:", error);
      res.status(500).json({ message: "Failed to fetch admin settings" });
    }
  });

  app.patch('/api/admin/settings/:key', isAdmin, async (req: any, res) => {
    try {
      const { key } = req.params;
      const { value } = req.body;

      if (!value || typeof value !== 'string') {
        return res.status(400).json({ message: "Missing or invalid value" });
      }

      const numericValue = parseFloat(value);
      if (isNaN(numericValue) || numericValue < 0) {
        return res.status(400).json({ message: "Value must be a positive number" });
      }

      const validKeys = ['fixed_price_commission', 'auction_commission', 'reserve_fee'];
      if (!validKeys.includes(key)) {
        return res.status(400).json({ message: "Invalid setting key" });
      }

      const setting = await storage.upsertAdminSetting(key, value);
      res.json(setting);
    } catch (error) {
      console.error("Error updating admin setting:", error);
      res.status(500).json({ message: "Failed to update admin setting" });
    }
  });

  // --- Auth Review Queue ---

  // GET all human auth requests (admin)
  app.get('/api/admin/auth-reviews', isAdmin, async (req: any, res) => {
    try {
      const requests = await db.select().from(humanAuthRequests)
        .orderBy(humanAuthRequests.createdAt);
      res.json(requests);
    } catch (error) {
      console.error('Error fetching auth reviews:', error);
      res.status(500).json({ message: 'Failed to fetch auth reviews' });
    }
  });

  // PATCH human auth request — submit verdict
  app.patch('/api/admin/auth-reviews/:id', isAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const { adminVerdict, adminNotes, status } = req.body;
      const adminId = req.user.id;
      const [updated] = await db.update(humanAuthRequests)
        .set({
          adminVerdict: adminVerdict || null,
          adminNotes: adminNotes || null,
          status: status || 'completed',
          adminId,
          completedAt: new Date(),
        })
        .where(eq(humanAuthRequests.id, id))
        .returning();
      res.json(updated);
    } catch (error) {
      console.error('Error updating auth review:', error);
      res.status(500).json({ message: 'Failed to update auth review' });
    }
  });

  // GET all completed AI auth sessions (admin)
  app.get('/api/admin/ai-auth-sessions', isAdmin, async (req: any, res) => {
    try {
      const sessions = await db.select().from(authSessions)
        .orderBy(authSessions.createdAt);
      res.json(sessions);
    } catch (error) {
      console.error('Error fetching AI auth sessions:', error);
      res.status(500).json({ message: 'Failed to fetch AI auth sessions' });
    }
  });

  // PATCH AI auth session — admin override verdict
  app.patch('/api/admin/ai-auth-sessions/:id/override', isAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const { adminOverrideVerdict, adminOverrideNotes } = req.body;
      const [updated] = await db.update(authSessions)
        .set({
          adminOverrideVerdict: adminOverrideVerdict || null,
          adminOverrideNotes: adminOverrideNotes || null,
          adminOverrideAt: new Date(),
        })
        .where(eq(authSessions.id, id))
        .returning();
      res.json(updated);
    } catch (error) {
      console.error('Error overriding AI auth session:', error);
      res.status(500).json({ message: 'Failed to override session' });
    }
  });

  app.post('/api/admin/create-first-admin', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const allUsers = await db.select().from(users).where(eq(users.isAdmin, true));
      
      if (allUsers.length > 0) {
        return res.status(403).json({ message: "Admin users already exist" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      await storage.upsertUser({
        ...user,
        isAdmin: true,
      });

      res.json({ message: "You are now an admin", success: true });
    } catch (error) {
      console.error("Error creating first admin:", error);
      res.status(500).json({ message: "Failed to create first admin" });
    }
  });

  // Seed demo data endpoint - no admin required
  app.post('/api/admin/seed-demo-data', async (req: any, res) => {
    try {
      console.log("🌱 Seeding demo data...");

      // Create demo user
      const [demoUser] = await db
        .insert(users)
        .values({
          id: "demo-user-001",
          email: "demo@antiqueauction.com",
          firstName: "Demo",
          lastName: "Seller",
          accountType: "dealer",
        })
        .onConflictDoNothing()
        .returning();
      
      const demoUserId = demoUser?.id || "demo-user-001";

      // Insert auction listings (8 total)
      await db.insert(listings).values([
        {
          userId: demoUserId,
          itemName: "18th Century Chinese Porcelain Vase",
          category: "Ceramics",
          description: "Exquisite Qing Dynasty blue and white porcelain vase with intricate dragon motifs.",
          imageUrl: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800",
          listingType: "auction",
          reservePrice: "8500.00",
          currentBid: "7200.00",
          marketPrice: "12000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "Victorian Mahogany Dining Table",
          category: "Furniture",
          description: "Magnificent Victorian mahogany extending dining table, circa 1880.",
          imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800",
          listingType: "auction",
          reservePrice: "3500.00",
          currentBid: "2800.00",
          marketPrice: "5000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "Art Deco Diamond and Sapphire Ring",
          category: "Jewelry",
          description: "Stunning Art Deco platinum ring featuring a 2.5 carat central diamond.",
          imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
          listingType: "auction",
          reservePrice: "15000.00",
          currentBid: "12500.00",
          marketPrice: "18000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "19th Century Oil Painting - European Landscape",
          category: "Art",
          description: "Original oil painting on canvas depicting a pastoral European landscape.",
          imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
          listingType: "auction",
          reservePrice: "6000.00",
          currentBid: "4500.00",
          marketPrice: "8500.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "First Edition Rare Book Collection",
          category: "Books",
          description: "Collection of 12 first edition rare books including works by Charles Dickens.",
          imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
          listingType: "auction",
          reservePrice: "4200.00",
          currentBid: "3500.00",
          marketPrice: "6000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "Antique Persian Silk Rug",
          category: "Textiles",
          description: "Hand-knotted Persian silk rug from Isfahan, circa 1920.",
          imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
          listingType: "auction",
          reservePrice: "12000.00",
          currentBid: "9800.00",
          marketPrice: "16000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "Venetian Crystal Chandelier",
          category: "Glass",
          description: "Magnificent Venetian crystal chandelier, early 20th century.",
          imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
          listingType: "auction",
          reservePrice: "7500.00",
          currentBid: "6200.00",
          marketPrice: "10000.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        },
        {
          userId: demoUserId,
          itemName: "Sterling Silver Tea Service",
          category: "Silver",
          description: "Complete Georgian sterling silver tea service by Paul Storr, London 1820.",
          imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=800",
          listingType: "auction",
          reservePrice: "5500.00",
          currentBid: "4300.00",
          marketPrice: "7500.00",
          status: "active",
          auctionEndDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        },
        // Fixed-price catalog items (6 total)
        {
          userId: demoUserId,
          itemName: "Vintage Omega Seamaster Watch",
          category: "Jewelry",
          description: "Pristine Omega Seamaster automatic watch from 1965. Recently serviced.",
          imageUrl: "https://images.unsplash.com/photo-1548171915-e79a380a2a4a?w=800",
          listingType: "fixed",
          marketPrice: "3200.00",
          status: "active",
        },
        {
          userId: demoUserId,
          itemName: "French Art Nouveau Vase",
          category: "Ceramics",
          description: "Signed Emile Gallé cameo glass vase with floral motif, circa 1900.",
          imageUrl: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
          listingType: "fixed",
          marketPrice: "2800.00",
          status: "active",
        },
        {
          userId: demoUserId,
          itemName: "Antique Leather-Bound Encyclopedia Set",
          category: "Books",
          description: "Complete 1911 Britannica Encyclopedia, 29 volumes in excellent condition.",
          imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
          listingType: "fixed",
          marketPrice: "1500.00",
          status: "active",
        },
        {
          userId: demoUserId,
          itemName: "Ming Dynasty Reproduction Vase",
          category: "Ceramics",
          description: "High-quality 19th century reproduction of Ming Dynasty blue and white vase.",
          imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
          listingType: "fixed",
          marketPrice: "950.00",
          status: "active",
        },
        {
          userId: demoUserId,
          itemName: "Chippendale Style Armchair",
          category: "Furniture",
          description: "Late 19th century mahogany armchair in the Chippendale style.",
          imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
          listingType: "fixed",
          marketPrice: "1200.00",
          status: "active",
        },
        {
          userId: demoUserId,
          itemName: "Art Deco Bronze Statue",
          category: "Art",
          description: "French Art Deco bronze figure of a dancer, signed Chiparus.",
          imageUrl: "https://images.unsplash.com/photo-1580130732478-3f0fb8fde21c?w=800",
          listingType: "fixed",
          marketPrice: "4500.00",
          status: "active",
        },
      ]).onConflictDoNothing();

      // Import fractionalAssets schema
      const { fractionalAssets } = await import("@shared/schema");

      // Insert fractional assets (9 total) - museum-quality pieces + NFT assets
      await db.insert(fractionalAssets).values([
        {
          itemName: "Imperial Fabergé Egg - Alexander III Commemorative",
          description: "One of only 50 known Imperial Fabergé eggs. This piece commemorates Tsar Alexander III.",
          category: "Jewelry",
          imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",
          assetType: "cash",
          totalValue: "15000000.00",
          totalShares: 10000,
          pricePerShare: "1500.00",
          availableShares: 3500,
          estimatedAnnualReturn: "12.5",
          provenance: "Imperial Russian Collection, 1885. Acquired from private European estate.",
          condition: "Museum-quality. Professionally restored in 2018.",
          status: "active",
        },
        {
          itemName: "Ming Dynasty Imperial Vase",
          description: "Rare 15th century blue and white porcelain vase from the reign of Emperor Xuande.",
          category: "Ceramics",
          imageUrl: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800",
          assetType: "cash",
          totalValue: "8500000.00",
          totalShares: 5000,
          pricePerShare: "1700.00",
          availableShares: 1200,
          estimatedAnnualReturn: "10.8",
          provenance: "Imperial Chinese Collection. Export license 1920. Christie's provenance verified.",
          condition: "Excellent. Minor restoration to rim. Authenticated by Sotheby's.",
          status: "active",
        },
        {
          itemName: "Tiffany Studios Dragonfly Lamp",
          description: "Iconic Tiffany Studios leaded glass table lamp with dragonfly motif, circa 1905.",
          category: "Glass",
          imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
          assetType: "cash",
          totalValue: "2500000.00",
          totalShares: 2500,
          pricePerShare: "1000.00",
          availableShares: 800,
          estimatedAnnualReturn: "8.5",
          provenance: "Original Tiffany Studios production. Private collection since 1920s.",
          condition: "Pristine. All original glass panels. Base signed.",
          status: "active",
        },
        {
          itemName: "Vermeer - The Concert (Recovered)",
          description: "Recently recovered Johannes Vermeer masterpiece, stolen in 1990 Isabella Stewart Gardner heist.",
          category: "Art",
          imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
          assetType: "cash",
          totalValue: "200000000.00",
          totalShares: 100000,
          pricePerShare: "2000.00",
          availableShares: 25000,
          estimatedAnnualReturn: "15.0",
          provenance: "Created 1663-1666. Gardner Museum acquisition 1892. Recovered 2024.",
          condition: "Undergoing restoration. Expected museum exhibition 2026.",
          status: "active",
        },
        {
          itemName: "Louis XVI Royal Commode",
          description: "Exceptional marquetry commode attributed to Jean-Henri Riesener, cabinetmaker to Marie Antoinette.",
          category: "Furniture",
          imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800",
          assetType: "cash",
          totalValue: "5000000.00",
          totalShares: 5000,
          pricePerShare: "1000.00",
          availableShares: 2000,
          estimatedAnnualReturn: "9.2",
          provenance: "Versailles Palace, 1785. French royal collection. Export 1793.",
          condition: "Exceptional. Original ormolu mounts. Recent conservation.",
          status: "active",
        },
        {
          itemName: "Luxury Manhattan Penthouse - NFT Shares",
          description: "Prime Upper East Side penthouse with Central Park views. Tokenized ownership through OFT standard enables fractional real estate investment with potential rental income distribution.",
          category: "Real Estate",
          imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
          assetType: "nft",
          totalValue: "25000000.00",
          totalShares: 100000,
          pricePerShare: "250.00",
          availableShares: 75000,
          estimatedAnnualReturn: "6.5",
          tokenStandard: "OFT",
          nftSizeOptions: ["5k", "10k", "25k", "50k"],
          perks: ["Annual shareholder meetings", "Property viewing rights", "Rental income distribution", "Governance voting power"],
          provenance: "Constructed 2020. Developer tokenization 2024. Full legal compliance.",
          condition: "New construction. Smart home automation. Premium finishes throughout.",
          status: "active",
        },
        {
          itemName: "Banksy 'Girl with Balloon' Edition - NFT Collection",
          description: "Limited edition Banksy print authenticated and tokenized. OFT shares represent fractional ownership with exhibition rights and resale royalties.",
          category: "Art",
          imageUrl: "https://images.unsplash.com/photo-1578926314433-e2789279f4aa?w=800&q=80",
          assetType: "nft",
          totalValue: "3500000.00",
          totalShares: 35000,
          pricePerShare: "100.00",
          availableShares: 28000,
          estimatedAnnualReturn: "11.2",
          tokenStandard: "OFT",
          nftSizeOptions: ["5k", "10k", "25k"],
          perks: ["Digital certificate of authenticity", "Museum loan program participation", "Print reproduction rights (limited)", "Annual valuation reports"],
          provenance: "Banksy studio authenticated 2019. Tokenized 2024.",
          condition: "Excellent. Professional archival storage. UV protection.",
          status: "active",
        },
        {
          itemName: "Malibu Beachfront Villa - Tokenized Property",
          description: "Exclusive Malibu oceanfront estate. NFT ownership enables global investors to participate in California luxury real estate with potential appreciation and vacation rights.",
          category: "Real Estate",
          imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
          assetType: "nft",
          totalValue: "18000000.00",
          totalShares: 72000,
          pricePerShare: "250.00",
          availableShares: 50000,
          estimatedAnnualReturn: "7.8",
          tokenStandard: "OFT",
          nftSizeOptions: ["10k", "25k", "50k"],
          perks: ["Two weeks annual stay rights (lottery)", "Property management updates", "Major renovation voting", "First right of refusal on sale"],
          provenance: "Built 2018. Tokenization pilot program 2024.",
          condition: "Pristine. Ocean views. Private beach access. Fully furnished.",
          status: "active",
        },
        {
          itemName: "Rare 1962 Ferrari 250 GTO - Digital Ownership",
          description: "One of 36 Ferrari 250 GTOs ever produced. Tokenized ownership allows collectors worldwide to own shares in this legendary racing car with exhibition and event participation rights.",
          category: "Collectibles",
          imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800",
          assetType: "nft",
          totalValue: "48000000.00",
          totalShares: 96000,
          pricePerShare: "500.00",
          availableShares: 70000,
          estimatedAnnualReturn: "9.5",
          tokenStandard: "OFT",
          nftSizeOptions: ["5k", "10k", "25k", "50k"],
          perks: ["Classic car show attendance", "Annual inspection reports", "Racing history documentation", "Voting rights on exhibition calendar"],
          provenance: "Ferrari factory 1962. Le Mans veteran. Full restoration 2022.",
          condition: "Concours-ready. Matching numbers. Award-winning restoration.",
          status: "active",
        },
      ]).onConflictDoNothing();

      res.json({ 
        success: true, 
        message: "Demo data seeded successfully",
        details: {
          auctions: 8,
          catalogItems: 6,
          fractionalAssets: 9,
          demoUser: 1
        }
      });
    } catch (error) {
      console.error("Error seeding demo data:", error);
      res.status(500).json({ 
        success: false,
        message: "Failed to seed demo data",
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Nyckel Brand Category Management Routes (Admin only)
  // Brand categories are stored locally in the database
  // Sample images are stored in Nyckel with externalId containing the brand name
  
  app.get('/api/admin/nyckel/labels', async (req: any, res) => {
    try {
      const categories = await db.select().from(brandCategories).orderBy(brandCategories.name);
      // Map to the expected format
      const labels = categories.map(cat => ({
        id: cat.id.toString(),
        name: cat.name,
        sampleCount: cat.sampleCount || 0,
      }));
      res.json(labels);
    } catch (error) {
      console.error("Error fetching brand categories:", error);
      res.status(500).json({ message: "Failed to fetch brand categories" });
    }
  });

  app.post('/api/admin/nyckel/labels', async (req: any, res) => {
    try {
      const { name } = req.body;
      if (!name || typeof name !== 'string') {
        return res.status(400).json({ message: "Name is required" });
      }
      
      // Check if category already exists
      const existing = await db.select().from(brandCategories).where(eq(brandCategories.name, name.trim()));
      if (existing.length > 0) {
        return res.status(400).json({ message: "A category with this name already exists" });
      }
      
      const [newCategory] = await db.insert(brandCategories).values({
        name: name.trim(),
      }).returning();
      
      res.json({
        id: newCategory.id.toString(),
        name: newCategory.name,
        sampleCount: 0,
      });
    } catch (error) {
      console.error("Error creating brand category:", error);
      res.status(500).json({ message: "Failed to create brand category" });
    }
  });

  app.delete('/api/admin/nyckel/labels/:labelId', async (req: any, res) => {
    try {
      const { labelId } = req.params;
      const categoryId = parseInt(labelId);
      
      if (isNaN(categoryId)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      // Delete the category from local database
      await db.delete(brandCategories).where(eq(brandCategories.id, categoryId));
      
      // Note: Samples in Nyckel with this brand's externalId will remain
      // They can be cleaned up manually if needed
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting brand category:", error);
      res.status(500).json({ message: "Failed to delete brand category" });
    }
  });

  app.get('/api/admin/nyckel/samples', async (req: any, res) => {
    try {
      const { labelId } = req.query;
      
      if (!labelId) {
        // Return all samples from local DB
        const allSamples = await db.select().from(brandSamples);
        const formattedSamples = allSamples.map(s => ({
          id: s.id.toString(),
          data: s.imageData,
          nyckelId: s.nyckelSampleId,
        }));
        return res.json(formattedSamples);
      }
      
      // Get samples for specific category from local DB
      const categoryId = parseInt(labelId as string);
      if (isNaN(categoryId)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      const samples = await db.select().from(brandSamples).where(eq(brandSamples.categoryId, categoryId));
      const formattedSamples = samples.map(s => ({
        id: s.id.toString(),
        data: s.imageData,
        nyckelId: s.nyckelSampleId,
        label: s.label,
      }));
      
      res.json(formattedSamples);
    } catch (error) {
      console.error("Error fetching samples:", error);
      res.status(500).json({ message: "Failed to fetch samples" });
    }
  });

  app.post('/api/admin/nyckel/samples', upload.single('image'), async (req: any, res) => {
    try {
      const { labelId, imageUrl, label } = req.body;
      
      if (!labelId) {
        return res.status(400).json({ message: "Category ID is required" });
      }

      const categoryId = parseInt(labelId);
      if (isNaN(categoryId)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      // Get the brand category name
      const [category] = await db.select().from(brandCategories).where(eq(brandCategories.id, categoryId));
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }

      let imageData: string;
      
      if (req.file) {
        const base64Image = req.file.buffer.toString('base64');
        imageData = `data:${req.file.mimetype};base64,${base64Image}`;
      } else if (imageUrl) {
        imageData = imageUrl;
      } else {
        return res.status(400).json({ message: "Image file or URL is required" });
      }

      // Upload to Nyckel with unique externalId containing the brand name
      const uniqueId = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      const externalId = `brand=${category.name}_${uniqueId}`;
      let nyckelSampleId: string | null = null;
      
      try {
        nyckelSampleId = await nyckelClient.uploadTrainingSample(imageData, category.name, externalId);
      } catch (nyckelError) {
        console.error("Nyckel upload failed, saving locally only:", nyckelError);
      }
      
      // Save to local database for display
      const [newSample] = await db.insert(brandSamples).values({
        categoryId: categoryId,
        nyckelSampleId: nyckelSampleId,
        imageData: imageData,
        label: label || null,
      }).returning();
      
      // Update sample count in local database
      await db.update(brandCategories)
        .set({ sampleCount: sql`COALESCE(${brandCategories.sampleCount}, 0) + 1` })
        .where(eq(brandCategories.id, categoryId));
      
      res.json({ id: newSample.id.toString(), success: true });
    } catch (error) {
      console.error("Error adding sample:", error);
      res.status(500).json({ message: "Failed to add sample image" });
    }
  });

  // Bulk upload samples from local stock images
  app.post('/api/admin/nyckel/bulk-upload', async (req: any, res) => {
    try {
      const { categoryId, imagePaths, labels } = req.body;
      
      if (!categoryId || !imagePaths || !Array.isArray(imagePaths)) {
        return res.status(400).json({ message: "Category ID and image paths array required" });
      }
      
      const catId = parseInt(categoryId);
      const [category] = await db.select().from(brandCategories).where(eq(brandCategories.id, catId));
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      const fs = await import('fs');
      const path = await import('path');
      const results: any[] = [];
      
      for (let i = 0; i < imagePaths.length; i++) {
        const imagePath = imagePaths[i];
        const label = labels?.[i] || path.basename(imagePath);
        
        try {
          const fullPath = path.join(process.cwd(), imagePath);
          if (!fs.existsSync(fullPath)) {
            results.push({ path: imagePath, success: false, error: "File not found" });
            continue;
          }
          
          const imageBuffer = fs.readFileSync(fullPath);
          const base64Image = imageBuffer.toString('base64');
          const ext = path.extname(imagePath).toLowerCase();
          const mimeType = ext === '.png' ? 'image/png' : 'image/jpeg';
          const imageData = `data:${mimeType};base64,${base64Image}`;
          
          // Upload to Nyckel
          const uniqueId = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
          const externalId = `brand=${category.name}_${uniqueId}`;
          let nyckelSampleId: string | null = null;
          
          try {
            nyckelSampleId = await nyckelClient.uploadTrainingSample(imageData, category.name, externalId);
          } catch (nyckelError) {
            console.error("Nyckel upload failed for", imagePath, nyckelError);
          }
          
          // Save to local database
          const [newSample] = await db.insert(brandSamples).values({
            categoryId: catId,
            nyckelSampleId: nyckelSampleId,
            imageData: imageData,
            label: label,
          }).returning();
          
          results.push({ path: imagePath, success: true, id: newSample.id, nyckelId: nyckelSampleId });
        } catch (err: any) {
          results.push({ path: imagePath, success: false, error: err.message });
        }
      }
      
      // Update sample count
      const successCount = results.filter(r => r.success).length;
      await db.update(brandCategories)
        .set({ sampleCount: sql`COALESCE(${brandCategories.sampleCount}, 0) + ${successCount}` })
        .where(eq(brandCategories.id, catId));
      
      res.json({ success: true, results, totalAdded: successCount });
    } catch (error) {
      console.error("Error in bulk upload:", error);
      res.status(500).json({ message: "Failed to bulk upload samples" });
    }
  });

  app.delete('/api/admin/nyckel/samples/:sampleId', async (req: any, res) => {
    try {
      const { sampleId } = req.params;
      const localSampleId = parseInt(sampleId);
      
      if (isNaN(localSampleId)) {
        return res.status(400).json({ message: "Invalid sample ID" });
      }
      
      // Get the sample to find category and Nyckel ID
      const [sample] = await db.select().from(brandSamples).where(eq(brandSamples.id, localSampleId));
      
      if (!sample) {
        return res.status(404).json({ message: "Sample not found" });
      }
      
      // Try to delete from Nyckel if we have the ID
      if (sample.nyckelSampleId) {
        try {
          await nyckelClient.deleteSample(sample.nyckelSampleId);
        } catch (nyckelError) {
          console.error("Nyckel delete failed:", nyckelError);
        }
      }
      
      // Delete from local database
      await db.delete(brandSamples).where(eq(brandSamples.id, localSampleId));
      
      // Decrement sample count
      await db.update(brandCategories)
        .set({ sampleCount: sql`GREATEST(COALESCE(${brandCategories.sampleCount}, 0) - 1, 0)` })
        .where(eq(brandCategories.id, sample.categoryId));
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting sample:", error);
      res.status(500).json({ message: "Failed to delete sample" });
    }
  });

  // Image identification endpoint
  app.post('/api/search/identify', upload.single('image'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const userId = req.isAuthenticated() ? req.user.id : null;
      const skipNyckel = req.body.skipNyckel === 'true';

      console.log(`Search request - skipNyckel: ${skipNyckel}`);

      // Use enhanced search service
      const searchResult = await enhancedSearchService.searchAntique(
        req.file.buffer,
        req.file.mimetype,
        { skipNyckel }
      );

      console.log(`Search complete - source: ${searchResult.source}, confidence: ${(searchResult.confidence * 100).toFixed(1)}%`);

      // Save search history
      await storage.createSearchHistory({
        userId,
        imageUrl: null,
        nyckelResponse: searchResult.nyckelResults as any,
        matchedAntiqueId: null,
      });

      // If we have GPT analysis, try to save/update antique record
      if (searchResult.gptAnalysis) {
        console.log('GPT analysis available, saving enriched data to database');
        
        try {
          // Create a new antique record with GPT-generated data
          const newAntique = await storage.createAntique({
            itemName: searchResult.gptAnalysis.itemName,
            category: searchResult.gptAnalysis.category || null,
            subcategory: null,
            descr: searchResult.gptAnalysis.description || null,
            history: searchResult.gptAnalysis.history || null,
            maker: searchResult.gptAnalysis.maker || null,
            dateCreated: searchResult.gptAnalysis.dateCreated || null,
            culture: searchResult.gptAnalysis.culture || null,
            materials: null,
            dimensions: null,
            museumSource: 'Google Lens + GPT-4 Analysis',
            images: searchResult.googleLensResults?.visual_matches?.slice(0, 5).map((m: any) => m.thumbnail).filter(Boolean) || [],
            sourceurl: null,
            imgsrc: searchResult.googleLensResults?.visual_matches?.[0]?.thumbnail || null,
            sku: `gpt_${Date.now()}`,
            cyear: searchResult.gptAnalysis.dateCreated || null,
            country: null,
            cyear2: null,
            smallimg: null,
            used: false,
            funcid: null,
          });

          // Add price information if available
          if (searchResult.gptAnalysis.estimatedValueMin && searchResult.gptAnalysis.estimatedValueMax) {
            await storage.createAntiquePrice({
              antiqueId: newAntique.id,
              condition: 'Estimated',
              priceExcellent: null,
              priceGood: null,
              priceFair: null,
              pricePoor: null,
              lastAuctionPrice: null,
              lastAuctionDate: null,
              estimatedValue: searchResult.gptAnalysis.estimatedValueMax.toString(),
            });
          }

          // Get full details and return
          const antiqueDetails = await storage.getAntique(newAntique.id);
          
          return res.json({
            ...antiqueDetails,
            source: searchResult.source,
            usedFallback: searchResult.usedFallback,
            googleLensResults: searchResult.googleLensResults,
            gptAnalysis: searchResult.gptAnalysis,
            nyckelResults: searchResult.nyckelResults?.searchResults,
          });
        } catch (error) {
          console.error('Failed to save GPT analysis to database:', error);
          // Continue without saving
        }
      }

      // Check if Nyckel returned results
      if (searchResult.nyckelResults && searchResult.nyckelResults.searchResults && searchResult.nyckelResults.searchResults.length > 0) {
        const topResult = searchResult.nyckelResults.searchResults[0];
        const label = extractLabel(topResult);
        
        // Try to find the antique by category or description
        const antiquesByCategory = await storage.getAntiqueByCategory(label);
        let matchedAntique = antiquesByCategory[0];

        if (!matchedAntique) {
          const antiquesByDesc = await storage.searchAntiquesByDescription(label);
          matchedAntique = antiquesByDesc[0];
        }

        if (!matchedAntique) {
          // Fetch the matched image from Nyckel
          let matchedImageUrl = null;
          try {
            const sampleData = await nyckelClient.getSample(topResult.sampleId);
            matchedImageUrl = sampleData.data;
          } catch (error) {
            console.error('Failed to fetch Nyckel sample image:', error);
          }

          return res.json({
            message: "Nyckel identified the item but it's not in our database yet",
            nyckelResults: searchResult.nyckelResults.searchResults,
            source: searchResult.source,
            usedFallback: searchResult.usedFallback,
            topMatch: {
              label,
              distance: topResult.distance,
              sampleId: topResult.sampleId,
              matchedImageUrl,
            }
          });
        }

        // Get full antique details
        const antiqueDetails = await storage.getAntique(matchedAntique.id);
        
        return res.json({
          ...antiqueDetails,
          source: searchResult.source,
          usedFallback: searchResult.usedFallback,
          nyckelResults: searchResult.nyckelResults.searchResults,
        });
      }

      // No Nyckel results - only return Google Lens if available
      return res.json({
        message: "No results found",
        source: searchResult.source,
        usedFallback: searchResult.usedFallback,
        googleLensResults: searchResult.googleLensResults,
        gptAnalysis: searchResult.gptAnalysis,
      });
    } catch (error) {
      console.error("Error identifying image:", error);
      res.status(500).json({ message: "Failed to identify image", error: (error as Error).message });
    }
  });

  // Get user's search history
  app.get('/api/search/history', async (req: any, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.json([]);
      }
      const userId = req.user.id;
      const history = await storage.getUserSearchHistory(userId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching search history:", error);
      res.status(500).json({ message: "Failed to fetch search history" });
    }
  });

  // Get antique by ID
  app.get('/api/antiques/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid antique ID" });
      }

      const antique = await storage.getAntique(id);
      if (!antique) {
        return res.status(404).json({ message: "Antique not found" });
      }

      res.json(antique);
    } catch (error) {
      console.error("Error fetching antique:", error);
      res.status(500).json({ message: "Failed to fetch antique" });
    }
  });

  // Admin endpoints for managing antiques (you can add admin role checks later)
  app.post('/api/antiques', async (req, res) => {
    try {
      const antiqueData = req.body;
      const antique = await storage.createAntique(antiqueData);
      res.status(201).json(antique);
    } catch (error) {
      console.error("Error creating antique:", error);
      res.status(500).json({ message: "Failed to create antique" });
    }
  });

  app.post('/api/antiques/:id/price', async (req, res) => {
    try {
      const antiqueId = parseInt(req.params.id);
      if (isNaN(antiqueId)) {
        return res.status(400).json({ message: "Invalid antique ID" });
      }

      const priceData = {
        ...req.body,
        antiqueId,
      };

      const price = await storage.createAntiquePrice(priceData);
      res.status(201).json(price);
    } catch (error) {
      console.error("Error creating price:", error);
      res.status(500).json({ message: "Failed to create price" });
    }
  });

  app.post('/api/antiques/:id/auction', async (req, res) => {
    try {
      const antiqueId = parseInt(req.params.id);
      if (isNaN(antiqueId)) {
        return res.status(400).json({ message: "Invalid antique ID" });
      }

      const auctionData = {
        ...req.body,
        antiqueId,
      };

      const auction = await storage.createAuctionHistory(auctionData);
      res.status(201).json(auction);
    } catch (error) {
      console.error("Error creating auction history:", error);
      res.status(500).json({ message: "Failed to create auction history" });
    }
  });

  // User Inventory endpoints
  app.post('/api/inventory', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const inventoryData = req.body;
      
      const item = await storage.createInventoryItem({
        ...inventoryData,
        userId,
      });
      
      res.status(201).json(item);
    } catch (error) {
      console.error("Error creating inventory item:", error);
      res.status(500).json({ message: "Failed to create inventory item" });
    }
  });

  app.get('/api/inventory', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const items = await storage.getUserInventory(userId);
      res.json(items);
    } catch (error) {
      console.error("Error fetching inventory:", error);
      res.status(500).json({ message: "Failed to fetch inventory" });
    }
  });

  app.get('/api/inventory/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const item = await storage.getInventoryItem(parseInt(req.params.id));
      
      if (!item || item.userId !== userId) {
        return res.status(404).json({ message: "Inventory item not found" });
      }
      
      res.json(item);
    } catch (error) {
      console.error("Error fetching inventory item:", error);
      res.status(500).json({ message: "Failed to fetch inventory item" });
    }
  });

  app.patch('/api/inventory/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const item = await storage.getInventoryItem(parseInt(req.params.id));
      
      if (!item || item.userId !== userId) {
        return res.status(404).json({ message: "Inventory item not found" });
      }
      
      const updated = await storage.updateInventoryItem(parseInt(req.params.id), req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating inventory item:", error);
      res.status(500).json({ message: "Failed to update inventory item" });
    }
  });

  app.delete('/api/inventory/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const item = await storage.getInventoryItem(parseInt(req.params.id));
      
      if (!item || item.userId !== userId) {
        return res.status(404).json({ message: "Inventory item not found" });
      }
      
      await storage.deleteInventoryItem(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting inventory item:", error);
      res.status(500).json({ message: "Failed to delete inventory item" });
    }
  });

  // Listing endpoints
  app.post('/api/listings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingData = req.body;
      
      // Validate required fields
      if (!listingData.itemName) {
        return res.status(400).json({ message: "Item name is required" });
      }
      if (!listingData.listingType) {
        return res.status(400).json({ message: "Listing type is required" });
      }
      
      // Clean up the data - convert dates from strings to Date objects
      const cleanedData = {
        userId,
        inventoryId: listingData.inventoryId || null,
        itemName: listingData.itemName,
        category: listingData.category || null,
        description: listingData.description || null,
        imageUrl: listingData.imageUrl || null,
        images: listingData.images || null,
        listingType: listingData.listingType,
        price: listingData.price || null,
        reservePrice: listingData.reservePrice || null,
        marketPrice: listingData.marketPrice || null,
        currentBid: listingData.currentBid || null,
        status: listingData.status || 'active',
        auctionEndDate: listingData.auctionEndDate ? new Date(listingData.auctionEndDate) : null,
        reserveFeePaid: listingData.reserveFeePaid || false,
        featured: listingData.featured || false,
        featuredUntil: listingData.featuredUntil ? new Date(listingData.featuredUntil) : null,
      };
      
      const listing = await storage.createListing(cleanedData);
      
      res.status(201).json(listing);
    } catch (error) {
      console.error("Error creating listing:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to create listing";
      res.status(500).json({ message: errorMessage });
    }
  });

  app.get('/api/listings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listings = await storage.getUserListings(userId);
      res.json(listings);
    } catch (error) {
      console.error("Error fetching listings:", error);
      res.status(500).json({ message: "Failed to fetch listings" });
    }
  });

  // Search and filter endpoints (must come BEFORE :id route)
  app.get('/api/listings/search', async (req: any, res) => {
    try {
      const userId = req.isAuthenticated() ? req.user.id : undefined;
      
      const params = {
        query: req.query.q as string | undefined,
        category: req.query.category as string | undefined,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        listingType: req.query.listingType as string | undefined,
        status: (req.query.status as string) || 'active',
        sortBy: (req.query.sortBy as string) || 'createdAt',
        sortOrder: (req.query.sortOrder as 'asc' | 'desc') || 'desc',
        limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
        offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
        userId,
      };

      const result = await storage.searchListings(params);
      const page = Math.floor(params.offset / params.limit) + 1;
      const totalPages = Math.ceil(result.total / params.limit);

      res.json({
        listings: result.listings,
        total: result.total,
        page,
        totalPages,
      });
    } catch (error) {
      console.error("Error searching listings:", error);
      res.status(500).json({ message: "Failed to search listings" });
    }
  });

  // Featured listings endpoint (must come BEFORE :id route)
  app.get('/api/listings/featured', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const featuredListings = await storage.getFeaturedListings(limit);
      res.json(featuredListings);
    } catch (error) {
      console.error("Error fetching featured listings:", error);
      res.status(500).json({ message: "Failed to fetch featured listings" });
    }
  });

  app.get('/api/listings/:id', async (req, res) => {
    try {
      const listingId = parseInt(req.params.id);
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }
      
      const listing = await storage.getListing(listingId);
      
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }
      
      res.json(listing);
    } catch (error) {
      console.error("Error fetching listing:", error);
      res.status(500).json({ message: "Failed to fetch listing" });
    }
  });

  app.patch('/api/listings/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listing = await storage.getListing(parseInt(req.params.id));
      
      if (!listing || listing.userId !== userId) {
        return res.status(404).json({ message: "Listing not found" });
      }
      
      const updated = await storage.updateListing(parseInt(req.params.id), req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating listing:", error);
      res.status(500).json({ message: "Failed to update listing" });
    }
  });

  app.delete('/api/listings/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listing = await storage.getListing(parseInt(req.params.id));
      
      if (!listing || listing.userId !== userId) {
        return res.status(404).json({ message: "Listing not found" });
      }
      
      await storage.deleteListing(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting listing:", error);
      res.status(500).json({ message: "Failed to delete listing" });
    }
  });

  app.get('/api/marketplace/listings', async (req, res) => {
    try {
      const listings = await storage.getAllActiveListings();
      res.json(listings);
    } catch (error) {
      console.error("Error fetching marketplace listings:", error);
      res.status(500).json({ message: "Failed to fetch marketplace listings" });
    }
  });

  // Admin: Set listing as featured
  app.patch('/api/listings/:id/feature', isAdmin, async (req, res) => {
    try {
      const listingId = parseInt(req.params.id);
      const { featured, featuredUntil } = req.body;

      if (typeof featured !== 'boolean') {
        return res.status(400).json({ message: "featured must be a boolean" });
      }

      const featuredUntilDate = featuredUntil ? new Date(featuredUntil) : undefined;

      await storage.setListingFeatured(listingId, featured, featuredUntilDate);
      res.json({ message: "Listing featured status updated" });
    } catch (error) {
      console.error("Error updating featured status:", error);
      res.status(500).json({ message: "Failed to update featured status" });
    }
  });

  // Watchlist endpoints
  app.post('/api/watchlist/:listingId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.listingId);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      const watchlistEntry = await storage.addToWatchlist(userId, listingId);
      res.status(201).json(watchlistEntry);
    } catch (error) {
      console.error("Error adding to watchlist:", error);
      res.status(500).json({ message: "Failed to add to watchlist" });
    }
  });

  app.delete('/api/watchlist/:listingId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.listingId);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      await storage.removeFromWatchlist(userId, listingId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from watchlist:", error);
      res.status(500).json({ message: "Failed to remove from watchlist" });
    }
  });

  app.get('/api/watchlist', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const watchlist = await storage.getUserWatchlist(userId);
      res.json(watchlist);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
      res.status(500).json({ message: "Failed to fetch watchlist" });
    }
  });

  app.get('/api/listings/:id/watchlist-status', async (req: any, res) => {
    try {
      const listingId = parseInt(req.params.id);
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const watchCount = await storage.getWatchlistCount(listingId);
      const isWatched = req.isAuthenticated() 
        ? await storage.checkWatchlist(req.user.id, listingId)
        : false;

      res.json({ isWatched, watchCount });
    } catch (error) {
      console.error("Error fetching watchlist status:", error);
      res.status(500).json({ message: "Failed to fetch watchlist status" });
    }
  });

  // Notification endpoints
  app.get('/api/notifications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const limit = parseInt(req.query.limit as string) || 50;
      const notifications = await storage.getUserNotifications(userId, limit);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.get('/api/notifications/unread-count', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const count = await storage.getUnreadNotificationCount(userId);
      res.json({ count });
    } catch (error) {
      console.error("Error fetching unread count:", error);
      res.status(500).json({ message: "Failed to fetch unread count" });
    }
  });

  app.post('/api/notifications/:id/read', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const notificationId = parseInt(req.params.id);
      
      if (isNaN(notificationId)) {
        return res.status(400).json({ message: "Invalid notification ID" });
      }

      await storage.markNotificationRead(notificationId, userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error marking notification read:", error);
      res.status(500).json({ message: "Failed to mark notification read" });
    }
  });

  app.post('/api/notifications/read-all', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      await storage.markAllNotificationsRead(userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error marking all notifications read:", error);
      res.status(500).json({ message: "Failed to mark all notifications read" });
    }
  });

  app.delete('/api/notifications/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const notificationId = parseInt(req.params.id);
      
      if (isNaN(notificationId)) {
        return res.status(400).json({ message: "Invalid notification ID" });
      }

      await storage.deleteNotification(notificationId, userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting notification:", error);
      res.status(500).json({ message: "Failed to delete notification" });
    }
  });

  // Review endpoints
  app.post('/api/reviews', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { listingId, sellerId, transactionId, rating, title, comment } = req.body;

      if (!listingId || !sellerId || !rating) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: "Rating must be between 1 and 5" });
      }

      const review = await storage.createReview({
        listingId,
        sellerId,
        buyerId: userId,
        transactionId,
        rating,
        title,
        comment,
      });

      // Create notification for seller
      await storage.createNotification({
        userId: sellerId,
        type: 'review_received',
        title: 'New Review Received',
        message: `You received a ${rating}-star review`,
        linkUrl: `/seller/reviews`,
        relatedListingId: listingId,
        relatedUserId: userId,
      });

      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  app.get('/api/listings/:id/reviews', async (req: any, res) => {
    try {
      const listingId = parseInt(req.params.id);
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const reviews = await storage.getListingReviews(listingId);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching listing reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get('/api/seller/:sellerId/reviews', async (req: any, res) => {
    try {
      const { sellerId } = req.params;
      const reviews = await storage.getSellerReviews(sellerId);
      const averageRating = await storage.getSellerAverageRating(sellerId);
      res.json({ reviews, averageRating });
    } catch (error) {
      console.error("Error fetching seller reviews:", error);
      res.status(500).json({ message: "Failed to fetch seller reviews" });
    }
  });

  app.post('/api/reviews/:id/response', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const reviewId = parseInt(req.params.id);
      const { response } = req.body;

      if (isNaN(reviewId) || !response) {
        return res.status(400).json({ message: "Invalid input" });
      }

      await storage.updateReviewSellerResponse(reviewId, response);
      res.status(204).send();
    } catch (error) {
      console.error("Error updating review response:", error);
      res.status(500).json({ message: "Failed to update review response" });
    }
  });

  // Offer endpoints
  app.post('/api/offers', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { listingId, offerAmount, message } = req.body;

      if (!listingId || !offerAmount) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.listingType !== 'fixed') {
        return res.status(400).json({ message: "Offers can only be made on fixed-price listings" });
      }

      if (listing.userId === userId) {
        return res.status(400).json({ message: "You cannot make an offer on your own listing" });
      }

      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 3); // Expire after 3 days

      const offer = await storage.createOffer({
        listingId,
        buyerId: userId,
        offerAmount,
        message,
        expiresAt,
      });

      // Create notification for seller
      await storage.createNotification({
        userId: listing.userId,
        type: 'offer_received',
        title: 'New Offer Received',
        message: `You received an offer of $${offerAmount} on "${listing.itemName}"`,
        linkUrl: `/listings/${listingId}/offers`,
        relatedListingId: listingId,
        relatedUserId: userId,
      });

      res.status(201).json(offer);
    } catch (error) {
      console.error("Error creating offer:", error);
      res.status(500).json({ message: "Failed to create offer" });
    }
  });

  app.get('/api/listings/:id/offers', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.id);
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.userId !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      const offers = await storage.getListingOffers(listingId);
      res.json(offers);
    } catch (error) {
      console.error("Error fetching offers:", error);
      res.status(500).json({ message: "Failed to fetch offers" });
    }
  });

  app.get('/api/offers/received', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const offers = await storage.getReceivedOffers(userId);
      res.json(offers);
    } catch (error) {
      console.error("Error fetching received offers:", error);
      res.status(500).json({ message: "Failed to fetch received offers" });
    }
  });

  app.get('/api/offers/sent', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const offers = await storage.getSentOffers(userId);
      res.json(offers);
    } catch (error) {
      console.error("Error fetching sent offers:", error);
      res.status(500).json({ message: "Failed to fetch sent offers" });
    }
  });

  app.post('/api/offers/:id/accept', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const offerId = parseInt(req.params.id);
      
      if (isNaN(offerId)) {
        return res.status(400).json({ message: "Invalid offer ID" });
      }

      await storage.updateOfferStatus(offerId, 'accepted');
      
      // Create notification for buyer
      // Note: In a real implementation, you'd also need to create a checkout session
      res.json({ message: "Offer accepted" });
    } catch (error) {
      console.error("Error accepting offer:", error);
      res.status(500).json({ message: "Failed to accept offer" });
    }
  });

  app.post('/api/offers/:id/decline', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const offerId = parseInt(req.params.id);
      
      if (isNaN(offerId)) {
        return res.status(400).json({ message: "Invalid offer ID" });
      }

      await storage.updateOfferStatus(offerId, 'declined');
      res.status(204).send();
    } catch (error) {
      console.error("Error declining offer:", error);
      res.status(500).json({ message: "Failed to decline offer" });
    }
  });

  // Saved search endpoints
  app.post('/api/saved-searches', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { 
        searchName, 
        searchQuery, 
        categoryFilter, 
        minPrice, 
        maxPrice, 
        listingTypeFilter,
        emailAlerts,
        alertFrequency 
      } = req.body;

      if (!searchName) {
        return res.status(400).json({ message: "Search name is required" });
      }

      const savedSearch = await storage.createSavedSearch({
        userId,
        searchName,
        searchQuery,
        categoryFilter,
        minPrice,
        maxPrice,
        listingTypeFilter,
        emailAlerts,
        alertFrequency,
      });

      res.status(201).json(savedSearch);
    } catch (error) {
      console.error("Error creating saved search:", error);
      res.status(500).json({ message: "Failed to create saved search" });
    }
  });

  app.get('/api/saved-searches', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const savedSearches = await storage.getUserSavedSearches(userId);
      res.json(savedSearches);
    } catch (error) {
      console.error("Error fetching saved searches:", error);
      res.status(500).json({ message: "Failed to fetch saved searches" });
    }
  });

  app.delete('/api/saved-searches/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const searchId = parseInt(req.params.id);
      
      if (isNaN(searchId)) {
        return res.status(400).json({ message: "Invalid search ID" });
      }

      await storage.deleteSavedSearch(searchId, userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting saved search:", error);
      res.status(500).json({ message: "Failed to delete saved search" });
    }
  });

  // Analytics endpoints
  app.get('/api/listings/:id/analytics', async (req: any, res) => {
    try {
      const listingId = parseInt(req.params.id);
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const viewCount = await storage.getListingViewCount(listingId);
      const uniqueViewCount = await storage.getListingUniqueViewCount(listingId);
      const watchCount = await storage.getWatchlistCount(listingId);

      res.json({ 
        viewCount, 
        uniqueViewCount, 
        watchCount 
      });
    } catch (error) {
      console.error("Error fetching listing analytics:", error);
      res.status(500).json({ message: "Failed to fetch listing analytics" });
    }
  });

  // Similar items endpoint
  app.get('/api/listings/:id/similar', async (req: any, res) => {
    try {
      const listingId = parseInt(req.params.id);
      const category = req.query.category as string | undefined;
      
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      // Get current listing to exclude it
      const currentListing = await storage.getListing(listingId);
      if (!currentListing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      // Get similar listings based on category
      const similarListings = await db
        .select({
          id: listings.id,
          title: listings.itemName,
          listingType: listings.listingType,
          price: listings.price,
          currentBid: listings.currentBid,
          imageUrl: listings.imageUrl,
          category: listings.category,
        })
        .from(listings)
        .where(
          and(
            eq(listings.status, 'active'),
            ne(listings.id, listingId),
            category ? eq(listings.category, category) : sql`true`
          )
        )
        .orderBy(sql`RANDOM()`)
        .limit(8);

      res.json(similarListings);
    } catch (error) {
      console.error("Error fetching similar listings:", error);
      res.status(500).json({ message: "Failed to fetch similar listings" });
    }
  });

  // Category stats endpoint
  app.get('/api/categories/stats', async (req, res) => {
    try {
      const categoryStats = await db
        .select({
          category: listings.category,
          count: sql<number>`count(*)::int`,
          averagePrice: sql<string>`COALESCE(AVG(CAST(${listings.price} AS DECIMAL)), 0)::text`,
        })
        .from(listings)
        .where(
          and(
            eq(listings.status, 'active'),
            ne(listings.category, sql`null`)
          )
        )
        .groupBy(listings.category);

      res.json(categoryStats);
    } catch (error) {
      console.error("Error fetching category stats:", error);
      res.status(500).json({ message: "Failed to fetch category stats" });
    }
  });

  // Seller analytics endpoint
  app.get('/api/seller/analytics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;

      // Get all seller's active listings
      const sellerListings = await db
        .select()
        .from(listings)
        .where(eq(listings.userId, userId));

      // Calculate total views
      let totalViews = 0;
      let totalUniqueViews = 0;
      for (const listing of sellerListings) {
        totalViews += await storage.getListingViewCount(listing.id);
        totalUniqueViews += await storage.getListingUniqueViewCount(listing.id);
      }

      // Get conversion data (completed transactions)
      const completedTransactions = await db
        .select()
        .from(transactions)
        .where(eq(transactions.sellerId, userId));

      const totalSales = completedTransactions.length;
      const totalRevenue = completedTransactions.reduce(
        (sum, t) => sum + parseFloat(t.salePrice),
        0
      );
      const totalCommission = completedTransactions.reduce(
        (sum, t) => sum + parseFloat(t.commissionAmount),
        0
      );

      // Calculate conversion rate
      const conversionRate = totalUniqueViews > 0 
        ? ((totalSales / totalUniqueViews) * 100).toFixed(2)
        : 0;

      // Get best performing listings (by views)
      const listingPerformance = await Promise.all(
        sellerListings.slice(0, 10).map(async (listing) => {
          const views = await storage.getListingViewCount(listing.id);
          const uniqueViews = await storage.getListingUniqueViewCount(listing.id);
          const watches = await storage.getWatchlistCount(listing.id);
          return {
            id: listing.id,
            title: listing.itemName,
            views,
            uniqueViews,
            watches,
            price: listing.price,
            status: listing.status,
          };
        })
      );

      const bestPerformers = listingPerformance
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

      res.json({
        totalViews,
        totalUniqueViews,
        totalSales,
        totalRevenue,
        totalCommission,
        conversionRate,
        activeListings: sellerListings.filter(l => l.status === 'active').length,
        totalListings: sellerListings.length,
        bestPerformers,
      });
    } catch (error) {
      console.error("Error fetching seller analytics:", error);
      res.status(500).json({ message: "Failed to fetch seller analytics" });
    }
  });

  // Bid endpoints
  app.post('/api/bids', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { listingId, bidAmount } = req.body;

      if (!listingId || !bidAmount) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.listingType !== 'auction') {
        return res.status(400).json({ message: "Bids can only be placed on auction listings" });
      }

      if (listing.status !== 'active') {
        return res.status(400).json({ message: "Listing is not active" });
      }

      if (listing.auctionEndDate && new Date(listing.auctionEndDate) < new Date()) {
        return res.status(400).json({ message: "Auction has ended" });
      }

      const minBid = listing.currentBid 
        ? parseFloat(listing.currentBid) + 1 
        : (listing.reservePrice ? parseFloat(listing.reservePrice) : 0);

      if (parseFloat(bidAmount) <= parseFloat(listing.currentBid || '0')) {
        return res.status(400).json({ 
          message: `Bid must be greater than current bid of $${parseFloat(listing.currentBid || '0').toLocaleString()}` 
        });
      }

      const bid = await storage.createBid({
        listingId,
        userId,
        bidAmount: bidAmount.toString(),
      });

      await storage.updateListingCurrentBid(listingId, bidAmount.toString());

      const updatedListing = await storage.getListing(listingId);

      res.status(201).json({
        bid,
        listing: updatedListing,
      });
    } catch (error) {
      console.error("Error creating bid:", error);
      res.status(500).json({ message: "Failed to create bid" });
    }
  });

  app.get('/api/listings/:id/bids', async (req, res) => {
    try {
      const listingId = parseInt(req.params.id);
      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const bids = await storage.getListingBids(listingId);
      res.json(bids);
    } catch (error) {
      console.error("Error fetching bids:", error);
      res.status(500).json({ message: "Failed to fetch bids" });
    }
  });

  // Message endpoints
  app.post('/api/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { recipientId, listingId, content } = req.body;

      if (!recipientId || !content || content.trim() === '') {
        return res.status(400).json({ message: "Recipient ID and content are required" });
      }

      // Validate recipient exists
      const recipient = await storage.getUser(recipientId);
      if (!recipient) {
        return res.status(404).json({ message: "Recipient not found" });
      }

      // Prevent messaging yourself
      if (recipientId === userId) {
        return res.status(400).json({ message: "Cannot send message to yourself" });
      }

      // Validate listing if provided
      if (listingId) {
        const listing = await storage.getListing(listingId);
        if (!listing) {
          return res.status(404).json({ message: "Listing not found" });
        }
      }

      const message = await storage.createMessage({
        senderId: userId,
        recipientId,
        listingId: listingId || null,
        content: content.trim(),
      });

      res.status(201).json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ message: "Failed to create message" });
    }
  });

  app.get('/api/messages/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const conversations = await storage.getConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.get('/api/messages/conversation/:partnerId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { partnerId } = req.params;

      if (!partnerId) {
        return res.status(400).json({ message: "Partner ID is required" });
      }

      // Validate partner exists
      const partner = await storage.getUser(partnerId);
      if (!partner) {
        return res.status(404).json({ message: "Partner not found" });
      }

      const messages = await storage.getConversationMessages(userId, partnerId);

      res.json({
        partner: {
          id: partner.id,
          name: `${partner.firstName || ''} ${partner.lastName || ''}`.trim() || partner.id,
          image: partner.profileImageUrl,
        },
        messages,
      });
    } catch (error) {
      console.error("Error fetching conversation messages:", error);
      res.status(500).json({ message: "Failed to fetch conversation messages" });
    }
  });

  app.get('/api/messages/listing/:listingId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.listingId);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      // Validate listing exists
      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      const messages = await storage.getListingMessages(userId, listingId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching listing messages:", error);
      res.status(500).json({ message: "Failed to fetch listing messages" });
    }
  });

  app.get('/api/messages/unread-count', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const count = await storage.getUnreadCount(userId);
      res.json({ count });
    } catch (error) {
      console.error("Error fetching unread count:", error);
      res.status(500).json({ message: "Failed to fetch unread count" });
    }
  });

  app.patch('/api/messages/:messageId/read', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const messageId = parseInt(req.params.messageId);

      if (isNaN(messageId)) {
        return res.status(400).json({ message: "Invalid message ID" });
      }

      const message = await storage.markMessageRead(messageId, userId);

      if (!message) {
        return res.status(404).json({ message: "Message not found or you are not the recipient" });
      }

      res.json(message);
    } catch (error) {
      console.error("Error marking message as read:", error);
      res.status(500).json({ message: "Failed to mark message as read" });
    }
  });

  // Auction endpoints
  app.post('/api/auction/:listingId/checkout', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.listingId);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.listingType !== 'auction') {
        return res.status(400).json({ message: "This endpoint is only for auction listings" });
      }

      if (listing.status !== 'active') {
        return res.status(400).json({ message: "Listing is not active" });
      }

      if (!listing.auctionEndDate || new Date(listing.auctionEndDate) >= new Date()) {
        return res.status(400).json({ message: "Auction has not ended yet" });
      }

      const highestBid = await storage.getHighestBidForListing(listingId);
      if (!highestBid) {
        return res.status(400).json({ message: "No bids found for this auction" });
      }

      if (highestBid.userId !== userId) {
        return res.status(403).json({ message: "Only the highest bidder can checkout" });
      }

      if (listing.userId === userId) {
        return res.status(400).json({ message: "You cannot purchase your own listing" });
      }

      const salePrice = parseFloat(highestBid.bidAmount);
      
      const auctionCommissionSetting = await storage.getAdminSetting('auction_commission');
      const commissionRate = auctionCommissionSetting ? parseFloat(auctionCommissionSetting.settingValue) / 100 : 0.10;
      const commissionAmount = parseFloat((salePrice * commissionRate).toFixed(2));
      const sellerPayout = parseFloat((salePrice - commissionAmount).toFixed(2));
      
      const reserveFeeSetting = await storage.getAdminSetting('reserve_fee');
      const defaultReserveFee = reserveFeeSetting ? parseFloat(reserveFeeSetting.settingValue) : 50;
      const reserveFee = (listing.reservePrice && listing.marketPrice && 
                         parseFloat(listing.reservePrice) === parseFloat(listing.marketPrice) && 
                         !listing.reserveFeePaid) ? defaultReserveFee : 0;
      
      const totalAmount = salePrice + reserveFee;

      const origin = `${req.protocol}://${req.get('host')}`;

      const lineItems: any[] = [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: listing.itemName,
              description: `Winning bid: $${salePrice.toFixed(2)}`,
              images: listing.imageUrl ? [listing.imageUrl] : undefined,
            },
            unit_amount: Math.round(salePrice * 100),
          },
          quantity: 1,
        },
      ];

      if (reserveFee > 0) {
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Auction Reserve Fee',
              description: 'One-time platform fee for reserve price auctions',
            },
            unit_amount: 5000,
          },
          quantity: 1,
        });
      }

      const session = await stripe.checkout.sessions.create({
        line_items: lineItems,
        mode: 'payment',
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/marketplace/${listingId}`,
        metadata: {
          listingId: listingId.toString(),
          buyerId: userId,
          sellerId: listing.userId,
          commissionRate: commissionRate.toString(),
          commissionAmount: commissionAmount.toString(),
          sellerPayout: sellerPayout.toString(),
          reserveFee: reserveFee.toString(),
          isAuction: 'true',
        },
      });

      res.json({ sessionId: session.id, url: session.url });
    } catch (error) {
      console.error("Error creating auction checkout session:", error);
      res.status(500).json({ message: "Failed to create auction checkout session" });
    }
  });

  app.get('/api/auction/:listingId/status', async (req: any, res) => {
    try {
      const listingId = parseInt(req.params.listingId);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.listingType !== 'auction') {
        return res.status(400).json({ message: "This endpoint is only for auction listings" });
      }

      const bids = await storage.getListingBids(listingId);
      const hasEnded = listing.auctionEndDate ? new Date(listing.auctionEndDate) < new Date() : false;
      const highestBid = bids.length > 0 ? bids[0] : null;
      
      const userId = req.isAuthenticated() ? req.user.id : null;
      const isWinner = userId && highestBid ? highestBid.userId === userId : false;

      res.json({
        hasEnded,
        highestBid: highestBid ? {
          amount: highestBid.bidAmount,
          userId: highestBid.userId,
          createdAt: highestBid.createdAt,
        } : null,
        bidCount: bids.length,
        isWinner,
      });
    } catch (error) {
      console.error("Error fetching auction status:", error);
      res.status(500).json({ message: "Failed to fetch auction status" });
    }
  });

  // Stripe Checkout endpoints
  app.post('/api/create-checkout-session', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { listingId } = req.body;

      if (!listingId) {
        return res.status(400).json({ message: "Missing listing ID" });
      }

      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.status !== 'active') {
        return res.status(400).json({ message: "Listing is not active" });
      }

      if (listing.listingType !== 'fixed') {
        return res.status(400).json({ message: "Only fixed-price listings can be purchased" });
      }

      if (!listing.price) {
        return res.status(400).json({ message: "Listing has no price" });
      }

      if (listing.userId === userId) {
        return res.status(400).json({ message: "You cannot purchase your own listing" });
      }

      const salePrice = parseFloat(listing.price);
      
      const commissionSetting = await storage.getAdminSetting('fixed_price_commission');
      const commissionRate = commissionSetting ? parseFloat(commissionSetting.settingValue) / 100 : 0.025;
      const commissionAmount = parseFloat((salePrice * commissionRate).toFixed(2));
      const sellerPayout = parseFloat((salePrice - commissionAmount).toFixed(2));

      const origin = `${req.protocol}://${req.get('host')}`;

      const session = await stripe.checkout.sessions.create({
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: listing.itemName,
                images: listing.imageUrl ? [listing.imageUrl] : undefined,
              },
              unit_amount: Math.round(salePrice * 100),
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/marketplace/${listingId}`,
        metadata: {
          listingId: listingId.toString(),
          buyerId: userId,
          sellerId: listing.userId,
          commissionRate: commissionRate.toString(),
          commissionAmount: commissionAmount.toString(),
          sellerPayout: sellerPayout.toString(),
        },
      });

      res.json({ sessionId: session.id, url: session.url });
    } catch (error) {
      console.error("Error creating checkout session:", error);
      res.status(500).json({ message: "Failed to create checkout session" });
    }
  });

  app.get('/api/checkout/session/:sessionId', isAuthenticated, async (req: any, res) => {
    try {
      const { sessionId } = req.params;

      if (!sessionId) {
        return res.status(400).json({ message: "Missing session ID" });
      }

      const session = await stripe.checkout.sessions.retrieve(sessionId);
      res.json(session);
    } catch (error) {
      console.error("Error retrieving checkout session:", error);
      res.status(500).json({ message: "Failed to retrieve checkout session" });
    }
  });

  // Seller dashboard endpoint
  app.get('/api/seller/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;

      const listings = await storage.getUserListings(userId);
      const transactions = await storage.getTransactionsBySeller(userId);

      const totalListings = listings.length;
      const activeListings = listings.filter(l => l.status === 'active').length;
      const soldListings = listings.filter(l => l.status === 'sold').length;

      const totalSales = transactions.reduce((sum, t) => sum + parseFloat(t.salePrice), 0);
      const totalCommissions = transactions.reduce((sum, t) => sum + parseFloat(t.commissionAmount), 0);
      const netEarnings = transactions.reduce((sum, t) => sum + parseFloat(t.sellerPayout), 0);

      res.json({
        listings,
        transactions,
        stats: {
          totalListings,
          activeListings,
          soldListings,
          totalSales,
          totalCommissions,
          netEarnings,
        },
      });
    } catch (error) {
      console.error("Error fetching seller dashboard:", error);
      res.status(500).json({ message: "Failed to fetch seller dashboard" });
    }
  });

  // Import endpoints
  app.post('/api/import/start', async (req, res) => {
    try {
      if (importService.isImportRunning()) {
        return res.status(409).json({ 
          message: "Import is already running",
          progress: importService.getProgress()
        });
      }

      const { maxItems = 100, batchSize = 20 } = req.body;

      // Start import in background
      importService.importSmithsonianData({ maxItems, batchSize })
        .catch(error => {
          console.error('Background import error:', error);
        });

      res.json({ 
        message: "Import started",
        progress: importService.getProgress()
      });
    } catch (error) {
      console.error("Error starting import:", error);
      res.status(500).json({ message: "Failed to start import" });
    }
  });

  app.get('/api/import/progress', async (req, res) => {
    try {
      const progress = importService.getProgress();
      res.json(progress);
    } catch (error) {
      console.error("Error fetching import progress:", error);
      res.status(500).json({ message: "Failed to fetch import progress" });
    }
  });

  // POS endpoints
  app.post('/api/pos/sales', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || user.accountType !== 'dealer') {
        return res.status(403).json({ message: "Only dealer accounts can access POS" });
      }

      const validation = insertPosSaleSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          message: "Invalid data", 
          errors: validation.error.errors 
        });
      }

      const saleData = {
        ...validation.data,
        dealerId: userId,
      };

      const sale = await storage.createPosSale(saleData);
      res.status(201).json(sale);
    } catch (error) {
      console.error("Error creating POS sale:", error);
      res.status(500).json({ message: "Failed to create POS sale" });
    }
  });

  app.get('/api/pos/sales', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || user.accountType !== 'dealer') {
        return res.status(403).json({ message: "Only dealer accounts can access POS" });
      }

      const limit = req.query.limit ? parseInt(req.query.limit) : 100;
      const sales = await storage.getDealerPosSales(userId, limit);
      res.json(sales);
    } catch (error) {
      console.error("Error fetching POS sales:", error);
      res.status(500).json({ message: "Failed to fetch POS sales" });
    }
  });

  app.get('/api/pos/sales/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || user.accountType !== 'dealer') {
        return res.status(403).json({ message: "Only dealer accounts can access POS" });
      }

      const saleId = parseInt(req.params.id);
      if (isNaN(saleId)) {
        return res.status(400).json({ message: "Invalid sale ID" });
      }

      const sale = await storage.getPosSaleById(saleId, userId);
      if (!sale) {
        return res.status(404).json({ message: "Sale not found" });
      }

      res.json(sale);
    } catch (error) {
      console.error("Error fetching POS sale:", error);
      res.status(500).json({ message: "Failed to fetch POS sale" });
    }
  });

  app.get('/api/pos/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || user.accountType !== 'dealer') {
        return res.status(403).json({ message: "Only dealer accounts can access POS" });
      }

      const stats = await storage.getDealerPosSalesStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching POS stats:", error);
      res.status(500).json({ message: "Failed to fetch POS stats" });
    }
  });

  // Stripe Connect endpoints
  app.post('/api/stripe/connect/onboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || !user.email) {
        return res.status(400).json({ message: "User email required for Stripe Connect" });
      }

      let accountId = user.stripeAccountId;

      if (!accountId) {
        const account = await stripe.accounts.create({
          type: 'express',
          country: 'US',
          email: user.email,
          capabilities: {
            card_payments: { requested: true },
            transfers: { requested: true },
          },
        });
        accountId = account.id;

        await storage.updateUserStripeConnect(userId, accountId, false, false);
      }

      const origin = process.env.REPLIT_DEV_DOMAIN || `${req.protocol}://${req.get('host')}`;
      const accountLink = await stripe.accountLinks.create({
        account: accountId,
        refresh_url: `${origin}/seller-dashboard?stripe_refresh=true`,
        return_url: `${origin}/seller-dashboard?stripe_onboarding=complete`,
        type: 'account_onboarding',
      });

      res.json({ url: accountLink.url });
    } catch (error) {
      console.error("Error creating Stripe Connect onboarding:", error);
      res.status(500).json({ message: "Failed to create onboarding link" });
    }
  });

  app.get('/api/stripe/connect/onboard/refresh', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || !user.stripeAccountId) {
        return res.status(400).json({ message: "No Stripe account found" });
      }

      const origin = process.env.REPLIT_DEV_DOMAIN || `${req.protocol}://${req.get('host')}`;
      const accountLink = await stripe.accountLinks.create({
        account: user.stripeAccountId,
        refresh_url: `${origin}/seller-dashboard?stripe_refresh=true`,
        return_url: `${origin}/seller-dashboard?stripe_onboarding=complete`,
        type: 'account_onboarding',
      });

      res.json({ url: accountLink.url });
    } catch (error) {
      console.error("Error refreshing Stripe Connect onboarding:", error);
      res.status(500).json({ message: "Failed to refresh onboarding link" });
    }
  });

  app.get('/api/stripe/connect/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || !user.stripeAccountId) {
        return res.status(400).json({ message: "No Stripe account connected" });
      }

      const loginLink = await stripe.accounts.createLoginLink(user.stripeAccountId);
      res.json({ url: loginLink.url });
    } catch (error) {
      console.error("Error creating Stripe dashboard link:", error);
      res.status(500).json({ message: "Failed to create dashboard link" });
    }
  });

  app.get('/api/stripe/connect/status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);

      if (!user || !user.stripeAccountId) {
        return res.json({
          connected: false,
          onboardingComplete: false,
          payoutsEnabled: false,
          accountId: null,
        });
      }

      const account = await stripe.accounts.retrieve(user.stripeAccountId);

      const onboardingComplete = account.details_submitted || false;
      const payoutsEnabled = account.payouts_enabled || false;

      await storage.updateUserStripeConnect(
        userId,
        user.stripeAccountId,
        onboardingComplete,
        payoutsEnabled
      );

      res.json({
        connected: true,
        onboardingComplete,
        payoutsEnabled,
        accountId: user.stripeAccountId,
      });
    } catch (error) {
      console.error("Error fetching Stripe Connect status:", error);
      res.status(500).json({ message: "Failed to fetch Stripe status" });
    }
  });

  app.post('/api/stripe/connect/webhook', 
    express.raw({ type: 'application/json' }),
    async (req, res) => {
      try {
        const event = JSON.parse(req.body.toString('utf8'));

        if (event.type === 'account.updated') {
          const account = event.data.object;
          
          const [user] = await db
            .select()
            .from(users)
            .where(eq(users.stripeAccountId, account.id));

          if (user) {
            await storage.updateUserStripeConnect(
              user.id,
              account.id,
              account.details_submitted || false,
              account.payouts_enabled || false
            );

            console.log(`Updated Stripe Connect status for user ${user.id}`);
          }
        }

        res.json({ received: true });
      } catch (error) {
        console.error("Stripe Connect webhook error:", error);
        res.status(400).json({ error: 'Webhook processing failed' });
      }
    }
  );

  // Payout endpoints
  app.get('/api/payouts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const payouts = await storage.getSellerPayouts(userId);
      res.json(payouts);
    } catch (error) {
      console.error("Error fetching payouts:", error);
      res.status(500).json({ message: "Failed to fetch payouts" });
    }
  });

  app.post('/api/payouts/process/:transactionId', isAdmin, async (req: any, res) => {
    try {
      const transactionId = parseInt(req.params.transactionId);
      if (isNaN(transactionId)) {
        return res.status(400).json({ message: "Invalid transaction ID" });
      }

      const [transaction] = await db
        .select()
        .from(transactions)
        .where(eq(transactions.id, transactionId));

      if (!transaction) {
        return res.status(404).json({ message: "Transaction not found" });
      }

      const seller = await storage.getUser(transaction.sellerId);
      if (!seller || !seller.stripeAccountId || !seller.stripePayoutsEnabled) {
        return res.status(400).json({ 
          message: "Seller does not have Stripe Connect enabled" 
        });
      }

      const existingPayouts = await storage.getSellerPayouts(seller.id);
      const existingPayout = existingPayouts.find(
        p => p.transactionId === transactionId && p.status === 'completed'
      );

      if (existingPayout) {
        return res.status(400).json({ message: "Payout already processed" });
      }

      let payout;
      try {
        const transfer = await stripe.transfers.create({
          amount: Math.round(parseFloat(transaction.sellerPayout) * 100),
          currency: 'usd',
          destination: seller.stripeAccountId,
          transfer_group: `transaction_${transactionId}`,
          metadata: {
            transactionId: transactionId.toString(),
            sellerId: seller.id,
          },
        });

        payout = await storage.createPayout({
          sellerId: seller.id,
          transactionId: transactionId,
          amount: transaction.sellerPayout,
          stripeTransferId: transfer.id,
          status: 'completed',
          completedAt: new Date(),
        });

        console.log(`Payout processed for transaction ${transactionId}: $${transaction.sellerPayout}`);
      } catch (error: any) {
        payout = await storage.createPayout({
          sellerId: seller.id,
          transactionId: transactionId,
          amount: transaction.sellerPayout,
          status: 'failed',
          failureReason: error.message,
        });

        console.error(`Payout failed for transaction ${transactionId}:`, error);
      }

      res.json(payout);
    } catch (error) {
      console.error("Error processing payout:", error);
      res.status(500).json({ message: "Failed to process payout" });
    }
  });

  // Fractional Assets endpoints
  app.get('/api/fractional-assets', async (req, res) => {
    try {
      const { fractionalAssets } = await import('@shared/schema');
      const assets = await db
        .select()
        .from(fractionalAssets)
        .where(eq(fractionalAssets.status, 'active'));

      res.json(assets);
    } catch (error) {
      console.error("Error fetching fractional assets:", error);
      res.status(500).json({ message: "Failed to fetch fractional assets" });
    }
  });

  app.get('/api/fractional-assets/:id', async (req, res) => {
    try {
      const assetId = parseInt(req.params.id);
      if (isNaN(assetId)) {
        return res.status(400).json({ message: "Invalid asset ID" });
      }

      const { fractionalAssets } = await import('@shared/schema');
      const [asset] = await db
        .select()
        .from(fractionalAssets)
        .where(eq(fractionalAssets.id, assetId));

      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }

      res.json(asset);
    } catch (error) {
      console.error("Error fetching fractional asset:", error);
      res.status(500).json({ message: "Failed to fetch fractional asset" });
    }
  });

  app.post('/api/fractional-assets/buy', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { assetId, shares } = req.body;

      if (!assetId || !shares || shares < 1) {
        return res.status(400).json({ message: "Invalid request" });
      }

      const { fractionalAssets, fractionalShares, fractionalTrades } = await import('@shared/schema');

      // Get asset
      const [asset] = await db
        .select()
        .from(fractionalAssets)
        .where(eq(fractionalAssets.id, assetId));

      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }

      if (asset.availableShares < shares) {
        return res.status(400).json({ message: "Insufficient shares available" });
      }

      const totalCost = parseFloat(asset.pricePerShare) * shares;

      // Create trade record
      await db.insert(fractionalTrades).values({
        assetId,
        buyerId: userId,
        sharesTraded: shares,
        pricePerShare: asset.pricePerShare,
        totalAmount: totalCost.toString(),
        tradeType: 'purchase',
        status: 'completed',
      });

      // Check if user already owns shares
      const [existingShare] = await db
        .select()
        .from(fractionalShares)
        .where(
          and(
            eq(fractionalShares.assetId, assetId),
            eq(fractionalShares.userId, userId)
          )
        );

      if (existingShare) {
        // Update existing shares
        await db
          .update(fractionalShares)
          .set({
            sharesOwned: existingShare.sharesOwned + shares,
          })
          .where(eq(fractionalShares.id, existingShare.id));
      } else {
        // Create new share record
        await db.insert(fractionalShares).values({
          assetId,
          userId,
          sharesOwned: shares,
          purchasePrice: asset.pricePerShare,
        });
      }

      // Update available shares
      await db
        .update(fractionalAssets)
        .set({
          availableShares: asset.availableShares - shares,
        })
        .where(eq(fractionalAssets.id, assetId));

      res.json({ success: true, shares, totalCost });
    } catch (error) {
      console.error("Error buying shares:", error);
      res.status(500).json({ message: "Failed to purchase shares" });
    }
  });

  // Secondary Market - Get user portfolio
  app.get('/api/fractional/portfolio', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { fractionalShares, fractionalAssets } = await import('@shared/schema');

      const portfolio = await db
        .select({
          shareId: fractionalShares.id,
          assetId: fractionalShares.assetId,
          sharesOwned: fractionalShares.sharesOwned,
          purchasePrice: fractionalShares.purchasePrice,
          createdAt: fractionalShares.createdAt,
          itemName: fractionalAssets.itemName,
          category: fractionalAssets.category,
          imageUrl: fractionalAssets.imageUrl,
          currentPrice: fractionalAssets.pricePerShare,
          assetType: fractionalAssets.assetType,
        })
        .from(fractionalShares)
        .innerJoin(fractionalAssets, eq(fractionalShares.assetId, fractionalAssets.id))
        .where(eq(fractionalShares.userId, userId));

      res.json(portfolio);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      res.status(500).json({ message: "Failed to fetch portfolio" });
    }
  });

  // Secondary Market - List shares for sale
  app.post('/api/fractional/list-for-sale', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { assetId, shares, pricePerShare } = req.body;

      if (!assetId || !shares || shares < 1 || !pricePerShare || pricePerShare <= 0) {
        return res.status(400).json({ message: "Invalid request parameters" });
      }

      const { fractionalShares, resellListings } = await import('@shared/schema');

      // Verify user owns enough shares
      const [userShares] = await db
        .select()
        .from(fractionalShares)
        .where(
          and(
            eq(fractionalShares.assetId, assetId),
            eq(fractionalShares.userId, userId)
          )
        );

      if (!userShares || userShares.sharesOwned < shares) {
        return res.status(400).json({ message: "Insufficient shares owned" });
      }

      const totalValue = parseFloat(pricePerShare) * shares;

      // Create resell listing
      const [listing] = await db
        .insert(resellListings)
        .values({
          assetId,
          sellerId: userId,
          sharesAvailable: shares,
          pricePerShare: pricePerShare.toString(),
          status: 'active',
        })
        .returning();

      // Deduct shares from user's ownership
      await db
        .update(fractionalShares)
        .set({
          sharesOwned: userShares.sharesOwned - shares,
        })
        .where(eq(fractionalShares.id, userShares.id));

      res.json({ success: true, listing });
    } catch (error) {
      console.error("Error listing shares:", error);
      res.status(500).json({ message: "Failed to list shares for sale" });
    }
  });

  // Secondary Market - Get all resell listings
  app.get('/api/fractional/resell-market', async (req, res) => {
    try {
      const { resellListings, fractionalAssets, users } = await import('@shared/schema');

      const listings = await db
        .select({
          id: resellListings.id,
          assetId: resellListings.assetId,
          sellerId: resellListings.sellerId,
          sellerUsername: users.username,
          sharesAvailable: resellListings.sharesAvailable,
          pricePerShare: resellListings.pricePerShare,
          status: resellListings.status,
          createdAt: resellListings.createdAt,
          itemName: fractionalAssets.itemName,
          category: fractionalAssets.category,
          imageUrl: fractionalAssets.imageUrl,
          assetType: fractionalAssets.assetType,
          originalPrice: fractionalAssets.pricePerShare,
        })
        .from(resellListings)
        .innerJoin(fractionalAssets, eq(resellListings.assetId, fractionalAssets.id))
        .innerJoin(users, eq(resellListings.sellerId, users.id))
        .where(eq(resellListings.status, 'active'))
        .orderBy(sql`${resellListings.createdAt} DESC`);

      // Calculate totalValue for each listing
      const listingsWithTotal = listings.map(listing => ({
        ...listing,
        totalValue: (parseFloat(listing.pricePerShare) * listing.sharesAvailable).toFixed(2),
      }));

      res.json(listingsWithTotal);
    } catch (error) {
      console.error("Error fetching resell market:", error);
      res.status(500).json({ message: "Failed to fetch resell market" });
    }
  });

  // Secondary Market - Buy from resell listing
  app.post('/api/fractional/buy-resale', isAuthenticated, async (req: any, res) => {
    try {
      const buyerId = req.user.id;
      const { listingId, shares } = req.body;

      if (!listingId || !shares || shares < 1) {
        return res.status(400).json({ message: "Invalid request parameters" });
      }

      const { resellListings, fractionalShares, fractionalTrades } = await import('@shared/schema');

      // Get listing
      const [listing] = await db
        .select()
        .from(resellListings)
        .where(eq(resellListings.id, listingId));

      if (!listing || listing.status !== 'active') {
        return res.status(404).json({ message: "Listing not found or inactive" });
      }

      if (listing.sellerId === buyerId) {
        return res.status(400).json({ message: "Cannot buy your own listing" });
      }

      if (listing.sharesAvailable < shares) {
        return res.status(400).json({ message: "Insufficient shares available in listing" });
      }

      const totalCost = parseFloat(listing.pricePerShare) * shares;

      // Create trade record
      await db.insert(fractionalTrades).values({
        assetId: listing.assetId,
        sellerId: listing.sellerId,
        buyerId,
        sharesTraded: shares,
        pricePerShare: listing.pricePerShare,
        totalAmount: totalCost.toString(),
        tradeType: 'resale',
        status: 'completed',
      });

      // Transfer shares to buyer
      const [buyerShares] = await db
        .select()
        .from(fractionalShares)
        .where(
          and(
            eq(fractionalShares.assetId, listing.assetId),
            eq(fractionalShares.userId, buyerId)
          )
        );

      if (buyerShares) {
        await db
          .update(fractionalShares)
          .set({
            sharesOwned: buyerShares.sharesOwned + shares,
          })
          .where(eq(fractionalShares.id, buyerShares.id));
      } else {
        await db.insert(fractionalShares).values({
          assetId: listing.assetId,
          userId: buyerId,
          sharesOwned: shares,
          purchasePrice: listing.pricePerShare,
        });
      }

      // Update listing
      const newAvailable = listing.sharesAvailable - shares;
      if (newAvailable === 0) {
        await db
          .update(resellListings)
          .set({
            sharesAvailable: 0,
            status: 'sold',
          })
          .where(eq(resellListings.id, listingId));
      } else {
        await db
          .update(resellListings)
          .set({
            sharesAvailable: newAvailable,
          })
          .where(eq(resellListings.id, listingId));
      }

      res.json({ success: true, shares, totalCost });
    } catch (error) {
      console.error("Error buying resale shares:", error);
      res.status(500).json({ message: "Failed to purchase resale shares" });
    }
  });

  // Secondary Market - Cancel listing
  app.delete('/api/fractional/listing/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const listingId = parseInt(req.params.id);

      if (isNaN(listingId)) {
        return res.status(400).json({ message: "Invalid listing ID" });
      }

      const { resellListings, fractionalShares } = await import('@shared/schema');

      // Get listing
      const [listing] = await db
        .select()
        .from(resellListings)
        .where(eq(resellListings.id, listingId));

      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      if (listing.sellerId !== userId) {
        return res.status(403).json({ message: "Not authorized" });
      }

      if (listing.status !== 'active') {
        return res.status(400).json({ message: "Cannot cancel inactive listing" });
      }

      // Return shares to seller
      const [sellerShares] = await db
        .select()
        .from(fractionalShares)
        .where(
          and(
            eq(fractionalShares.assetId, listing.assetId),
            eq(fractionalShares.userId, userId)
          )
        );

      if (sellerShares) {
        await db
          .update(fractionalShares)
          .set({
            sharesOwned: sellerShares.sharesOwned + listing.sharesAvailable,
          })
          .where(eq(fractionalShares.id, sellerShares.id));
      } else {
        await db.insert(fractionalShares).values({
          assetId: listing.assetId,
          userId,
          sharesOwned: listing.sharesAvailable,
          purchasePrice: listing.pricePerShare,
        });
      }

      // Cancel listing
      await db
        .update(resellListings)
        .set({
          status: 'cancelled',
        })
        .where(eq(resellListings.id, listingId));

      res.json({ success: true });
    } catch (error) {
      console.error("Error cancelling listing:", error);
      res.status(500).json({ message: "Failed to cancel listing" });
    }
  });

  // Email Campaign endpoints
  app.get('/api/email-campaigns', async (req: any, res) => {
    try {
      const userId = 'admin'; // Hardcoded for owner use only
      const { emailCampaigns } = await import('@shared/schema');
      
      const campaigns = await db
        .select()
        .from(emailCampaigns)
        .where(eq(emailCampaigns.userId, userId))
        .orderBy(sql`${emailCampaigns.createdAt} DESC`);

      res.json(campaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.post('/api/email-campaigns', async (req: any, res) => {
    try {
      const userId = 'admin'; // Hardcoded for owner use only
      const { campaignName, subject, emailBody, recipients } = req.body;

      if (!campaignName || !subject || !emailBody || !recipients || recipients.length === 0) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const { emailCampaigns } = await import('@shared/schema');

      const [campaign] = await db
        .insert(emailCampaigns)
        .values({
          userId,
          campaignName,
          subject,
          emailBody,
          recipients,
          status: 'draft',
        })
        .returning();

      res.status(201).json(campaign);
    } catch (error) {
      console.error("Error creating campaign:", error);
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });

  app.post('/api/email-campaigns/:id/send', async (req: any, res) => {
    try {
      const userId = 'admin'; // Hardcoded for owner use only
      const campaignId = parseInt(req.params.id);

      if (isNaN(campaignId)) {
        return res.status(400).json({ message: "Invalid campaign ID" });
      }

      const { emailCampaigns, emailLogs } = await import('@shared/schema');

      // Get campaign
      const [campaign] = await db
        .select()
        .from(emailCampaigns)
        .where(
          and(
            eq(emailCampaigns.id, campaignId),
            eq(emailCampaigns.userId, userId)
          )
        );

      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      if (campaign.status === 'sending' || campaign.status === 'completed') {
        return res.status(400).json({ message: "Campaign already sent or in progress" });
      }

      // Update campaign status
      await db
        .update(emailCampaigns)
        .set({
          status: 'sending',
          startedAt: new Date(),
        })
        .where(eq(emailCampaigns.id, campaignId));

      // Send emails asynchronously
      (async () => {
        const { getUncachableResendClient } = await import('./resend-client');
        let sentCount = 0;
        let failedCount = 0;

        for (const recipientEmail of campaign.recipients) {
          try {
            const { client, fromEmail } = await getUncachableResendClient();
            
            const result = await client.emails.send({
              from: fromEmail,
              to: recipientEmail,
              subject: campaign.subject,
              html: campaign.emailBody,
            });

            await db.insert(emailLogs).values({
              campaignId: campaign.id,
              recipientEmail,
              subject: campaign.subject,
              emailBody: campaign.emailBody,
              status: 'sent',
              resendId: result.data?.id,
              sentAt: new Date(),
            });

            sentCount++;
          } catch (error: any) {
            console.error(`Failed to send email to ${recipientEmail}:`, error);
            
            await db.insert(emailLogs).values({
              campaignId: campaign.id,
              recipientEmail,
              subject: campaign.subject,
              emailBody: campaign.emailBody,
              status: 'failed',
              errorMessage: error.message || 'Unknown error',
            });

            failedCount++;
          }

          // Add delay between emails to avoid rate limits
          await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Update campaign when complete
        await db
          .update(emailCampaigns)
          .set({
            status: 'completed',
            sentCount,
            failedCount,
            completedAt: new Date(),
          })
          .where(eq(emailCampaigns.id, campaignId));
      })();

      res.json({ message: "Campaign sending started", campaignId });
    } catch (error) {
      console.error("Error sending campaign:", error);
      res.status(500).json({ message: "Failed to send campaign" });
    }
  });

  app.get('/api/email-campaigns/:id/logs', async (req: any, res) => {
    try {
      const userId = 'admin'; // Hardcoded for owner use only
      const campaignId = parseInt(req.params.id);

      if (isNaN(campaignId)) {
        return res.status(400).json({ message: "Invalid campaign ID" });
      }

      const { emailCampaigns, emailLogs } = await import('@shared/schema');

      // Verify campaign belongs to user
      const [campaign] = await db
        .select()
        .from(emailCampaigns)
        .where(
          and(
            eq(emailCampaigns.id, campaignId),
            eq(emailCampaigns.userId, userId)
          )
        );

      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      const logs = await db
        .select()
        .from(emailLogs)
        .where(eq(emailLogs.campaignId, campaignId))
        .orderBy(sql`${emailLogs.createdAt} DESC`);

      res.json(logs);
    } catch (error) {
      console.error("Error fetching email logs:", error);
      res.status(500).json({ message: "Failed to fetch email logs" });
    }
  });

  app.delete('/api/email-campaigns/:id', async (req: any, res) => {
    try {
      const userId = 'admin'; // Hardcoded for owner use only
      const campaignId = parseInt(req.params.id);

      if (isNaN(campaignId)) {
        return res.status(400).json({ message: "Invalid campaign ID" });
      }

      const { emailCampaigns } = await import('@shared/schema');

      const [campaign] = await db
        .select()
        .from(emailCampaigns)
        .where(
          and(
            eq(emailCampaigns.id, campaignId),
            eq(emailCampaigns.userId, userId)
          )
        );

      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      if (campaign.status === 'sending') {
        return res.status(400).json({ message: "Cannot delete campaign while sending" });
      }

      await db
        .delete(emailCampaigns)
        .where(eq(emailCampaigns.id, campaignId));

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting campaign:", error);
      res.status(500).json({ message: "Failed to delete campaign" });
    }
  });

  // NFT Marketplace API Endpoints
  
  // Get all NFT collections
  app.get('/api/nft/collections', async (req, res) => {
    try {
      const { nftCollections } = await import('@shared/schema');
      const collections = await db.select().from(nftCollections);
      res.json(collections);
    } catch (error) {
      console.error("Error fetching NFT collections:", error);
      res.status(500).json({ message: "Failed to fetch collections" });
    }
  });

  // Get NFT listings (secondary market only - user-listed NFTs)
  app.get('/api/nft/listings', async (req, res) => {
    try {
      const { nfts, nftCollections, nftListings } = await import('@shared/schema');
      const collectionId = req.query.collectionId ? parseInt(req.query.collectionId as string) : null;
      const sortBy = req.query.sortBy as string || 'newest';

      // Build conditions for secondary market listings
      const conditions = [eq(nftListings.status, 'active')];
      if (collectionId) {
        conditions.push(eq(nfts.collectionId, collectionId));
      }
      if (sortBy.startsWith('price')) {
        const maxPrice = parseInt(sortBy.replace('price', ''));
        conditions.push(sql`${nftListings.priceOFT} < ${maxPrice}`);
      }

      // Get only user-listed NFTs from secondary market
      let queryBuilder = db.select({
        id: nfts.id,
        collectionId: nfts.collectionId,
        name: nfts.name,
        tokenId: nfts.tokenId,
        imageUrl: nfts.imageUrl,
        description: nfts.description,
        priceOFT: nftListings.priceOFT, // Use listing price
        rarity: nfts.rarity,
        attributes: nfts.attributes,
        status: sql<string>`'listed'`.as('status'),
        createdAt: nftListings.createdAt,
        collection: {
          id: nftCollections.id,
          name: nftCollections.name,
          slug: nftCollections.slug,
        },
      })
      .from(nftListings)
      .innerJoin(nfts, eq(nftListings.nftId, nfts.id))
      .leftJoin(nftCollections, eq(nfts.collectionId, nftCollections.id))
      .where(and(...conditions));

      // Apply sorting
      let result;
      if (sortBy === 'oldest') {
        result = await queryBuilder.orderBy(sql`${nftListings.createdAt} ASC`);
      } else if (sortBy === 'pricea') {
        result = await queryBuilder.orderBy(sql`${nftListings.priceOFT} ASC`);
      } else if (sortBy === 'priced') {
        result = await queryBuilder.orderBy(sql`${nftListings.priceOFT} DESC`);
      } else if (!sortBy.startsWith('price')) {
        // Default to newest
        result = await queryBuilder.orderBy(sql`${nftListings.createdAt} DESC`);
      } else {
        result = await queryBuilder;
      }

      res.json(result);
    } catch (error) {
      console.error("Error fetching NFT listings:", error);
      res.status(500).json({ message: "Failed to fetch listings" });
    }
  });

  // Get user's owned NFTs
  app.get('/api/nft/my-nfts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { nfts, nftOwnership, nftCollections, nftListings } = await import('@shared/schema');

      const ownedNfts = await db.select({
        id: nfts.id,
        collectionId: nfts.collectionId,
        name: nfts.name,
        tokenId: nfts.tokenId,
        imageUrl: nfts.imageUrl,
        description: nfts.description,
        priceOFT: nfts.priceOFT,
        rarity: nfts.rarity,
        attributes: nfts.attributes,
        status: nfts.status,
        createdAt: nfts.createdAt,
        purchasePrice: nftOwnership.purchasePrice,
        purchasedAt: nftOwnership.purchasedAt,
        listingId: nftListings.id,
        listingPrice: nftListings.priceOFT,
        listingStatus: nftListings.status,
        collection: {
          id: nftCollections.id,
          name: nftCollections.name,
        },
      })
      .from(nftOwnership)
      .leftJoin(nfts, eq(nftOwnership.nftId, nfts.id))
      .leftJoin(nftCollections, eq(nfts.collectionId, nftCollections.id))
      .leftJoin(nftListings, and(
        eq(nftListings.nftId, nfts.id),
        eq(nftListings.sellerId, userId),
        eq(nftListings.status, 'active')
      ))
      .where(eq(nftOwnership.userId, userId))
      .orderBy(sql`${nftOwnership.purchasedAt} DESC`);

      // Map to include isListed flag
      const nftsWithListingInfo = ownedNfts.map(nft => ({
        ...nft,
        isListed: !!nft.listingId,
      }));

      res.json(nftsWithListingInfo);
    } catch (error) {
      console.error("Error fetching user's NFTs:", error);
      res.status(500).json({ message: "Failed to fetch your NFTs" });
    }
  });

  // Get single NFT details
  app.get('/api/nft/:id', async (req, res) => {
    try {
      const nftId = parseInt(req.params.id);
      const { nfts, nftCollections } = await import('@shared/schema');

      const [nft] = await db.select({
        id: nfts.id,
        collectionId: nfts.collectionId,
        name: nfts.name,
        tokenId: nfts.tokenId,
        imageUrl: nfts.imageUrl,
        description: nfts.description,
        priceOFT: nfts.priceOFT,
        rarity: nfts.rarity,
        attributes: nfts.attributes,
        status: nfts.status,
        createdAt: nfts.createdAt,
        collection: {
          id: nftCollections.id,
          name: nftCollections.name,
          description: nftCollections.description,
        },
      })
      .from(nfts)
      .leftJoin(nftCollections, eq(nfts.collectionId, nftCollections.id))
      .where(eq(nfts.id, nftId));

      if (!nft) {
        return res.status(404).json({ message: "NFT not found" });
      }

      res.json(nft);
    } catch (error) {
      console.error("Error fetching NFT details:", error);
      res.status(500).json({ message: "Failed to fetch NFT details" });
    }
  });

  // Buy NFT
  // List owned NFT for sale
  app.post('/api/nft/:id/list', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const nftId = parseInt(req.params.id);
      const { priceOFT } = req.body;
      const { nfts, nftOwnership, nftListings } = await import('@shared/schema');
      const { eq, and } = await import('drizzle-orm');

      // Check if user owns this NFT
      const [ownership] = await db.select()
        .from(nftOwnership)
        .where(and(
          eq(nftOwnership.nftId, nftId),
          eq(nftOwnership.userId, userId)
        ));

      if (!ownership) {
        return res.status(403).json({ message: 'You do not own this NFT' });
      }

      // Check if already listed
      const [existingListing] = await db.select()
        .from(nftListings)
        .where(and(
          eq(nftListings.nftId, nftId),
          eq(nftListings.status, 'active')
        ));

      if (existingListing) {
        return res.status(400).json({ message: 'NFT is already listed for sale' });
      }

      // Create listing
      const [listing] = await db.insert(nftListings).values({
        nftId,
        sellerId: userId,
        priceOFT: priceOFT.toString(),
        status: 'active',
      }).returning();

      res.json(listing);
    } catch (error) {
      console.error('Error listing NFT:', error);
      res.status(500).json({ message: 'Failed to list NFT' });
    }
  });

  // Cancel NFT listing
  app.delete('/api/nft/listing/:nftId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const nftId = parseInt(req.params.nftId);
      const { nftListings } = await import('@shared/schema');
      const { eq, and } = await import('drizzle-orm');

      // Delete active listing for this NFT by this user
      await db.delete(nftListings)
        .where(and(
          eq(nftListings.nftId, nftId),
          eq(nftListings.sellerId, userId),
          eq(nftListings.status, 'active')
        ));

      res.json({ success: true });
    } catch (error) {
      console.error('Error canceling listing:', error);
      res.status(500).json({ message: 'Failed to cancel listing' });
    }
  });

  app.post('/api/nft/:id/buy', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const nftId = parseInt(req.params.id);
      const { nfts, nftOwnership } = await import('@shared/schema');

      // Check if NFT exists and is available
      const [nft] = await db.select().from(nfts).where(eq(nfts.id, nftId));
      
      if (!nft) {
        return res.status(404).json({ message: "NFT not found" });
      }

      if (nft.status !== 'available') {
        return res.status(400).json({ message: "NFT is not available for purchase" });
      }

      // Check if user already owns this NFT
      const [existing] = await db
        .select()
        .from(nftOwnership)
        .where(and(eq(nftOwnership.nftId, nftId), eq(nftOwnership.userId, userId)));

      if (existing) {
        return res.status(400).json({ message: "You already own this NFT" });
      }

      // Create ownership record
      await db.insert(nftOwnership).values({
        userId,
        nftId,
        purchasePrice: nft.priceOFT,
        purchasedAt: new Date(),
      });

      // Update NFT status to sold
      await db.update(nfts).set({ status: 'sold' }).where(eq(nfts.id, nftId));

      res.json({ 
        message: "NFT purchased successfully",
        nftId,
        price: nft.priceOFT,
      });
    } catch (error) {
      console.error("Error purchasing NFT:", error);
      res.status(500).json({ message: "Failed to purchase NFT" });
    }
  });

  // ============================================
  // ONFA Blockchain Integration API Endpoints
  // ============================================

  // Get ONFA marketplace listings (For Sale list from ONFA blockchain)
  app.get('/api/onfa/listings', async (req, res) => {
    try {
      const { collectionId, sortBy, limit, offset } = req.query;
      const listings = await onfaApi.getForSaleList({
        collectionId: collectionId as string,
        sortBy: sortBy as string,
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
      });
      res.json(listings);
    } catch (error) {
      console.error("Error fetching ONFA listings:", error);
      res.status(500).json({ message: "Failed to fetch ONFA listings" });
    }
  });

  // Get single ONFA listing
  app.get('/api/onfa/listings/:id', async (req, res) => {
    try {
      const listing = await onfaApi.getListing(req.params.id);
      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }
      res.json(listing);
    } catch (error) {
      console.error("Error fetching ONFA listing:", error);
      res.status(500).json({ message: "Failed to fetch listing" });
    }
  });

  // Get ONFA collections
  app.get('/api/onfa/collections', async (req, res) => {
    try {
      const collections = await onfaApi.getCollections();
      res.json(collections);
    } catch (error) {
      console.error("Error fetching ONFA collections:", error);
      res.status(500).json({ message: "Failed to fetch collections" });
    }
  });

  // Get NFT by serial number
  app.get('/api/onfa/nft/:serialNumber', async (req, res) => {
    try {
      const nft = await onfaApi.getNFTBySerial(req.params.serialNumber);
      if (!nft) {
        return res.status(404).json({ message: "NFT not found" });
      }
      res.json(nft);
    } catch (error) {
      console.error("Error fetching NFT:", error);
      res.status(500).json({ message: "Failed to fetch NFT" });
    }
  });

  // Authenticate with ONFA Pass
  app.post('/api/onfa/auth', async (req, res) => {
    try {
      const { passId, signature } = req.body;
      const user = await onfaApi.authenticateWithONFAPass({ passId, signature });
      if (!user) {
        return res.status(401).json({ message: "Authentication failed" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error authenticating with ONFA Pass:", error);
      res.status(500).json({ message: "Authentication failed" });
    }
  });

  // Get user's ONFA assets (requires ONFA Pass ID)
  app.get('/api/onfa/assets/:passId', async (req, res) => {
    try {
      const assets = await onfaApi.getUserAssets(req.params.passId);
      res.json(assets);
    } catch (error) {
      console.error("Error fetching user assets:", error);
      res.status(500).json({ message: "Failed to fetch assets" });
    }
  });

  // Create a new listing on ONFA
  app.post('/api/onfa/listings', async (req, res) => {
    try {
      const { passId, serialNumber, priceOFT, listingType, auctionDurationHours } = req.body;
      if (!passId || !serialNumber || !priceOFT) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      const listing = await onfaApi.createListing(passId, {
        serialNumber,
        priceOFT,
        listingType: listingType || 'fixed',
        auctionDurationHours,
      });
      res.json(listing);
    } catch (error: any) {
      console.error("Error creating listing:", error);
      res.status(500).json({ message: error.message || "Failed to create listing" });
    }
  });

  // Cancel/end a listing
  app.delete('/api/onfa/listings/:listingId', async (req, res) => {
    try {
      const { passId } = req.body;
      if (!passId) {
        return res.status(400).json({ message: "ONFA Pass ID required" });
      }
      const success = await onfaApi.cancelListing(passId, req.params.listingId);
      if (!success) {
        return res.status(403).json({ message: "Cannot cancel this listing" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error canceling listing:", error);
      res.status(500).json({ message: "Failed to cancel listing" });
    }
  });

  // Buy an NFT
  app.post('/api/onfa/listings/:listingId/buy', async (req, res) => {
    try {
      const { buyerAddress } = req.body;
      const result = await onfaApi.buyNFT({
        listingId: req.params.listingId,
        buyerAddress,
      });
      if (!result.success) {
        return res.status(400).json({ message: "Purchase failed" });
      }
      res.json(result);
    } catch (error) {
      console.error("Error buying NFT:", error);
      res.status(500).json({ message: "Failed to purchase NFT" });
    }
  });

  // Place a bid on an auction
  app.post('/api/onfa/listings/:listingId/bid', async (req, res) => {
    try {
      const { bidderAddress, bidAmountOFT } = req.body;
      const result = await onfaApi.placeBid({
        listingId: req.params.listingId,
        bidderAddress,
        bidAmountOFT,
      });
      if (!result.success) {
        return res.status(400).json({ message: "Bid failed - must be higher than current bid" });
      }
      res.json(result);
    } catch (error) {
      console.error("Error placing bid:", error);
      res.status(500).json({ message: "Failed to place bid" });
    }
  });

  // ============================================
  // Brand Label Management for Fake Detection
  // ============================================
  
  // Get all brand labels with sample counts (optionally filtered by brandId)
  app.get('/api/brand-labels', async (req, res) => {
    try {
      const { brandId } = req.query;
      
      let query = db
        .select({
          id: brandLabels.id,
          name: brandLabels.name,
          brandId: brandLabels.brandId,
          nyckelLabelId: brandLabels.nyckelLabelId,
          isAuthentic: brandLabels.isAuthentic,
          category: brandLabels.category,
          createdAt: brandLabels.createdAt,
        })
        .from(brandLabels);

      let labels;
      if (brandId) {
        labels = await query.where(eq(brandLabels.brandId, parseInt(brandId as string))).orderBy(brandLabels.name);
      } else {
        labels = await query.orderBy(brandLabels.name);
      }

      // Get sample counts for each label
      const labelsWithCounts = await Promise.all(
        labels.map(async (label) => {
          const [countResult] = await db
            .select({ count: sql<number>`count(*)::int` })
            .from(trainingSamples)
            .where(eq(trainingSamples.labelId, label.id));
          return { ...label, sampleCount: countResult?.count || 0 };
        })
      );

      res.json(labelsWithCounts);
    } catch (error) {
      console.error('Error fetching brand labels:', error);
      res.status(500).json({ message: 'Failed to fetch labels' });
    }
  });
  
  // Get all training samples for a brand (filtered by labels belonging to that brand)
  app.get('/api/brand-labels/samples', async (req, res) => {
    try {
      const { brandId } = req.query;
      
      if (!brandId) {
        return res.status(400).json({ message: 'brandId is required' });
      }

      // Get all labels for this brand
      const brandLabelIds = await db
        .select({ id: brandLabels.id })
        .from(brandLabels)
        .where(eq(brandLabels.brandId, parseInt(brandId as string)));

      if (brandLabelIds.length === 0) {
        return res.json([]);
      }

      const labelIds = brandLabelIds.map(l => l.id);
      
      const samples = await db
        .select({
          id: trainingSamples.id,
          labelId: trainingSamples.labelId,
          imageUrl: trainingSamples.imageUrl,
          nyckelSampleId: trainingSamples.nyckelSampleId,
          createdAt: trainingSamples.createdAt,
        })
        .from(trainingSamples)
        .where(inArray(trainingSamples.labelId, labelIds))
        .orderBy(trainingSamples.createdAt);

      res.json(samples);
    } catch (error) {
      console.error('Error fetching brand samples:', error);
      res.status(500).json({ message: 'Failed to fetch samples' });
    }
  });
  
  // Add a training sample (not tied to a specific label path)
  app.post('/api/brand-labels/samples', upload.single('image'), async (req: any, res) => {
    try {
      const { labelId, imageUrl } = req.body;
      const userId = req.user?.id;

      if (!labelId) {
        return res.status(400).json({ message: 'labelId is required' });
      }

      // Get the label info
      const [label] = await db
        .select()
        .from(brandLabels)
        .where(eq(brandLabels.id, parseInt(labelId)));

      if (!label) {
        return res.status(404).json({ message: 'Label not found' });
      }

      let finalImageUrl: string;
      if (req.file) {
        const base64 = req.file.buffer.toString('base64');
        finalImageUrl = `data:${req.file.mimetype};base64,${base64}`;
      } else if (imageUrl) {
        finalImageUrl = imageUrl;
      } else {
        return res.status(400).json({ message: 'Image file or URL is required' });
      }

      // Upload to Nyckel if label has nyckelLabelId
      let nyckelSampleId: string | null = null;
      if (label.nyckelLabelId) {
        try {
          nyckelSampleId = await nyckelClient.addSampleWithAnnotation(
            finalImageUrl,
            label.nyckelLabelId,
            `label=${label.name}_${Date.now()}`
          );
        } catch (nyckelError) {
          console.error('Error uploading to Nyckel:', nyckelError);
        }
      }

      // Save to database
      const [newSample] = await db
        .insert(trainingSamples)
        .values({
          labelId: parseInt(labelId),
          imageUrl: finalImageUrl,
          nyckelSampleId,
          uploadedBy: userId || null,
        })
        .returning();

      res.json(newSample);
    } catch (error) {
      console.error('Error adding training sample:', error);
      res.status(500).json({ message: 'Failed to add sample' });
    }
  });
  
  // Update a sample's label
  app.patch('/api/brand-labels/samples/:id', async (req: any, res) => {
    try {
      const sampleId = parseInt(req.params.id);
      const { labelId } = req.body;

      if (!labelId) {
        return res.status(400).json({ message: 'labelId is required' });
      }

      const [updated] = await db
        .update(trainingSamples)
        .set({ labelId: parseInt(labelId) })
        .where(eq(trainingSamples.id, sampleId))
        .returning();

      if (!updated) {
        return res.status(404).json({ message: 'Sample not found' });
      }

      res.json(updated);
    } catch (error) {
      console.error('Error updating sample label:', error);
      res.status(500).json({ message: 'Failed to update sample' });
    }
  });
  
  // Delete a training sample
  app.delete('/api/brand-labels/samples/:id', async (req: any, res) => {
    try {
      const sampleId = parseInt(req.params.id);

      // Get sample to check for Nyckel ID
      const [sample] = await db
        .select()
        .from(trainingSamples)
        .where(eq(trainingSamples.id, sampleId));

      if (!sample) {
        return res.status(404).json({ message: 'Sample not found' });
      }

      // Delete from Nyckel if we have the ID
      if (sample.nyckelSampleId) {
        try {
          await nyckelClient.deleteSample(sample.nyckelSampleId);
        } catch (nyckelError) {
          console.error('Error deleting from Nyckel:', nyckelError);
        }
      }

      await db.delete(trainingSamples).where(eq(trainingSamples.id, sampleId));

      res.json({ message: 'Sample deleted successfully' });
    } catch (error) {
      console.error('Error deleting sample:', error);
      res.status(500).json({ message: 'Failed to delete sample' });
    }
  });

  // Create a new brand label
  app.post('/api/brand-labels', async (req: any, res) => {
    try {
      const { name, category, brandId, isAuthentic } = req.body;
      
      if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ message: 'Label name is required' });
      }

      // Create label in Nyckel first
      let nyckelLabelId: string | undefined;
      try {
        const nyckelLabel = await nyckelClient.createLabel(name.trim());
        nyckelLabelId = nyckelLabel.id;
        console.log(`Created Nyckel label: ${name} with ID: ${nyckelLabelId}`);
      } catch (nyckelError) {
        console.error('Error creating Nyckel label:', nyckelError);
        // Continue even if Nyckel fails - we can sync later
      }

      // Create in database
      const [newLabel] = await db
        .insert(brandLabels)
        .values({
          name: name.trim(),
          category: category || null,
          brandId: brandId ? parseInt(brandId) : null,
          isAuthentic: isAuthentic !== undefined ? isAuthentic : true,
          nyckelLabelId: nyckelLabelId || null,
        })
        .returning();

      res.json({ ...newLabel, sampleCount: 0 });
    } catch (error) {
      console.error('Error creating brand label:', error);
      res.status(500).json({ message: 'Failed to create label' });
    }
  });

  // Update a brand label
  app.patch('/api/brand-labels/:id', async (req: any, res) => {
    try {
      const labelId = parseInt(req.params.id);
      const { name, category } = req.body;

      if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ message: 'Label name is required' });
      }

      // Check if label exists
      const [existing] = await db
        .select()
        .from(brandLabels)
        .where(eq(brandLabels.id, labelId));

      if (!existing) {
        return res.status(404).json({ message: 'Label not found' });
      }

      // Check for name conflict
      const [conflict] = await db
        .select()
        .from(brandLabels)
        .where(and(eq(brandLabels.name, name.trim()), ne(brandLabels.id, labelId)));

      if (conflict) {
        return res.status(400).json({ message: 'Another label with this name already exists' });
      }

      // Update in database
      const [updated] = await db
        .update(brandLabels)
        .set({
          name: name.trim(),
          category: category || null,
          updatedAt: new Date(),
        })
        .where(eq(brandLabels.id, labelId))
        .returning();

      res.json(updated);
    } catch (error) {
      console.error('Error updating brand label:', error);
      res.status(500).json({ message: 'Failed to update label' });
    }
  });

  // Delete a brand label
  app.delete('/api/brand-labels/:id', async (req: any, res) => {
    try {
      const labelId = parseInt(req.params.id);

      // Check if label exists
      const [existing] = await db
        .select()
        .from(brandLabels)
        .where(eq(brandLabels.id, labelId));

      if (!existing) {
        return res.status(404).json({ message: 'Label not found' });
      }

      // Get all samples for this label to delete from Nyckel
      const samples = await db
        .select()
        .from(trainingSamples)
        .where(eq(trainingSamples.labelId, labelId));

      // Delete all samples from Nyckel
      for (const sample of samples) {
        if (sample.nyckelSampleId) {
          try {
            await nyckelClient.deleteSample(sample.nyckelSampleId);
            console.log(`Deleted Nyckel sample: ${sample.nyckelSampleId}`);
          } catch (nyckelError) {
            console.error('Error deleting Nyckel sample:', nyckelError);
          }
        }
      }

      // Delete label from Nyckel if we have the ID
      if (existing.nyckelLabelId) {
        try {
          await nyckelClient.deleteLabel(existing.nyckelLabelId);
          console.log(`Deleted Nyckel label: ${existing.nyckelLabelId}`);
        } catch (nyckelError) {
          console.error('Error deleting Nyckel label:', nyckelError);
          // Continue even if Nyckel fails
        }
      }

      // Delete samples from local database first
      await db.delete(trainingSamples).where(eq(trainingSamples.labelId, labelId));
      
      // Delete label from database
      await db.delete(brandLabels).where(eq(brandLabels.id, labelId));

      res.json({ message: 'Label and all samples deleted successfully' });
    } catch (error) {
      console.error('Error deleting brand label:', error);
      res.status(500).json({ message: 'Failed to delete label' });
    }
  });

  // Get training samples for a label
  app.get('/api/brand-labels/:id/samples', async (req, res) => {
    try {
      const labelId = parseInt(req.params.id);

      const samples = await db
        .select()
        .from(trainingSamples)
        .where(eq(trainingSamples.labelId, labelId))
        .orderBy(trainingSamples.createdAt);

      res.json(samples);
    } catch (error) {
      console.error('Error fetching training samples:', error);
      res.status(500).json({ message: 'Failed to fetch samples' });
    }
  });

  // Upload a training sample with label
  app.post('/api/brand-labels/:id/samples', upload.single('image'), async (req: any, res) => {
    try {
      const labelId = parseInt(req.params.id);
      const userId = req.user?.id;

      if (!req.file) {
        return res.status(400).json({ message: 'Image file is required' });
      }

      // Check if label exists
      const [label] = await db
        .select()
        .from(brandLabels)
        .where(eq(brandLabels.id, labelId));

      if (!label) {
        return res.status(404).json({ message: 'Label not found' });
      }

      // Convert image to base64 data URI
      const base64Image = req.file.buffer.toString('base64');
      const dataUri = `data:${req.file.mimetype};base64,${base64Image}`;

      // Upload to Nyckel with annotation if we have the label ID
      let nyckelSampleId: string | undefined;
      if (label.nyckelLabelId) {
        try {
          nyckelSampleId = await nyckelClient.addSampleWithAnnotation(
            dataUri,
            label.nyckelLabelId,
            `sample_${Date.now()}`
          );
          console.log(`Uploaded sample to Nyckel with ID: ${nyckelSampleId}`);
        } catch (nyckelError) {
          console.error('Error uploading to Nyckel:', nyckelError);
          // Continue even if Nyckel fails
        }
      }

      // Store in database
      const [newSample] = await db
        .insert(trainingSamples)
        .values({
          labelId,
          imageUrl: dataUri,
          nyckelSampleId: nyckelSampleId || null,
          uploadedBy: userId || null,
        })
        .returning();

      res.json(newSample);
    } catch (error) {
      console.error('Error uploading training sample:', error);
      res.status(500).json({ message: 'Failed to upload sample' });
    }
  });

  // Delete a training sample
  app.delete('/api/training-samples/:id', async (req: any, res) => {
    try {
      const sampleId = parseInt(req.params.id);

      // Check if sample exists
      const [existing] = await db
        .select()
        .from(trainingSamples)
        .where(eq(trainingSamples.id, sampleId));

      if (!existing) {
        return res.status(404).json({ message: 'Sample not found' });
      }

      // Delete from Nyckel if we have the sample ID
      if (existing.nyckelSampleId) {
        try {
          await nyckelClient.deleteSample(existing.nyckelSampleId);
          console.log(`Deleted Nyckel sample: ${existing.nyckelSampleId}`);
        } catch (nyckelError) {
          console.error('Error deleting Nyckel sample:', nyckelError);
          // Continue even if Nyckel fails
        }
      }

      // Delete from database
      await db.delete(trainingSamples).where(eq(trainingSamples.id, sampleId));

      res.json({ message: 'Sample deleted successfully' });
    } catch (error) {
      console.error('Error deleting training sample:', error);
      res.status(500).json({ message: 'Failed to delete sample' });
    }
  });

  // Sync labels with Nyckel
  app.post('/api/brand-labels/sync-nyckel', async (req: any, res) => {
    try {
      // Get labels from Nyckel
      const nyckelLabels = await nyckelClient.getLabels();
      
      // Get our local labels
      const localLabels = await db.select().from(brandLabels);
      
      // Update local labels with Nyckel IDs if they match by name
      for (const localLabel of localLabels) {
        const matchingNyckel = nyckelLabels.find(
          nl => nl.name.toLowerCase() === localLabel.name.toLowerCase()
        );
        
        if (matchingNyckel && localLabel.nyckelLabelId !== matchingNyckel.id) {
          await db
            .update(brandLabels)
            .set({ nyckelLabelId: matchingNyckel.id, updatedAt: new Date() })
            .where(eq(brandLabels.id, localLabel.id));
        }
      }

      res.json({ 
        message: 'Labels synced with Nyckel',
        nyckelLabels: nyckelLabels.length,
        localLabels: localLabels.length,
      });
    } catch (error) {
      console.error('Error syncing with Nyckel:', error);
      res.status(500).json({ message: 'Failed to sync with Nyckel' });
    }
  });

  // ========== AUTOMATED BRAND DATABASE BUILDER ==========
  
  // Get the master plan for brand database building
  app.get('/api/admin/brand-builder/plan', async (req: any, res) => {
    try {
      const plan = getMasterListPlan();
      res.json({
        plan,
        stats: {
          totalCategories: LUXURY_BRAND_MASTER_LIST.length,
          totalBrands: getTotalBrandsCount(),
          totalProducts: getTotalProductsCount(),
          totalLabels: getTotalLabelsCount(),
        },
        categories: LUXURY_BRAND_MASTER_LIST.map(cat => ({
          name: cat.name,
          brandCount: cat.brands.length,
          brands: cat.brands.map(b => ({
            name: b.name,
            productCount: b.products.length,
            products: b.products
          }))
        }))
      });
    } catch (error) {
      console.error('Error getting brand builder plan:', error);
      res.status(500).json({ message: 'Failed to get brand builder plan' });
    }
  });

  // Execute the automated brand database build
  app.post('/api/admin/brand-builder/execute', async (req: any, res) => {
    try {
      const { password } = req.body;
      
      // Simple password protection
      if (password !== 'pass') {
        return res.status(401).json({ message: 'Invalid admin password' });
      }
      
      const logs: string[] = [];
      
      const result = await buildBrandDatabase((progress) => {
        // Collect logs as we go
        if (progress.log.length > logs.length) {
          logs.push(...progress.log.slice(logs.length));
        }
      });
      
      res.json({
        success: true,
        ...result,
        logs
      });
    } catch (error) {
      console.error('Error executing brand builder:', error);
      res.status(500).json({ 
        success: false,
        message: 'Failed to execute brand builder',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Get image population status
  app.get('/api/admin/brand-builder/image-status', async (req: any, res) => {
    try {
      const stats = await getLabelsNeedingImagesCount();
      res.json(stats);
    } catch (error) {
      console.error('Error getting image status:', error);
      res.status(500).json({ message: 'Failed to get image status' });
    }
  });

  // Populate real labels with images from SERP API
  app.post('/api/admin/brand-builder/populate-images', async (req: any, res) => {
    try {
      const { password, delayMs, imagesPerLabel, maxLabels } = req.body;
      
      if (password !== 'pass') {
        return res.status(401).json({ message: 'Invalid admin password' });
      }
      
      const logs: string[] = [];
      
      const result = await populateLabelImages((progress) => {
        if (progress.log.length > logs.length) {
          logs.push(...progress.log.slice(logs.length));
        }
      }, {
        delayMs: delayMs || 2000,
        imagesPerLabel: imagesPerLabel || 3,
        maxLabels: maxLabels || 0
      });
      
      res.json({
        success: true,
        ...result,
        logs
      });
    } catch (error) {
      console.error('Error populating images:', error);
      res.status(500).json({ 
        success: false,
        message: 'Failed to populate images',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Start fully automated image population (runs in background)
  app.post('/api/admin/brand-builder/start-automation', async (req: any, res) => {
    try {
      const { password } = req.body;
      
      if (password !== 'pass') {
        return res.status(401).json({ message: 'Invalid admin password' });
      }

      const status = getBackgroundJobStatus();
      if (status.isRunning) {
        return res.json({ 
          success: false, 
          message: 'Automation already running',
          status 
        });
      }
      
      // Start the background job (don't await - it runs in background)
      runFullAutomatedImagePopulation().catch(err => {
        console.error('Background job error:', err);
      });
      
      res.json({
        success: true,
        message: 'Automated image population started. Check /api/admin/brand-builder/automation-status for progress.'
      });
    } catch (error) {
      console.error('Error starting automation:', error);
      res.status(500).json({ 
        success: false,
        message: 'Failed to start automation',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Get automation status
  app.get('/api/admin/brand-builder/automation-status', async (req: any, res) => {
    try {
      const status = getBackgroundJobStatus();
      res.json(status);
    } catch (error) {
      console.error('Error getting automation status:', error);
      res.status(500).json({ message: 'Failed to get automation status' });
    }
  });

  // Start Nyckel backfill job (syncs existing labels and images to Nyckel)
  app.post('/api/admin/brand-builder/start-backfill', async (req: any, res) => {
    try {
      const { password } = req.body;
      
      if (password !== 'pass') {
        return res.status(401).json({ message: 'Invalid admin password' });
      }

      const status = getBackfillJobStatus();
      if (status.isRunning) {
        return res.json({ 
          success: false, 
          message: 'Backfill already running',
          status 
        });
      }
      
      // Start the backfill job (don't await - it runs in background)
      runNyckelBackfillJob().catch(err => {
        console.error('Backfill job error:', err);
      });
      
      res.json({
        success: true,
        message: 'Nyckel backfill started. Check /api/admin/brand-builder/backfill-status for progress.'
      });
    } catch (error) {
      console.error('Error starting backfill:', error);
      res.status(500).json({ 
        success: false,
        message: 'Failed to start backfill',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Get backfill status
  app.get('/api/admin/brand-builder/backfill-status', async (req: any, res) => {
    try {
      const status = getBackfillJobStatus();
      res.json(status);
    } catch (error) {
      console.error('Error getting backfill status:', error);
      res.status(500).json({ message: 'Failed to get backfill status' });
    }
  });

  // ============================================
  // AUTHENTICATION CHECKPOINTS & FLOW
  // ============================================

  // Get checkpoints for a specific brand + product
  app.get('/api/auth-checkpoints', async (req: any, res) => {
    try {
      const { brand, product } = req.query;
      let query = db.select().from(authCheckpoints);
      
      if (brand && product) {
        // Find the brand category ID
        const [brandCat] = await db.select().from(brandCategories)
          .where(eq(brandCategories.name, brand as string));
        
        if (brandCat) {
          const checkpoints = await db.select().from(authCheckpoints)
            .where(and(
              eq(authCheckpoints.brandId, brandCat.id),
              eq(authCheckpoints.productName, product as string),
              eq(authCheckpoints.isActive, true)
            ))
            .orderBy(authCheckpoints.sortOrder);
          return res.json(checkpoints);
        }
        return res.json([]);
      }
      
      const allCheckpoints = await db.select().from(authCheckpoints)
        .where(eq(authCheckpoints.isActive, true))
        .orderBy(authCheckpoints.sortOrder);
      res.json(allCheckpoints);
    } catch (error) {
      console.error('Error fetching auth checkpoints:', error);
      res.status(500).json({ message: 'Failed to fetch checkpoints' });
    }
  });

  // Create a new authentication session
  app.post('/api/auth-sessions', async (req: any, res) => {
    try {
      const { identifiedBrand, identifiedProduct, mainPhotoUrl } = req.body;
      const userId = req.user?.id || null;
      
      // Look up checkpoints for this product
      const [brandCat] = await db.select().from(brandCategories)
        .where(eq(brandCategories.name, identifiedBrand));
      
      let totalCheckpoints = 0;
      if (brandCat) {
        const checkpoints = await db.select().from(authCheckpoints)
          .where(and(
            eq(authCheckpoints.brandId, brandCat.id),
            eq(authCheckpoints.productName, identifiedProduct),
            eq(authCheckpoints.isActive, true)
          ));
        totalCheckpoints = checkpoints.length;
      }
      
      const [session] = await db.insert(authSessions).values({
        userId,
        identifiedBrand,
        identifiedProduct,
        mainPhotoUrl,
        totalCheckpoints,
        status: 'in_progress',
      }).returning();
      
      res.json(session);
    } catch (error) {
      console.error('Error creating auth session:', error);
      res.status(500).json({ message: 'Failed to create authentication session' });
    }
  });

  // Submit main authentication result
  app.patch('/api/auth-sessions/:id/main-result', async (req: any, res) => {
    try {
      const sessionId = parseInt(req.params.id);
      const { mainScore, mainVerdict } = req.body;
      
      const [updated] = await db.update(authSessions)
        .set({ mainScore, mainVerdict })
        .where(eq(authSessions.id, sessionId))
        .returning();
      
      res.json(updated);
    } catch (error) {
      console.error('Error updating main result:', error);
      res.status(500).json({ message: 'Failed to update main result' });
    }
  });

  // Submit a checkpoint result
  app.post('/api/auth-sessions/:id/checkpoint-result', async (req: any, res) => {
    try {
      const sessionId = parseInt(req.params.id);
      const { checkpointId, photoUrl, score, verdict, nyckelResponse } = req.body;
      
      const [result] = await db.insert(authCheckpointResults).values({
        sessionId,
        checkpointId,
        photoUrl,
        score,
        verdict,
        nyckelResponse,
      }).returning();
      
      // Update checkpoint count
      await db.update(authSessions)
        .set({ 
          checkpointsCompleted: sql`COALESCE(${authSessions.checkpointsCompleted}, 0) + 1`
        })
        .where(eq(authSessions.id, sessionId));
      
      res.json(result);
    } catch (error) {
      console.error('Error submitting checkpoint result:', error);
      res.status(500).json({ message: 'Failed to submit checkpoint result' });
    }
  });

  // Complete authentication session with final verdict
  app.patch('/api/auth-sessions/:id/complete', async (req: any, res) => {
    try {
      const sessionId = parseInt(req.params.id);
      const { overallScore, overallVerdict } = req.body;
      
      const [updated] = await db.update(authSessions)
        .set({ 
          overallScore, 
          overallVerdict, 
          status: 'completed',
          completedAt: new Date()
        })
        .where(eq(authSessions.id, sessionId))
        .returning();
      
      res.json(updated);
    } catch (error) {
      console.error('Error completing auth session:', error);
      res.status(500).json({ message: 'Failed to complete authentication session' });
    }
  });

  // Get a session with its results
  app.get('/api/auth-sessions/:id', async (req: any, res) => {
    try {
      const sessionId = parseInt(req.params.id);
      const [session] = await db.select().from(authSessions)
        .where(eq(authSessions.id, sessionId));
      
      if (!session) {
        return res.status(404).json({ message: 'Session not found' });
      }
      
      const results = await db.select().from(authCheckpointResults)
        .where(eq(authCheckpointResults.sessionId, sessionId));
      
      res.json({ ...session, checkpointResults: results });
    } catch (error) {
      console.error('Error fetching auth session:', error);
      res.status(500).json({ message: 'Failed to fetch session' });
    }
  });

  // Admin: Create/manage auth checkpoints
  app.post('/api/admin/auth-checkpoints', async (req: any, res) => {
    try {
      const { brandName, productName, checkpointName, description, photoInstructions, sortOrder } = req.body;
      
      // Find or create brand category
      let [brandCat] = await db.select().from(brandCategories)
        .where(eq(brandCategories.name, brandName));
      
      if (!brandCat) {
        [brandCat] = await db.insert(brandCategories).values({
          name: brandName,
          description: `Luxury brand for authentication`,
          sampleCount: 0
        }).returning();
      }
      
      const [checkpoint] = await db.insert(authCheckpoints).values({
        brandId: brandCat.id,
        productName,
        checkpointName,
        description,
        photoInstructions,
        sortOrder: sortOrder || 0,
        isActive: true,
      }).returning();
      
      res.json(checkpoint);
    } catch (error) {
      console.error('Error creating checkpoint:', error);
      res.status(500).json({ message: 'Failed to create checkpoint' });
    }
  });

  // Admin: Seed example checkpoints for Louis Vuitton Neverfull MM
  app.post('/api/admin/auth-checkpoints/seed-example', async (req: any, res) => {
    try {
      // Find or create Louis Vuitton brand
      let [lvBrand] = await db.select().from(brandCategories)
        .where(eq(brandCategories.name, 'Louis Vuitton'));
      
      if (!lvBrand) {
        [lvBrand] = await db.insert(brandCategories).values({
          name: 'Louis Vuitton',
          description: 'Handbags - Luxury brand for authentication training',
          sampleCount: 0
        }).returning();
      }
      
      // Check if already seeded
      const existing = await db.select().from(authCheckpoints)
        .where(and(
          eq(authCheckpoints.brandId, lvBrand.id),
          eq(authCheckpoints.productName, 'Neverfull MM')
        ));
      
      if (existing.length > 0) {
        return res.json({ message: 'Already seeded', checkpoints: existing });
      }
      
      const checkpointsToSeed = [
        {
          brandId: lvBrand.id,
          productName: 'Neverfull MM',
          checkpointName: 'Zipper',
          description: 'The zipper pull on authentic Louis Vuitton Neverfull features the LV logo engraving with clean, sharp lettering. The pull tab should be smooth with no rough edges.',
          photoInstructions: 'Take a close-up photo of the zipper pull on the interior pochette. Make sure the LV engraving is clearly visible. Hold the camera about 2 inches away.',
          sortOrder: 1,
          isActive: true,
        },
        {
          brandId: lvBrand.id,
          productName: 'Neverfull MM',
          checkpointName: 'Canvas Pattern',
          description: 'Authentic Monogram canvas has a precise, symmetrical pattern. The LV logos should be evenly spaced and the color should be a rich chocolate brown on a light tan/caramel background.',
          photoInstructions: 'Photograph the front center of the bag showing at least 4-6 complete LV monogram logos. Ensure even lighting with no glare.',
          sortOrder: 2,
          isActive: true,
        },
        {
          brandId: lvBrand.id,
          productName: 'Neverfull MM',
          checkpointName: 'Date Code',
          description: 'Authentic Louis Vuitton bags made before 2021 have a date code stamped on a leather tab inside the bag. Post-2021 models use an RFID microchip instead. The date code format indicates the factory location and production date.',
          photoInstructions: 'Look inside the bag near the side seam for a small leather tab with stamped characters. Take a clear, close-up photo of the entire date code. Use your phone flashlight if needed.',
          sortOrder: 3,
          isActive: true,
        },
        {
          brandId: lvBrand.id,
          productName: 'Neverfull MM',
          checkpointName: 'Stitching',
          description: 'Authentic Louis Vuitton uses a saddle stitch technique with waxed linen thread. Stitches should be perfectly even, angled at a consistent diagonal, and the thread should be a mustard/golden yellow color.',
          photoInstructions: 'Focus on the stitching along the leather trim at the top of the bag. Capture at least 2 inches of stitching in your photo. Make sure individual stitches are clearly visible.',
          sortOrder: 4,
          isActive: true,
        },
        {
          brandId: lvBrand.id,
          productName: 'Neverfull MM',
          checkpointName: 'Hardware',
          description: 'Authentic Louis Vuitton hardware is made of solid brass with a gold-tone finish. The D-rings, clasps, and rivets should feel substantial, not lightweight. Hardware should have "Louis Vuitton" or "LV" engraving.',
          photoInstructions: 'Take a close-up photo of one of the brass D-rings where the strap attaches to the bag. Make sure the engraving and finish are clearly visible.',
          sortOrder: 5,
          isActive: true,
        }
      ];
      
      const created = [];
      for (const cp of checkpointsToSeed) {
        const [result] = await db.insert(authCheckpoints).values(cp).returning();
        created.push(result);
      }
      
      res.json({ message: `Seeded ${created.length} checkpoints for LV Neverfull MM`, checkpoints: created });
    } catch (error) {
      console.error('Error seeding checkpoints:', error);
      res.status(500).json({ message: 'Failed to seed checkpoints' });
    }
  });

  app.get('/api/nyckel/sync-status', async (req: any, res) => {
    try {
      const status = await getSyncStatus();
      res.json(status);
    } catch (error) {
      console.error('Error getting sync status:', error);
      res.status(500).json({ message: 'Failed to get sync status' });
    }
  });

  app.get('/api/nyckel/sync-progress', async (req: any, res) => {
    try {
      const progress = getSyncProgress();
      res.json({ running: isSyncRunning(), progress });
    } catch (error) {
      res.status(500).json({ message: 'Failed to get sync progress' });
    }
  });

  app.post('/api/nyckel/sync-brand/:id', async (req: any, res) => {
    try {
      const brandId = parseInt(req.params.id);
      const result = await syncBrandToNyckel(brandId);
      res.json(result);
    } catch (error) {
      console.error('Error syncing brand:', error);
      res.status(500).json({ message: 'Failed to sync brand', error: (error as Error).message });
    }
  });

  app.post('/api/nyckel/sync-all', async (req: any, res) => {
    try {
      if (isSyncRunning()) {
        return res.status(409).json({ message: 'Sync already in progress' });
      }
      
      res.json({ message: 'Bulk sync started', running: true });
      
      syncAllBrandsToNyckel().then(result => {
        console.log('Bulk sync complete:', result);
      }).catch(err => {
        console.error('Bulk sync failed:', err);
      });
    } catch (error) {
      console.error('Error starting bulk sync:', error);
      res.status(500).json({ message: 'Failed to start bulk sync' });
    }
  });

  app.post('/api/nyckel/upload-training-image', async (req: any, res) => {
    try {
      const { brandId, imageUrl, isAuthentic, externalId } = req.body;
      if (!brandId || !imageUrl || isAuthentic === undefined) {
        return res.status(400).json({ message: 'brandId, imageUrl, and isAuthentic are required' });
      }
      const result = await uploadTrainingImageToBrand(brandId, imageUrl, isAuthentic, externalId);
      res.json(result);
    } catch (error) {
      console.error('Error uploading training image:', error);
      res.status(500).json({ message: 'Failed to upload training image' });
    }
  });

  app.post('/api/authenticate-image', async (req: any, res) => {
    try {
      const { brandName, imageData } = req.body;
      if (!brandName || !imageData) {
        return res.status(400).json({ message: 'brandName and imageData are required' });
      }

      const match = await findMatchingBrand(brandName);

      if (!match) {
        return res.json({
          score: 50,
          verdict: 'uncertain',
          classification: 'Unknown',
          confidence: 0,
          isAuthentic: false,
          error: `Brand "${brandName}" not found in our luxury brand database. Human authentication recommended.`,
          fallback: true,
          suggestHuman: true,
        });
      }

      console.log(`Brand match: "${brandName}" → "${match.brandName}" (${match.matchMethod}, confidence: ${(match.confidence * 100).toFixed(1)}%)`);

      if (!match.nyckelFunctionId) {
        return res.json({
          score: 50,
          verdict: 'uncertain',
          classification: 'Unsynced',
          confidence: 0,
          isAuthentic: false,
          matchedBrand: match.brandName,
          matchConfidence: match.confidence,
          matchMethod: match.matchMethod,
          error: `Brand "${match.brandName}" recognized but AI classifier not yet trained. Human authentication recommended.`,
          fallback: true,
          suggestHuman: true,
        });
      }

      let result;
      if (imageData.startsWith('data:')) {
        const base64Match = imageData.match(/^data:([^;]+);base64,(.+)$/);
        if (!base64Match) {
          return res.status(400).json({ message: 'Invalid base64 image data' });
        }
        const mimeType = base64Match[1];
        const base64 = base64Match[2];
        const buffer = Buffer.from(base64, 'base64');
        result = await nyckelClient.classifyImage(buffer, match.nyckelFunctionId, mimeType);
      } else {
        result = await nyckelClient.classifyImageUrl(imageData, match.nyckelFunctionId);
      }

      const confidence = result.confidence * 100;
      const isReal = result.labelName.toLowerCase() === 'real';
      const score = isReal ? confidence : (100 - confidence);
      const verdict = score >= 90 ? 'authentic'
        : score >= 75 ? 'likely_authentic'
        : score >= 50 ? 'uncertain'
        : score >= 30 ? 'likely_fake'
        : 'fake';

      // Save session for admin training review (non-blocking)
      try {
        const userId = req.user?.id || null;
        await db.insert(authSessions).values({
          userId,
          identifiedBrand: match.brandName,
          identifiedProduct: req.body.productName || null,
          mainPhotoUrl: imageData,
          mainScore: score.toFixed(2),
          mainVerdict: verdict,
          overallVerdict: verdict,
          status: 'completed',
          completedAt: new Date(),
        });
      } catch (saveErr) {
        console.error('Non-fatal: failed to save auth session for training:', saveErr);
      }

      res.json({
        brand: match.brandName,
        inputBrand: brandName,
        matchMethod: match.matchMethod,
        matchConfidence: match.confidence,
        classification: result.labelName,
        confidence,
        isAuthentic: isReal,
        score,
        verdict,
        nyckelResponse: result,
        fallback: false,
      });
    } catch (error) {
      console.error('Error in authenticate-image:', error);
      res.json({
        score: 50,
        verdict: 'uncertain',
        classification: 'Error',
        confidence: 0,
        isAuthentic: false,
        error: (error as Error).message,
        fallback: true,
      });
    }
  });

  app.get('/api/brand-auth-availability', async (req: any, res) => {
    try {
      const { brandName } = req.query;
      if (!brandName) {
        return res.json({ available: false, reason: 'No brand specified' });
      }

      const match = await findMatchingBrand(String(brandName));

      if (!match) {
        return res.json({ available: false, reason: 'Brand not in our database', suggestHuman: true });
      }

      if (!match.nyckelFunctionId) {
        return res.json({
          available: false,
          reason: 'AI classifier not yet trained for this brand',
          matchedBrand: match.brandName,
          matchMethod: match.matchMethod,
          matchConfidence: match.confidence,
          suggestHuman: true,
        });
      }

      return res.json({
        available: true,
        brandId: match.brandId,
        brandName: match.brandName,
        inputBrand: brandName,
        matchMethod: match.matchMethod,
        matchConfidence: match.confidence,
      });
    } catch (error) {
      console.error('Error checking brand auth availability:', error);
      res.status(500).json({ available: false, reason: 'Server error' });
    }
  });

  app.post('/api/human-auth-checkout', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { brandName, productName, imageUrl } = req.body;

      if (!brandName || !productName) {
        return res.status(400).json({ message: 'brandName and productName are required' });
      }

      const origin = `${req.protocol}://${req.get('host')}`;

      const session = await stripe.checkout.sessions.create({
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `Human Authentication: ${brandName} ${productName}`,
                description: 'Professional expert authentication of your luxury item by a certified authenticator.',
                images: imageUrl && imageUrl.startsWith('http') ? [imageUrl] : undefined,
              },
              unit_amount: 5000,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${origin}/auth-success?session_id={CHECKOUT_SESSION_ID}&type=human_auth`,
        cancel_url: `${origin}/?auth_cancelled=true`,
        metadata: {
          type: 'human_authentication',
          userId: userId.toString(),
          brandName,
          productName,
          imageUrl: imageUrl || '',
        },
      });

      res.json({ sessionId: session.id, url: session.url });
    } catch (error) {
      console.error('Error creating human auth checkout:', error);
      res.status(500).json({ message: 'Failed to create checkout session' });
    }
  });

  // Direct human auth submission — bypasses payment for soft launch
  app.post('/api/human-auth-submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { brandName, productName, imageUrl } = req.body;
      if (!brandName || !productName) {
        return res.status(400).json({ message: 'brandName and productName are required' });
      }
      await db.insert(humanAuthRequests).values({
        userId,
        brandName,
        productName,
        imageUrl: imageUrl && imageUrl.startsWith('http') ? imageUrl : null,
        status: 'pending',
      });
      res.json({ success: true, message: 'Authentication request submitted. Our team will review it within 24-48 hours.' });
    } catch (error) {
      console.error('Error submitting human auth request:', error);
      res.status(500).json({ message: 'Failed to submit authentication request' });
    }
  });

  app.post('/api/nyckel/classify/:brandId', async (req: any, res) => {
    try {
      const brandId = parseInt(req.params.brandId);
      const [brand] = await db.select().from(brandCategories).where(eq(brandCategories.id, brandId));
      
      if (!brand || !brand.nyckelFunctionId) {
        return res.status(400).json({ message: 'Brand not synced to Nyckel. Sync first.' });
      }

      const { imageUrl } = req.body;
      if (!imageUrl) {
        return res.status(400).json({ message: 'imageUrl is required' });
      }

      const result = await nyckelClient.classifyImageUrl(imageUrl, brand.nyckelFunctionId);
      
      const confidence = result.confidence * 100;
      const isReal = result.labelName.toLowerCase() === 'real';
      
      res.json({
        brand: brand.name,
        classification: result.labelName,
        confidence,
        isAuthentic: isReal,
        score: isReal ? confidence : (100 - confidence),
        rawResult: result,
      });
    } catch (error) {
      console.error('Error classifying with Nyckel:', error);
      res.status(500).json({ message: 'Classification failed', error: (error as Error).message });
    }
  });

  // GET /api/user/subscription — returns current subscription tier
  app.get('/api/user/subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.id || req.user?.claims?.sub;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const [user] = await db.select({
        subscriptionTier: users.subscriptionTier,
        subscriptionExpiresAt: users.subscriptionExpiresAt,
      }).from(users).where(eq(users.id, userId));

      const tier = user?.subscriptionTier || 'none';
      const expiresAt = user?.subscriptionExpiresAt;
      const now = new Date();
      const isActive = !expiresAt || expiresAt > now;
      const activeTier = isActive ? tier : 'none';

      res.json({
        tier: activeTier,
        hasBasic: activeTier === 'basic' || activeTier === 'auth',
        hasAuth: activeTier === 'auth',
        expiresAt,
      });
    } catch (error) {
      console.error('Subscription check error:', error);
      res.status(500).json({ message: 'Failed to check subscription' });
    }
  });

  // POST /api/webhooks/revenuecat — receives RevenueCat subscription events
  app.post('/api/webhooks/revenuecat', express.json(), async (req, res) => {
    try {
      const event = req.body?.event;
      if (!event) return res.status(400).json({ message: 'No event' });

      const eventType: string = event.type || '';
      const appUserId: string = event.app_user_id || '';
      const productId: string = event.product_id || '';
      const expirationAt: string | null = event.expiration_at_ms
        ? new Date(parseInt(event.expiration_at_ms)).toISOString()
        : null;

      const activeEvents = ['INITIAL_PURCHASE', 'RENEWAL', 'UNCANCELLATION', 'PRODUCT_CHANGE', 'SUBSCRIBER_ALIAS'];
      const inactiveEvents = ['CANCELLATION', 'EXPIRATION', 'BILLING_ISSUE', 'SUBSCRIBER_DELETED'];

      if (!appUserId) return res.status(400).json({ message: 'No app_user_id' });

      let tier = 'none';
      if (activeEvents.includes(eventType)) {
        if (productId.includes('auth')) tier = 'auth';
        else if (productId.includes('basic')) tier = 'basic';
        else tier = 'basic';
      } else if (inactiveEvents.includes(eventType)) {
        tier = 'none';
      } else {
        return res.status(200).json({ message: 'Event ignored' });
      }

      await db.update(users)
        .set({
          subscriptionTier: tier,
          subscriptionExpiresAt: expirationAt ? new Date(expirationAt) : null,
          updatedAt: new Date(),
        })
        .where(eq(users.id, appUserId));

      console.log(`[RevenueCat] User ${appUserId} → tier: ${tier} (${eventType})`);
      res.status(200).json({ message: 'OK' });
    } catch (error) {
      console.error('RevenueCat webhook error:', error);
      res.status(500).json({ message: 'Webhook processing failed' });
    }
  });

  // POST /api/auth/forgot-password
  app.post('/api/auth/forgot-password', async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ message: 'Email is required' });

      const { randomBytes } = await import('crypto');
      const token = randomBytes(32).toString('hex');
      const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      const found = await storage.setPasswordResetToken(email, token, expires);

      // Always respond the same to avoid email enumeration
      if (found) {
        try {
          const { getUncachableResendClient } = await import('./resend-client');
          const { client, fromEmail } = await getUncachableResendClient();
          const resetUrl = `${process.env.APP_URL || 'https://mettiart.live'}/reset-password?token=${token}`;
          await client.emails.send({
            from: fromEmail,
            to: email,
            subject: 'Reset your Metti Art password',
            html: `
              <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
                <h2 style="color:#c0392b">Reset your password</h2>
                <p>We received a request to reset your Metti Art password. Click the button below to choose a new one.</p>
                <a href="${resetUrl}" style="display:inline-block;background:#c0392b;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;margin:16px 0">Reset Password</a>
                <p style="color:#888;font-size:13px">This link expires in 1 hour. If you didn't request a reset, you can ignore this email.</p>
              </div>
            `,
          });
        } catch (emailErr) {
          console.error('Password reset email error:', emailErr);
        }
      }

      res.json({ message: 'If an account with that email exists, a reset link has been sent.' });
    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({ message: 'Failed to process request' });
    }
  });

  // POST /api/auth/reset-password
  app.post('/api/auth/reset-password', async (req, res) => {
    try {
      const { token, password } = req.body;
      if (!token || !password) return res.status(400).json({ message: 'Token and password are required' });

      const { scrypt, randomBytes } = await import('crypto');
      const { promisify } = await import('util');
      const scryptAsync = promisify(scrypt);
      const salt = randomBytes(16).toString('hex');
      const buf = (await scryptAsync(password, salt, 64)) as Buffer;
      const hashedPassword = `${buf.toString('hex')}.${salt}`;

      const success = await storage.resetPasswordByToken(token, hashedPassword);
      if (!success) return res.status(400).json({ message: 'Invalid or expired reset link.' });

      res.json({ message: 'Password reset successfully. You can now log in.' });
    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({ message: 'Failed to reset password' });
    }
  });

  // PATCH /api/user/profile — update profile info and/or photo
  app.patch('/api/user/profile', isAuthenticated, upload.single('photo'), async (req: any, res) => {
    try {
      const userId = req.user?.id || req.user?.claims?.sub;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const updates: { profileImageUrl?: string; firstName?: string; lastName?: string; email?: string } = {};

      if (req.body.firstName !== undefined) updates.firstName = req.body.firstName || null;
      if (req.body.lastName !== undefined) updates.lastName = req.body.lastName || null;
      if (req.body.email !== undefined) updates.email = req.body.email || null;

      // Handle file upload: convert buffer to base64 data URI
      if (req.file) {
        const base64 = req.file.buffer.toString('base64');
        updates.profileImageUrl = `data:${req.file.mimetype};base64,${base64}`;
      } else if (req.body.profileImageUrl !== undefined) {
        updates.profileImageUrl = req.body.profileImageUrl || null;
      }

      const user = await storage.updateUser(userId, updates);
      res.json(user);
    } catch (error) {
      console.error('Error updating profile:', error);
      res.status(500).json({ message: 'Failed to update profile' });
    }
  });

  // DELETE /api/user — permanently deletes the authenticated user's account and all data
  app.delete('/api/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.id || req.user?.claims?.sub;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });
      await storage.deleteUser(userId);
      req.logout?.(() => {});
      req.session?.destroy?.(() => {});
      res.json({ message: 'Account deleted successfully' });
    } catch (error) {
      console.error('Error deleting user account:', error);
      res.status(500).json({ message: 'Failed to delete account' });
    }
  });

  // ── Business Plan Builder ──────────────────────────────────────────────────
  app.post('/api/business-plan/generate-full', async (req, res) => {
    try {
      const { companyName, industry, docType, keyIdeas, fundingTarget } = req.body;
      const docLabel = docType === 'prospectus' ? 'public company prospectus' : 'business plan';

      const prompt = `You are a senior investment banker and strategy consultant. Generate a complete, professional ${docLabel} for a company called "${companyName}" in the ${industry} industry.

Key ideas and context from the founder:
${keyIdeas}
${fundingTarget ? `Funding target: ${fundingTarget}` : ''}

Write all 12 sections as clear, professional, investor-grade prose. Be specific and data-driven where figures are provided. Where figures are not provided, write credibly and forward-looking without fabricating specific numbers — use phrases like "the company expects" or "management projects" to signal forward-looking statements.

Return ONLY a valid JSON object with exactly these 12 keys. No markdown, no code fences, no extra text:
{
  "executive_summary": "150-250 words of prose",
  "business_overview": "150-250 words of prose",
  "market_analysis": "150-250 words of prose",
  "target_market": "150-250 words of prose",
  "competitive_analysis": "150-250 words of prose",
  "products_services": "150-250 words of prose",
  "marketing_strategy": "150-250 words of prose",
  "operations": "150-250 words of prose",
  "management_team": "150-250 words of prose",
  "financial_projections": "150-250 words of prose",
  "funding": "150-250 words of prose",
  "risk_analysis": "150-250 words of prose"
}`;

      const OpenAI = (await import('openai')).default;
      const client = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY!,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL!,
      });

      const completion = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 4000,
        response_format: { type: 'json_object' },
      });

      const raw = completion.choices[0].message.content || '{}';
      const plan = JSON.parse(raw);
      res.json({ plan });
    } catch (error: any) {
      console.error('Business plan generate-full error:', error);
      res.status(500).json({ message: 'Failed to generate plan', error: error.message });
    }
  });

  app.post('/api/business-plan/generate-section-single', async (req, res) => {
    try {
      const { sectionId, sectionTitle, sectionFocus, config } = req.body;
      const { companyName, industry, docType, keyIdeas, fundingTarget } = config || {};
      const docLabel = docType === 'prospectus' ? 'public company prospectus' : 'business plan';

      const prompt = `You are a senior investment banker and strategy consultant writing the "${sectionTitle}" section of a professional ${docLabel} for "${companyName}" (${industry} industry).

Key ideas from the founder:
${keyIdeas}
${fundingTarget ? `Funding target: ${fundingTarget}` : ''}

Section focus: ${sectionFocus}

Write 150–250 words of clear, professional, investor-grade prose. No bullet points, no headers, no section title — just paragraphs. Be specific where figures are provided. For missing data, write credibly using language like "the company expects" or "management projects".`;

      const OpenAI = (await import('openai')).default;
      const client = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY!,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL!,
      });

      const completion = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 500,
      });

      res.json({ sectionId, content: completion.choices[0].message.content });
    } catch (error: any) {
      console.error('Business plan section error:', error);
      res.status(500).json({ message: 'Failed to generate section', error: error.message });
    }
  });

  app.post('/api/business-plan/followup-questions', async (req, res) => {
    try {
      const { companyName, industry, docType, keyIdeas, plan } = req.body;
      const docLabel = docType === 'prospectus' ? 'public company prospectus' : 'business plan';

      const planSummary = Object.entries(plan || {})
        .map(([k, v]) => `${k}: ${String(v).slice(0, 200)}`)
        .join('\n\n');

      const prompt = `You have generated a ${docLabel} for "${companyName}" (${industry}). Review the plan and identify exactly 4 targeted questions that, if answered, would most meaningfully improve the document. Focus on sections that are vague, lack specific data, or contain forward-looking statements that could be made more credible with founder input.

Plan summary:
${planSummary}

Return ONLY a valid JSON array with exactly 4 items. No markdown, no code fences:
[
  {
    "id": "q1",
    "sectionId": "exact_section_key",
    "sectionTitle": "Human-readable section title",
    "question": "The specific question to ask the founder",
    "why": "One sentence: why this answer would strengthen the plan"
  }
]`;

      const OpenAI = (await import('openai')).default;
      const client = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY!,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL!,
      });

      const completion = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 800,
        response_format: { type: 'json_object' },
      });

      const raw = completion.choices[0].message.content || '{"questions":[]}';
      const parsed = JSON.parse(raw);
      const questions = Array.isArray(parsed) ? parsed : parsed.questions || [];
      res.json({ questions });
    } catch (error: any) {
      console.error('Business plan followup error:', error);
      res.status(500).json({ message: 'Failed to generate questions', error: error.message });
    }
  });

  app.post('/api/business-plan/revise-section', async (req, res) => {
    try {
      const { sectionTitle, currentContent, revisionNotes, config } = req.body;
      const { companyName, industry, docType } = config || {};

      const prompt = `You are revising a section of a professional ${docType === 'prospectus' ? 'public company prospectus' : 'business plan'} for "${companyName}" (${industry} industry).

Section: "${sectionTitle}"

Current content:
${currentContent}

Revision instructions from the author:
${revisionNotes}

Apply the requested revision carefully. Only change the aspects mentioned in the revision instructions — preserve the rest of the content as-is. Keep the same professional tone and approximate length. Do not include the section title in your output.`;

      const OpenAI = (await import('openai')).default;
      const client = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY!,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL!,
      });

      const completion = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 600,
      });

      res.json({ content: completion.choices[0].message.content });
    } catch (error: any) {
      console.error('Business plan revise error:', error);
      res.status(500).json({ message: 'Failed to revise section', error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
