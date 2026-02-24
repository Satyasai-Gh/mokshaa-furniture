import type { Express, Request, Response, NextFunction } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const JWT_SECRET = process.env.SESSION_SECRET || "supersecretjwtkey";

// Middleware to authenticate JWT
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
      }
      (req as any).user = user;
      next();
    });
  } else {
    res.status(401).json({ message: "Authorization header missing" });
  }
};

// Middleware for admin only
const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;
  if (user && user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: "Admin privileges required" });
  }
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed the database with an admin user and some products if empty
  async function seedDatabase() {
    try {
      // Clear all admins to ensure new credentials work as requested
      if (typeof (storage as any).clearAdminCredentials === 'function') {
        await (storage as any).clearAdminCredentials();
      }

      const adminEmail = "naniballa@gmail.com";
      const existingAdmin = await storage.getUserByEmail(adminEmail);
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash("nani3434", 10);
        await storage.createUser({
          name: "Admin User",
          email: adminEmail,
          password: hashedPassword,
          role: "admin"
        });
      }

      const products = await storage.getProducts();
      if (products.length === 0) {
        await storage.createProduct({
          name: "Modern Beige Sofa",
          category: "Sofa",
          size: "90 x 40 x 35 inches",
          price: 79900,
          description: "A comfortable and stylish modern beige sofa for your living room.",
          image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800"
        });
        await storage.createProduct({
          name: "Minimalist Oak Table",
          category: "Table",
          size: "60 x 36 x 30 inches",
          price: 45000,
          description: "Solid oak dining table with a minimalist design, seats 6.",
          image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800"
        });
        await storage.createProduct({
          name: "Ergonomic Lounge Chair",
          category: "Chair",
          size: "30 x 30 x 40 inches",
          price: 29900,
          description: "Ergonomic lounge chair designed for maximum comfort and style.",
          image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800"
        });
        await storage.createProduct({
          name: "King Size Platform Bed",
          category: "Bed",
          size: "80 x 80 x 14 inches",
          price: 89900,
          description: "Low-profile king size platform bed frame made of solid pine wood.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800"
        });
      }
    } catch (err) {
      console.error("Error seeding database:", err);
    }
  }

  // Auth Routes
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByEmail(input.email);

      if (!user || !(await bcrypt.compare(input.password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
      const { password, ...userWithoutPassword } = user;
      
      res.json({ token, user: userWithoutPassword });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Public Product Routes
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // Protected Admin Product Routes
  app.post(api.products.create.path, authenticateJWT, requireAdmin, async (req, res) => {
    try {
      const bodySchema = api.products.create.input.extend({
        price: z.coerce.number(),
      });
      const input = bodySchema.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.products.update.path, authenticateJWT, requireAdmin, async (req, res) => {
    try {
      const bodySchema = api.products.update.input.extend({
        price: z.coerce.number().optional(),
      });
      const input = bodySchema.parse(req.body);
      const product = await storage.updateProduct(Number(req.params.id), input);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.products.delete.path, authenticateJWT, requireAdmin, async (req, res) => {
    const success = await storage.deleteProduct(Number(req.params.id));
    if (!success) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(204).send();
  });

  // Contact Routes
  app.post(api.contacts.create.path, async (req, res) => {
    try {
      const input = api.contacts.create.input.parse(req.body);
      const contact = await storage.createContact(input);
      res.status(201).json(contact);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.contacts.list.path, authenticateJWT, requireAdmin, async (req, res) => {
    const contacts = await storage.getContacts();
    res.json(contacts);
  });

  // Call seed database but don't await it to block startup
  seedDatabase();

  return httpServer;
}
