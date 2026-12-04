// src/config/difficultyConfig.js

export const DIFFICULTY_CONFIG = {
  easy: {
    id: "easy",
    label: "Junior Detective",
    badge: "EASY",
    timeLimitSeconds: 120, // 120 seconds
    hintsAllowed: 3,
    hintPenaltyXP: 0,
    completionBonusXP: 100,
    timeBonusMultiplier: 1.0,
    showDecoyEvidence: false,
    color: "#10b981", // Emerald green
    description: "Clearer clues, 120s timer, 3 hints allowed without penalty, no decoy evidence."
  },
  medium: {
    id: "medium",
    label: "Field Inspector",
    badge: "MEDIUM",
    timeLimitSeconds: 90, // 90 seconds
    hintsAllowed: 2,
    hintPenaltyXP: 15,
    completionBonusXP: 175,
    timeBonusMultiplier: 1.5,
    showDecoyEvidence: true,
    color: "#f59e0b", // Amber gold
    description: "Balanced challenge, 90s timer, moderate hints with 15 XP penalty, 1 decoy clue."
  },
  hard: {
    id: "hard",
    label: "Chief Superintendent",
    badge: "HARD",
    timeLimitSeconds: 60, // 60 seconds
    hintsAllowed: 1,
    hintPenaltyXP: 30,
    completionBonusXP: 250,
    timeBonusMultiplier: 2.0,
    showDecoyEvidence: true,
    color: "#ef4444", // Crimson red
    description: "Expert investigation, tight 60s timer, 2 misleading evidence decoys, maximum XP."
  }
};

export const DEFAULT_DIFFICULTY = "easy";

export function getDifficultyConfig(difficultyId = DEFAULT_DIFFICULTY) {
  return DIFFICULTY_CONFIG[difficultyId] || DIFFICULTY_CONFIG[DEFAULT_DIFFICULTY];
}
