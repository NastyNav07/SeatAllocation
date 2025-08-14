import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSeatingMetricSchema, insertChatMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all seating metrics
  app.get("/api/seating-metrics", async (req, res) => {
    try {
      const metrics = await storage.getSeatingMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch seating metrics" });
    }
  });

  // Update seating metric
  app.patch("/api/seating-metrics/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertSeatingMetricSchema.partial().parse(req.body);
      const updated = await storage.updateSeatingMetric(id, validatedData);
      
      if (!updated) {
        return res.status(404).json({ message: "Seating metric not found" });
      }
      
      res.json(updated);
    } catch (error) {
      res.status(400).json({ message: "Invalid seating metric data" });
    }
  });

  // Get chat messages
  app.get("/api/chat-messages", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  // Send chat message
  app.post("/api/chat-messages", async (req, res) => {
    try {
      const validatedData = insertChatMessageSchema.parse(req.body);
      const message = await storage.createChatMessage(validatedData);
      
      // Simulate Agent Q response for seating allocation queries
      if (validatedData.sender === 'user') {
        setTimeout(async () => {
          const responses = [
            "Currently, we have 23 unallocated seats across all floors.",
            "Floor 3 has an 82% utilization rate as of today.",
            "The seat reservation trend shows a 15% increase over the last 7 days.",
            "Engineering department has the highest number of unoccupied seats with 18 empty seats.",
            "There are currently 12 hot desks available for immediate booking.",
            "We have 3 seats that have been in maintenance for more than 2 weeks."
          ];
          
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];
          
          await storage.createChatMessage({
            message: randomResponse,
            sender: 'agent'
          });
        }, 1000);
      }
      
      res.json(message);
    } catch (error) {
      res.status(400).json({ message: "Invalid chat message data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
