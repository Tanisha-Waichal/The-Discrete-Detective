// server/routes/progress.js
import express from "express";
import Progress from "../models/Progress.js";
import { dbStatus, inMemoryStore } from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// GET /api/progress - Fetch user-isolated progress from MongoDB Atlas
router.get("/", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    if (dbStatus.connected) {
      let progress = await Progress.findOne({ userId });
      if (!progress) {
        progress = await Progress.create({
          userId,
          stories: {},
          totalScore: 0,
          totalCompletedStories: 0,
          totalCompletedChallenges: 0,
          detectiveRank: "Junior Sleuth"
        });
      }
      return res.json({ success: true, progress });
    } else {
      let devProgress = inMemoryStore.progress.get(userId);
      if (!devProgress) {
        devProgress = {
          userId,
          stories: {},
          totalScore: 0,
          totalCompletedStories: 0,
          totalCompletedChallenges: 0,
          detectiveRank: "Junior Sleuth"
        };
        inMemoryStore.progress.set(userId, devProgress);
      }
      return res.json({ success: true, progress: devProgress });
    }
  } catch (err) {
    console.error("Progress fetch error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/progress/save - User-isolated progress synchronization to MongoDB Atlas
router.post("/save", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      stories,
      totalScore,
      totalCompletedStories,
      totalCompletedChallenges,
      detectiveRank
    } = req.body;

    if (dbStatus.connected) {
      const progress = await Progress.findOneAndUpdate(
        { userId },
        {
          $set: {
            userId,
            stories: stories || {},
            totalScore: typeof totalScore === "number" ? totalScore : 0,
            totalCompletedStories: typeof totalCompletedStories === "number" ? totalCompletedStories : 0,
            totalCompletedChallenges: typeof totalCompletedChallenges === "number" ? totalCompletedChallenges : 0,
            detectiveRank: detectiveRank || "Junior Sleuth",
            lastUpdated: new Date()
          }
        },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      return res.json({ success: true, message: "Progress synced to MongoDB Atlas.", progress });
    } else {
      const devProgress = {
        userId,
        stories: stories || {},
        totalScore: totalScore || 0,
        totalCompletedStories: totalCompletedStories || 0,
        totalCompletedChallenges: totalCompletedChallenges || 0,
        detectiveRank: detectiveRank || "Junior Sleuth",
        lastUpdated: new Date().toISOString()
      };
      inMemoryStore.progress.set(userId, devProgress);
      return res.json({
        success: true,
        message: "Progress synced to Safe Dev Store.",
        progress: devProgress
      });
    }
  } catch (err) {
    console.error("Progress save error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/progress/leaderboard - Top investigators
router.get("/leaderboard", async (req, res) => {
  try {
    if (dbStatus.connected) {
      const topList = await Progress.find()
        .sort({ totalScore: -1 })
        .limit(10)
        .populate("userId", "username badgeNumber");

      const formatted = topList.map((item, idx) => ({
        rank: idx + 1,
        username: item.userId?.username || "Anonymous Sleuth",
        badgeNumber: item.userId?.badgeNumber || "CID-000",
        score: item.totalScore,
        casesSolved: item.totalCompletedStories
      }));

      return res.json({ success: true, leaderboard: formatted });
    } else {
      const devList = Array.from(inMemoryStore.progress.values())
        .sort((a, b) => b.totalScore - a.totalScore)
        .slice(0, 10)
        .map((item, idx) => {
          const userObj = Array.from(inMemoryStore.users.values()).find(
            (u) => u.id === item.userId
          );
          return {
            rank: idx + 1,
            username: userObj?.username || "Inspector Vikram",
            badgeNumber: userObj?.badgeNumber || "CID-507",
            score: item.totalScore,
            casesSolved: item.totalCompletedStories
          };
        });

      return res.json({ success: true, leaderboard: devList });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
