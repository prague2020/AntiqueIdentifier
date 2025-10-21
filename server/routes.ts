import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { nyckelClient, extractLabel } from "./nyckelClient";
import { importService } from "./importService";
import multer from "multer";
import { z } from "zod";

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
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Image identification endpoint
  app.post('/api/search/identify', upload.single('image'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const userId = req.isAuthenticated() ? req.user.claims.sub : null;

      // Call Nyckel API to identify the image
      const nyckelResponse = await nyckelClient.searchImage(req.file.buffer, req.file.mimetype);
      
      console.log("Nyckel response:", JSON.stringify(nyckelResponse, null, 2));

      // Save search history
      await storage.createSearchHistory({
        userId,
        imageUrl: null,
        nyckelResponse: nyckelResponse as any,
        matchedAntiqueId: null,
      });

      // Check if Nyckel returned results
      if (!nyckelResponse.searchResults || nyckelResponse.searchResults.length === 0) {
        return res.status(404).json({ 
          message: "No matching antique found",
          nyckelResponse 
        });
      }

      // Get the top result
      const topResult = nyckelResponse.searchResults[0];
      const label = extractLabel(topResult);
      
      // Try to find the antique by category or description
      const antiquesByCategory = await storage.getAntiqueByCategory(label);
      let matchedAntique = antiquesByCategory[0];

      if (!matchedAntique) {
        // Try searching by description
        const antiquesByDesc = await storage.searchAntiquesByDescription(label);
        matchedAntique = antiquesByDesc[0];
      }

      if (!matchedAntique) {
        // Fetch the matched image from Nyckel
        let matchedImageUrl = null;
        try {
          const sampleData = await nyckelClient.getSample(topResult.sampleId);
          matchedImageUrl = sampleData.data; // This will be a URL or data URI
          console.log('Matched image URL:', matchedImageUrl);
        } catch (error) {
          console.error('Failed to fetch Nyckel sample image:', error);
        }

        // Return Nyckel results even if we don't have a match in our database
        const responseData = {
          message: "Nyckel identified the item but it's not in our database yet",
          nyckelResults: nyckelResponse.searchResults,
          topMatch: {
            label,
            distance: topResult.distance,
            sampleId: topResult.sampleId,
            matchedImageUrl,
          }
        };
        
        console.log('Sending response to frontend:', JSON.stringify(responseData, null, 2));
        return res.json(responseData);
      }

      // Get full antique details with pricing and auction history
      const antiqueDetails = await storage.getAntique(matchedAntique.id);

      // Update search history with matched antique
      await storage.createSearchHistory({
        userId,
        imageUrl: null,
        nyckelResponse: nyckelResponse as any,
        matchedAntiqueId: matchedAntique.id,
      });

      res.json({
        ...antiqueDetails,
        nyckelResults: nyckelResponse.searchResults,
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
      const userId = req.user.claims.sub;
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

  const httpServer = createServer(app);
  return httpServer;
}
