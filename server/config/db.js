// server/config/db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const dbStatus = {
  connected: false,
  mode: "Connecting...",
  uri: process.env.MONGODB_URI || "mongodb://localhost:27017/discrete-detective",
  error: null,
  connectedAt: null
};

// In-Memory Dev Store for when MongoDB is unavailable
export const inMemoryStore = {
  users: new Map(),
  progress: new Map()
};

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/discrete-detective";
  dbStatus.uri = uri;
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    dbStatus.connected = true;
    dbStatus.mode = "MongoDB Atlas Cluster / Live";
    dbStatus.connectedAt = new Date().toISOString();
    dbStatus.error = null;
    console.log(`[CID Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    dbStatus.connected = false;
    dbStatus.mode = "Safe Local Dev Mode (In-Memory Stores Active)";
    dbStatus.error = err.message;
    console.warn(`[CID Database] MongoDB connection failed (${err.message}).`);
    console.warn(`[CID Database] Running in Safe Local Dev Mode with active bcrypt & JWT.`);
  }
};
