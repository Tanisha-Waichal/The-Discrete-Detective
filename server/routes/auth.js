// server/routes/auth.js
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { dbStatus, inMemoryStore } from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "super_secret_cid_bureau_token_key_2026_discrete_detective";

// Helper to sign JWT
const createToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
};

// Password complexity validator
const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNum = /[0-9]/.test(password);
  if (!hasUpper || !hasLower || !hasNum) {
    return "Password must contain at least one uppercase letter, one lowercase letter, and one number.";
  }
  return null;
};

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username, email, and password are required."
      });
    }

    if (username.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Username must be at least 3 characters long."
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    const pwdError = validatePassword(password);
    if (pwdError) {
      return res.status(400).json({
        success: false,
        message: pwdError
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanUsername = username.trim();
    const badgeNumber = `CID-${Math.floor(100 + Math.random() * 900)}`;

    if (dbStatus.connected) {
      // Live MongoDB Mode
      const existingUser = await User.findOne({ email: cleanEmail });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "An investigator with this email address already exists."
        });
      }

      const user = await User.create({
        username: cleanUsername,
        email: cleanEmail,
        password,
        badgeNumber,
        rank: "Junior Sleuth"
      });

      const token = createToken({
        id: user._id,
        email: user.email,
        username: user.username,
        badgeNumber: user.badgeNumber
      });

      return res.status(201).json({
        success: true,
        message: "Investigator account created successfully.",
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          badgeNumber: user.badgeNumber,
          rank: user.rank
        }
      });
    } else {
      // Safe Local Dev Mode (In-Memory with REAL bcrypt hashing)
      if (inMemoryStore.users.has(cleanEmail)) {
        return res.status(409).json({
          success: false,
          message: "An investigator with this email address already exists."
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const devId = `usr_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

      const devUser = {
        id: devId,
        username: cleanUsername,
        email: cleanEmail,
        password: hashedPassword,
        badgeNumber,
        rank: "Junior Sleuth",
        createdAt: new Date().toISOString()
      };

      inMemoryStore.users.set(cleanEmail, devUser);

      const token = createToken({
        id: devUser.id,
        email: devUser.email,
        username: devUser.username,
        badgeNumber: devUser.badgeNumber
      });

      return res.status(201).json({
        success: true,
        message: "Investigator account created successfully (Safe Dev Mode).",
        token,
        user: {
          id: devUser.id,
          username: devUser.username,
          email: devUser.email,
          badgeNumber: devUser.badgeNumber,
          rank: devUser.rank
        }
      });
    }
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error during registration.",
      error: err.message
    });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    if (dbStatus.connected) {
      // Live MongoDB Mode
      const user = await User.findOne({ email: cleanEmail });
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid investigator credentials. No file found for this email."
        });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials. Password verification failed."
        });
      }

      const token = createToken({
        id: user._id,
        email: user.email,
        username: user.username,
        badgeNumber: user.badgeNumber
      });

      return res.json({
        success: true,
        message: "Authentication successful. Access granted to CID Terminal.",
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          badgeNumber: user.badgeNumber,
          rank: user.rank
        }
      });
    } else {
      // Safe Local Dev Mode
      const devUser = inMemoryStore.users.get(cleanEmail);
      if (!devUser) {
        return res.status(401).json({
          success: false,
          message: "Invalid investigator credentials. No file found for this email."
        });
      }

      const isMatch = await bcrypt.compare(password, devUser.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials. Password verification failed."
        });
      }

      const token = createToken({
        id: devUser.id,
        email: devUser.email,
        username: devUser.username,
        badgeNumber: devUser.badgeNumber
      });

      return res.json({
        success: true,
        message: "Authentication successful (Safe Dev Mode).",
        token,
        user: {
          id: devUser.id,
          username: devUser.username,
          email: devUser.email,
          badgeNumber: devUser.badgeNumber,
          rank: devUser.rank
        }
      });
    }
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error during authentication.",
      error: err.message
    });
  }
});

// GET /api/auth/me
router.get("/me", authenticateToken, async (req, res) => {
  try {
    if (dbStatus.connected) {
      const user = await User.findById(req.user.id).select("-password");
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found." });
      }
      return res.json({ success: true, user });
    } else {
      const devUser = inMemoryStore.users.get(req.user.email);
      if (!devUser) {
        return res.status(404).json({ success: false, message: "User not found." });
      }
      const userWithoutPwd = { ...devUser };
      delete userWithoutPwd.password;
      return res.json({ success: true, user: userWithoutPwd });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
