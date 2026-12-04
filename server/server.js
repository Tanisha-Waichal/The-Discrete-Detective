// server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, dbStatus } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import progressRoutes from "./routes/progress.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas (or fallback to Safe Dev Mode)
connectDB();

// Middleware — Allow all local development origins (Vite on port 5173, 5174, etc.)
app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like mobile apps, curl, or same-origin)
      if (!origin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);

// Health Check Endpoint (Truthful DB connection status reporting)
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    status: "ok",
    server: "The Discrete Detective — Investigation Bureau API",
    version: "2.0.0",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      connected: dbStatus.connected,
      mode: dbStatus.mode,
      uri: dbStatus.connected ? dbStatus.uri.replace(/\/\/.*@/, "//***:***@") : "N/A",
      error: dbStatus.error,
      connectedAt: dbStatus.connectedAt
    }
  });
});

// Root welcome endpoint
app.get("/", (req, res) => {
  res.json({
    message: "The Discrete Detective API Service Active",
    docs: "/api/health for system status"
  });
});

// Global Error Handler
app.use((err, req, res, _next) => {
  console.error("Server uncaught exception:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error occurred.",
    error: process.env.NODE_ENV === "production" ? undefined : err.message
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`[CID Terminal] The Discrete Detective Server running on port ${PORT}`);
  console.log(`[CID Terminal] Health check available at: http://localhost:${PORT}/api/health`);
});
