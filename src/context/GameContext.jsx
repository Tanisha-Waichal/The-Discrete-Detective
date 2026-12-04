// src/context/GameContext.jsx
import { createContext, useContext, useEffect, useState, useMemo, useCallback, useRef } from "react";
import { stories as storiesData } from "../data/stories";
import { useAuth } from "./AuthContext";

const GameContext = createContext(null);
const API_BASE = "http://localhost:5000/api";

const initialStoryState = {
  started: false,
  completed: false,
  score: 0,
  hintsUsed: 0,
  attempts: 0,
  completedChallenges: [],
  collectedEvidence: [],
  currentChallengeIndex: 0,
  accusation: null,
  conclusionSummary: null,
  startedAt: null,
  completedAt: null
};

const createFreshState = () => {
  const storiesMap = {};
  storiesData.forEach((s) => {
    storiesMap[s.id] = { ...initialStoryState };
  });

  return {
    version: 4,
    difficulty: "medium", // 'easy' | 'medium' | 'hard'
    agent: {
      name: "Lead Detective",
      badgeNumber: "INV-507",
      department: "Forensic Investigation Division"
    },
    stories: storiesMap
  };
};

function loadSavedState(storageKey, alternateKeys = []) {
  try {
    let raw = localStorage.getItem(storageKey);
    if (!raw) {
      for (const alt of alternateKeys) {
        raw = localStorage.getItem(alt);
        if (raw) break;
      }
    }
    if (!raw) return createFreshState();
    const parsed = JSON.parse(raw);

    const fresh = createFreshState();
    const mergedStories = {};

    storiesData.forEach((s) => {
      mergedStories[s.id] = {
        ...initialStoryState,
        ...(parsed.stories?.[s.id] || {})
      };
    });

    return {
      ...fresh,
      ...parsed,
      difficulty: parsed.difficulty || "medium",
      stories: mergedStories
    };
  } catch (error) {
    console.warn("Failed to parse stored game state, creating fresh state:", error);
    return createFreshState();
  }
}

