import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { nyckelClient } from "./nyckelClient";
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
  app.post('/api/search/identify', isAuthenticated, upload.single('image'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const userId = req.user.claims.sub;

      // Call Nyckel API to identify the image
      const nyckelResponse = await nyckelClient.searchImage(req.file.buffer);

      if (!nyckelResponse.searchResults || nyckelResponse.searchResults.length === 0) {
        // Save search history even if no match
        await storage.createSearchHistory({
          userId,
          imageUrl: null,
          nyckelResponse: nyckelResponse as any,
          matchedAntiqueId: null,
        });

        return res.status(404).json({ message: "No matching antique found" });
      }

      // Get the top result
      const topResult = nyckelResponse.searchResults[0];
      
      // Try to find the antique by category or description
      // The labelName from Nyckel should match our category or description
      const antiquesByCategory = await storage.getAntiqueByCategory(topResult.labelName);
      let matchedAntique = antiquesByCategory[0];

      if (!matchedAntique) {
        // Try searching by description
        const antiquesByDesc = await storage.searchAntiquesByDescription(topResult.labelName);
        matchedAntique = antiquesByDesc[0];
      }

      if (!matchedAntique) {
        // Save search history with no match
        await storage.createSearchHistory({
          userId,
          imageUrl: null,
          nyckelResponse: nyckelResponse as any,
          matchedAntiqueId: null,
        });

        return res.status(404).json({ message: "No matching antique found in database" });
      }

      // Get full antique details with pricing and auction history
      const antiqueDetails = await storage.getAntique(matchedAntique.id);

      // Save search history
      await storage.createSearchHistory({
        userId,
        imageUrl: null,
        nyckelResponse: nyckelResponse as any,
        matchedAntiqueId: matchedAntique.id,
      });

      res.json(antiqueDetails);
    } catch (error) {
      console.error("Error identifying image:", error);
      res.status(500).json({ message: "Failed to identify image" });
    }
  });

  // Get user's search history
  app.get('/api/search/history', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const history = await storage.getUserSearchHistory(userId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching search history:", error);
      res.status(500).json({ message: "Failed to fetch search history" });
    }
  });

  // Get antique by ID
  app.get('/api/antiques/:id', isAuthenticated, async (req, res) => {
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
  app.post('/api/antiques', isAuthenticated, async (req, res) => {
    try {
      const antiqueData = req.body;
      const antique = await storage.createAntique(antiqueData);
      res.status(201).json(antique);
    } catch (error) {
      console.error("Error creating antique:", error);
      res.status(500).json({ message: "Failed to create antique" });
    }
  });

  app.post('/api/antiques/:id/price', isAuthenticated, async (req, res) => {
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

  app.post('/api/antiques/:id/auction', isAuthenticated, async (req, res) => {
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

  const httpServer = createServer(app);
  return httpServer;
}
