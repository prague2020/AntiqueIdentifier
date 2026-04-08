// Referenced from blueprint:javascript_auth_all_persistance
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export function setupAuth(app: Express) {
  const isProduction = process.env.REPLIT_DEPLOYMENT === '1';
  
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
    cookie: {
      secure: isProduction,
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      // 'none' required for Capacitor/WKWebView cross-context requests in production
      sameSite: isProduction ? 'none' : 'lax',
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      const user = await storage.getUserByUsername(username);
      if (!user || !user.password || !(await comparePasswords(password, user.password))) {
        return done(null, false);
      } else {
        return done(null, user);
      }
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      if (!user) {
        // User not found - invalid/old session, clear it
        return done(null, false);
      }
      done(null, user);
    } catch (error) {
      // Handle any deserialization errors gracefully
      console.error("Session deserialization error:", error);
      done(null, false);
    }
  });

  app.post("/api/register", async (req, res, next) => {
    try {
      const { confirmPassword, ...userData } = req.body;

      if (!userData.username || !userData.password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      // Normalize empty strings to null to avoid unique constraint violations
      if (!userData.email || userData.email.trim() === '') {
        userData.email = null;
      }
      if (!userData.firstName || userData.firstName.trim() === '') {
        userData.firstName = null;
      }
      if (!userData.lastName || userData.lastName.trim() === '') {
        userData.lastName = null;
      }

      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already taken. Please choose a different username." });
      }

      // Check email uniqueness if provided
      if (userData.email) {
        const existingEmail = await storage.getUserByEmail(userData.email);
        if (existingEmail) {
          return res.status(400).json({ message: "An account with this email already exists." });
        }
      }

      const user = await storage.createUser({
        ...userData,
        password: await hashPassword(userData.password),
      });

      req.login(user, (err) => {
        if (err) {
          console.error("❌ Session error after registration:", err);
          // Account was created — still return success so user can log in manually
          return res.status(201).json(user);
        }
        res.status(201).json(user);
      });
    } catch (error: any) {
      console.error("❌ Registration error:", error);
      res.status(500).json({ message: "Failed to create account. Please try again." });
    }
  });

  app.post("/api/login", (req, res, next) => {
    console.log("🔐 Login attempt:", req.body.username);
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        console.error("❌ Login error:", err);
        return res.status(500).json({ message: "Server error during login" });
      }
      if (!user) {
        console.log("❌ Authentication failed for:", req.body.username);
        return res.status(401).send("Invalid username or password");
      }
      req.login(user, (loginErr) => {
        if (loginErr) {
          console.error("❌ Session error:", loginErr);
          return res.status(500).json({ message: "Failed to create session" });
        }
        console.log("✅ Login successful:", user.username);
        res.status(200).json(user);
      });
    })(req, res, next);
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });
}
