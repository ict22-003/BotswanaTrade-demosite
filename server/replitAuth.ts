import type { Express, RequestHandler } from "express";
import session from "express-session";
import memorystore from "memorystore";
import { storage } from "./storage";
import { authenticator } from "otplib";
import QRCode from "qrcode";

// Simple local session-based auth (no external provider)
// - GET /api/login: creates a demo user session in development and redirects to /
// - POST /api/login: accepts { email, firstName, lastName } to create/login a user
// - GET /api/logout: destroys session and redirects to /

export function getSession() {
  const sessionTtlMs = 7 * 24 * 60 * 60 * 1000;
  const MemoryStore = memorystore(session);
  return session({
    secret: process.env.SESSION_SECRET || "dev-session-secret",
    store: new MemoryStore({ checkPeriod: sessionTtlMs }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: sessionTtlMs,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  // Bridge req.session.user -> req.user for compatibility with existing code
  app.use((req: any, _res, next) => {
    if (req.session && req.session.user) {
      req.user = req.session.user;
    }
    next();
  });

  // Development auto-login route to keep existing flows working
  app.get("/api/login", async (req: any, res) => {
    try {
      const demoId = "demo-user";
      await storage.upsertUser({
        id: demoId,
        email: "demo@example.com",
        firstName: "Demo",
        lastName: "User",
        profileImageUrl: undefined,
      });
      req.session.user = { claims: { sub: demoId } };
      res.redirect("/");
    } catch (_e) {
      res.status(500).json({ message: "Failed to create demo session" });
    }
  });

  // Optional: credential-based login (POST)
  app.post("/api/login", async (req: any, res) => {
    try {
      const { email, firstName, lastName } = req.body || {};
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }
      const userId = email.toLowerCase();
      await storage.upsertUser({
        id: userId,
        email,
        firstName,
        lastName,
      });
      req.session.user = {
        claims: { sub: userId },
      };
      res.json({ success: true });
    } catch (_e) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.get("/api/logout", (req: any, res) => {
    if (req.session) {
      req.session.destroy(() => res.redirect("/"));
    } else {
      res.redirect("/");
    }
  });

  // 2FA: Enroll - returns otpauth URL + QR as data URL
  app.post("/api/2fa/enroll", async (req: any, res) => {
    try {
      if (!req.session?.user?.claims?.sub) return res.status(401).json({ message: "Unauthorized" });
      const userId = req.session.user.claims.sub;
      const secret = authenticator.generateSecret();
      // Store secret temporarily until verified (idempotent upsert)
      await storage.upsertUser({ id: userId, totpSecret: secret });
      const otpauth = authenticator.keyuri(req.session.user.claims.sub, "BSE Trading Platform", secret);
      const qr = await QRCode.toDataURL(otpauth);
      res.json({ otpauth, qr });
    } catch (e) {
      res.status(500).json({ message: "Failed to enroll 2FA" });
    }
  });

  // 2FA: Verify initial code -> enable 2FA
  app.post("/api/2fa/verify", async (req: any, res) => {
    try {
      if (!req.session?.user?.claims?.sub) return res.status(401).json({ message: "Unauthorized" });
      const userId = req.session.user.claims.sub;
      const user = await storage.getUser(userId);
      const code = String(req.body?.code || "");
      if (!user?.totpSecret) return res.status(400).json({ message: "Not enrolled" });
      const ok = authenticator.check(code, user.totpSecret);
      if (!ok) return res.status(400).json({ message: "Invalid code" });
      await storage.upsertUser({ id: userId, twoFactorEnabled: true, twoFactorVerifiedAt: new Date() as any });
      req.session.twoFactorVerified = true;
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ message: "Failed to verify 2FA" });
    }
  });

  // 2FA: Challenge during login
  app.post("/api/2fa/challenge", async (req: any, res) => {
    try {
      const pending = req.session?.pending2FA;
      if (!pending) return res.status(400).json({ message: "No pending challenge" });
      const user = await storage.getUser(pending);
      const code = String(req.body?.code || "");
      if (!user?.twoFactorEnabled || !user?.totpSecret) return res.status(400).json({ message: "2FA not enabled" });
      const ok = authenticator.check(code, user.totpSecret);
      if (!ok) return res.status(400).json({ message: "Invalid code" });
      // Promote to full session
      req.session.user = { claims: { sub: pending } };
      req.session.pending2FA = undefined;
      req.session.twoFactorVerified = true;
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ message: "2FA challenge failed" });
    }
  });

  // 2FA: Disable 2FA
  app.post("/api/2fa/disable", async (req: any, res) => {
    try {
      if (!req.session?.user?.claims?.sub) return res.status(401).json({ message: "Unauthorized" });
      const userId = req.session.user.claims.sub;
      await storage.upsertUser({ 
        id: userId, 
        twoFactorEnabled: false, 
        totpSecret: null,
        twoFactorVerifiedAt: null 
      });
      req.session.twoFactorVerified = false;
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ message: "Failed to disable 2FA" });
    }
  });
}

export const isAuthenticated: RequestHandler = (req: any, res, next) => {
  if (req.session && req.session.user && req.session.user.claims?.sub) {
    // If user has 2FA enabled, ensure session is verified (non-breaking for users without 2FA)
    if (req.session.twoFactorVerified === false) {
      return res.status(401).json({ message: "Two-factor verification required" });
    }
    return next();
  }
  return res.status(401).json({ message: "Unauthorized" });
};
