// server/models/Progress.js
import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    stories: {
      type: Object,
      default: {}
    },
    totalScore: {
      type: Number,
      default: 0
    },
    totalCompletedStories: {
      type: Number,
      default: 0
    },
    totalCompletedChallenges: {
      type: Number,
      default: 0
    },
    detectiveRank: {
      type: String,
      default: "Junior Sleuth"
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

const Progress = mongoose.models.Progress || mongoose.model("Progress", progressSchema);
export default Progress;