export function GameProvider({ children }) {
  const { user, token } = useAuth();
  
  // Storage key is linked to the user's MongoDB ID or email
  const userIdentifier = user?.id || user?._id || (user?.email ? user.email.replace(/[^a-zA-Z0-9]/g, "_") : "guest");
  const storageKey = `detective_save_${userIdentifier}`;
  const alternateKeys = [
    `indian-detective-save-${user?.id}`,
    `indian-detective-save-${user?._id}`,
    user?.email ? `detective_save_${user.email}` : null,
    "detective_save_guest",
    "indian-detective-save-guest"
  ].filter(Boolean);

  const [state, setState] = useState(() => loadSavedState(storageKey, alternateKeys));
  const isSyncingFromCloud = useRef(false);

  // Switch state when user changes (User Isolation)
  const [prevStorageKey, setPrevStorageKey] = useState(storageKey);
  if (prevStorageKey !== storageKey) {
    setPrevStorageKey(storageKey);
    setState(loadSavedState(storageKey, alternateKeys));
  }

  // 1. Fetch & Sync Progress from MongoDB Atlas when logged in
  useEffect(() => {
    if (!token || !user) return;

    let isMounted = true;
    fetch(`${API_BASE}/progress`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted || !data.success || !data.progress) return;

        const cloudStories = data.progress.stories || {};
        if (Object.keys(cloudStories).length === 0) return;

        isSyncingFromCloud.current = true;
        setState((prev) => {
          const merged = { ...prev.stories };
          storiesData.forEach((s) => {
            const localStory = merged[s.id] || { ...initialStoryState };
            const cloudStory = cloudStories[s.id];

            if (cloudStory) {
              const localChallenges = localStory.completedChallenges || [];
              const cloudChallenges = cloudStory.completedChallenges || [];
              const allChallenges = Array.from(new Set([...localChallenges, ...cloudChallenges]));

              merged[s.id] = {
                ...initialStoryState,
                ...localStory,
                ...cloudStory,
                completed: localStory.completed || cloudStory.completed,
                score: Math.max(localStory.score || 0, cloudStory.score || 0),
                completedChallenges: allChallenges,
                currentChallengeIndex: Math.max(
                  localStory.currentChallengeIndex || 0,
                  cloudStory.currentChallengeIndex || 0
                )
              };
            }
          });

          return {
            ...prev,
            stories: merged
          };
        });

        setTimeout(() => {
          isSyncingFromCloud.current = false;
        }, 500);
      })
      .catch((err) => {
        console.warn("Could not sync progress from MongoDB Atlas:", err.message);
      });

    return () => {
      isMounted = false;
    };
  }, [user?.id, token]);

  // Calculations for scores and rank
  const totalScore = useMemo(() => {
    return Object.values(state.stories).reduce((sum, s) => sum + (s.score || 0), 0);
  }, [state.stories]);

  const totalCompletedStories = useMemo(() => {
    return Object.values(state.stories).filter((s) => s.completed).length;
  }, [state.stories]);

  const totalCompletedChallenges = useMemo(() => {
    return Object.values(state.stories).reduce(
      (sum, s) => sum + (s.completedChallenges?.length || 0),
      0
    );
  }, [state.stories]);

  const allCollectedEvidence = useMemo(() => {
    const all = [];
    Object.entries(state.stories).forEach(([storyId, story]) => {
      (story.collectedEvidence || []).forEach((ev) => {
        all.push({ ...ev, storyId });
      });
    });
    return all;
  }, [state.stories]);

  const detectiveRank = useMemo(() => {
    if (totalCompletedStories === 6) return "Chief Inspector (Master of Discrete Forensics)";
    if (totalCompletedStories >= 4) return "Senior Forensic Superintendent";
    if (totalCompletedStories >= 2) return "Senior Inquirer";
    if (totalScore >= 300) return "Field Detective";
    if (totalScore > 0) return "Junior Investigator";
    return "Trainee Sleuth";
  }, [totalCompletedStories, totalScore]);

  // 2. Persist to LocalStorage AND Sync to MongoDB Atlas on change
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to persist game state to localStorage:", e);
    }

    // If logged in with token, persist directly to MongoDB Atlas
    if (token && user && !isSyncingFromCloud.current) {
      const syncTimeout = setTimeout(() => {
        fetch(`${API_BASE}/progress/save`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            stories: state.stories,
            totalScore,
            totalCompletedStories,
            totalCompletedChallenges,
            detectiveRank
          })
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.success) {
              // Successfully persisted to MongoDB Atlas
            }
          })
          .catch((err) => {
            console.warn("Could not save progress to MongoDB Atlas:", err.message);
          });
      }, 300);

      return () => clearTimeout(syncTimeout);
    }
  }, [state, storageKey, token, user?.id, totalScore, totalCompletedStories, totalCompletedChallenges, detectiveRank]);

  const setDifficulty = useCallback((newDiff) => {
    if (["easy", "medium", "hard"].includes(newDiff)) {
      setState((prev) => ({
        ...prev,
        difficulty: newDiff
      }));
    }
  }, []);

  const startStory = useCallback((storyId) => {
    setState((prev) => {
      const current = prev.stories[storyId] || { ...initialStoryState };
      return {
        ...prev,
        stories: {
          ...prev.stories,
          [storyId]: {
            ...current,
            started: true,
            startedAt: current.startedAt || Date.now()
          }
        }
      };
    });
  }, []);

  const completeStoryChallenge = useCallback((storyId, challengeId, earnedPoints = 100, evidence = null, timeBonus = 0) => {
    setState((prev) => {
      const current = prev.stories[storyId] || { ...initialStoryState };
      if (current.completedChallenges.includes(challengeId)) {
        return prev;
      }

      const updatedChallenges = [...current.completedChallenges, challengeId];
      let updatedEvidence = [...current.collectedEvidence];

      if (evidence && !updatedEvidence.some((e) => e.id === evidence.id)) {
        updatedEvidence.push(evidence);
      }

      const totalStoryPoints = earnedPoints + timeBonus;

      return {
        ...prev,
        stories: {
          ...prev.stories,
          [storyId]: {
            ...current,
            started: true,
            score: current.score + totalStoryPoints,
            attempts: current.attempts + 1,
            completedChallenges: updatedChallenges,
            collectedEvidence: updatedEvidence,
            currentChallengeIndex: Math.min(current.currentChallengeIndex + 1, 4)
          }
        }
      };
    });
  }, []);

  const recordStoryAttempt = useCallback((storyId, challengeId, isCorrect) => {
    setState((prev) => {
      const current = prev.stories[storyId] || { ...initialStoryState };
      return {
        ...prev,
        stories: {
          ...prev.stories,
          [storyId]: {
            ...current,
            attempts: current.attempts + 1,
            lastAttempt: { challengeId, isCorrect, at: Date.now() }
          }
        }
      };
    });
  }, []);

  const applyStoryHint = useCallback((storyId) => {
    setState((prev) => {
      const current = prev.stories[storyId] || { ...initialStoryState };
      return {
        ...prev,
        stories: {
          ...prev.stories,
          [storyId]: {
            ...current,
            hintsUsed: current.hintsUsed + 1
          }
        }
      };
    });
  }, []);

  const solveStoryConclusion = useCallback((storyId, accusationId, isCorrect, summary) => {
    setState((prev) => {
      const current = prev.stories[storyId] || { ...initialStoryState };
      return {
        ...prev,
        stories: {
          ...prev.stories,
          [storyId]: {
            ...current,
            completed: isCorrect ? true : current.completed,
            accusation: accusationId,
            conclusionSummary: summary,
            completedAt: isCorrect ? Date.now() : current.completedAt,
            score: isCorrect ? current.score + 250 : current.score
          }
        }
      };
    });
  }, []);

  const resetStory = useCallback((storyId) => {
    setState((prev) => ({
      ...prev,
      stories: {
        ...prev.stories,
        [storyId]: { ...initialStoryState }
      }
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    localStorage.removeItem(storageKey);
    setState(createFreshState());
  }, [storageKey]);

  const getStoryState = useCallback((storyId) => {
    return state.stories[storyId] || { ...initialStoryState };
  }, [state.stories]);

  const game = useMemo(
    () => ({
      completedChallenges: Object.values(state.stories).flatMap(
        (s) => s.completedChallenges || []
      ),
      collectedEvidence: allCollectedEvidence,
      score: totalScore,
      hintsUsed: Object.values(state.stories).reduce(
        (sum, s) => sum + (s.hintsUsed || 0),
        0
      ),
      unlockedChapters: [1, 2, 3, 4, 5, 6],
      status: totalCompletedStories === 6 ? "completed" : "in-progress"
    }),
    [state.stories, allCollectedEvidence, totalScore, totalCompletedStories]
  );

  const value = {
    state,
    storiesData,
    difficulty: state.difficulty || "medium",
    setDifficulty,
    startStory,
    completeStoryChallenge,
    recordStoryAttempt,
    applyStoryHint,
    solveStoryConclusion,
    resetStory,
    resetAllProgress,
    getStoryState,
    totalScore,
    totalCompletedStories,
    totalCompletedChallenges,
    allCollectedEvidence,
    detectiveRank,
    game
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used inside GameProvider");
  return context;
}
