// src/pages/ChallengePage.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FolderOpen,
  HelpCircle,
  Lightbulb,
  Award,
  Gamepad2,
  Sparkles,
  AlertTriangle,
  RotateCcw,
  Zap
} from "lucide-react";
import { Button } from "@mui/material";
import { getStoryById } from "../data/stories";
import { useGame } from "../context/GameContext";
import { useSound } from "../context/SoundContext";
import { useLanguage } from "../context/LanguageContext";
import { DIFFICULTY_CONFIG } from "../config/difficultyConfig";
import CountdownTimer from "../components/game/CountdownTimer";
import DiscreteMathLedger from "../components/game/DiscreteMathLedger";
import MiniGameDispatcher from "../components/games/MiniGameDispatcher";

export default function ChallengePage() {
  const { storyId, challengeIndex } = useParams();
  const navigate = useNavigate();
  const {
    getStoryState,
    completeStoryChallenge,
    recordStoryAttempt,
    applyStoryHint,
    difficulty = "medium"
  } = useGame();
  const { playSfx } = useSound();
  const { t, translateStory } = useLanguage();

  const [hintVisible, setHintVisible] = useState(false);
  const [hasTimedOut, setHasTimedOut] = useState(false);
  const [timerKey, setTimerKey] = useState(0); // allows timer reset
  const [timeLeft, setTimeLeft] = useState(DIFFICULTY_CONFIG[difficulty]?.timeLimitSeconds || 90);
  const [earnedBonus, setEarnedBonus] = useState(0);

  const rawStory = getStoryById(storyId);
  const story = rawStory ? translateStory(rawStory) : null;
  const index = parseInt(challengeIndex, 10) || 0;

  useEffect(() => {
    if (!rawStory) {
      navigate("/dashboard", { replace: true });
    }
  }, [rawStory, navigate]);

  // Reset timer & state when challenge changes
  const challengeKey = `${storyId}-${challengeIndex}-${difficulty}`;
  const [prevChallengeKey, setPrevChallengeKey] = useState(challengeKey);
  if (prevChallengeKey !== challengeKey) {
    setPrevChallengeKey(challengeKey);
    setHasTimedOut(false);
    setHintVisible(false);
    setEarnedBonus(0);
    setTimerKey((prev) => prev + 1);
  }

  if (!story) return null;

  const challenge = story.challenges[index];
  const totalChallenges = story.challenges.length;
  const storyState = getStoryState(storyId);
  const isCompleted = Boolean(
    challenge && storyState.completedChallenges.includes(challenge.id)
  );

  const isFinalChallenge = index + 1 >= totalChallenges;
  const canProceed =
    isCompleted ||
    (isFinalChallenge && storyState.completedChallenges.length >= totalChallenges);

  const diffConfig = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.medium;

  const handleTimeout = () => {
    if (!isCompleted) {
      setHasTimedOut(true);
      playSfx("incorrect");
    }
  };

  const handleResetTimer = () => {
    setHasTimedOut(false);
    setTimerKey((prev) => prev + 1);
  };

  const handleSolve = (isCorrect) => {
    if (!challenge) return;
    recordStoryAttempt(storyId, challenge.id, isCorrect);
    if (isCorrect) {
      playSfx("correct");
      const bonus = Math.floor(timeLeft * (diffConfig.timeBonusMultiplier || 1));
      setEarnedBonus(bonus);
      const totalPoints = (challenge.points || 100) + bonus;
      completeStoryChallenge(
        storyId,
        challenge.id,
        totalPoints,
        challenge.evidence
      );
    } else {
      playSfx("incorrect");
    }
  };

  const handleRevealHint = () => {
    if (!hintVisible) {
      playSfx("hint");
      setHintVisible(true);
      applyStoryHint(storyId);
    }
  };

  return (
    <div className="page-stack challenge-page">
      {/* Top Nav & Breadcrumb */}
      <div className="story-nav-top">
        <Link to={`/story/${storyId}/learn`} className="back-link">
          <ArrowLeft size={16} /> {t("backToDossier")}
        </Link>
        <div className="challenge-step-pills">
          {story.challenges.map((c, i) => {
            const done = storyState.completedChallenges.includes(c.id);
            const active = i === index;
            return (
              <Link
                key={c.id}
                to={`/story/${storyId}/challenge/${i}`}
                className={`step-pill ${active ? "active" : ""} ${done ? "done" : ""}`}
                title={c.title}
              >
                {done ? "✓" : i + 1}
              </Link>
            );
          })}
          <Link
            to={`/story/${storyId}/conclusion`}
            className={`step-pill verdict-pill-link ${storyState.completed ? "done" : ""}`}
            title={t("finalVerdict")}
          >
            ★ {t("finalVerdict")}
          </Link>
        </div>
        <span className="case-id-badge">{story.badgeLabel}</span>
      </div>

      {/* Challenge Title & Timer HUD Banner */}
      <div className="challenge-header-card">
        <div className="challenge-header-split">
          <div className="challenge-meta-info">
            <div className="challenge-kicker">
              <span className="eyebrow">
                <Gamepad2 size={13} style={{ display: "inline", marginRight: "4px" }} />
                {t("miniGame")} {index + 1} {t("of")} {totalChallenges}
              </span>
              <span className="xp-badge">
                +{challenge.points || 100} XP ({diffConfig.label})
              </span>
              {earnedBonus > 0 && (
                <span className="time-bonus-badge">
                  <Zap size={12} /> +{earnedBonus} Time Bonus
                </span>
              )}
            </div>
            <h1>{challenge.title}</h1>
            <p className="challenge-instruction-subtext">
              {challenge.instruction || challenge.description}
            </p>
          </div>

          {/* Real-time Countdown Timer HUD */}
          <div className="challenge-timer-column">
            <CountdownTimer
              key={`${storyId}-${index}-${timerKey}-${difficulty}`}
              duration={diffConfig.timeLimitSeconds}
              onTimeout={handleTimeout}
              onTick={(seconds) => setTimeLeft(seconds)}
              isPaused={isCompleted || hasTimedOut}
              label={`${diffConfig.label} Clock`}
            />
          </div>
        </div>
      </div>

      {/* Timeout Alert Notification */}
      <AnimatePresence>
        {hasTimedOut && !isCompleted && (
          <motion.div
            className="timeout-alert-banner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="timeout-icon-wrap">
              <AlertTriangle size={24} />
            </div>
            <div className="timeout-copy">
              <strong>{t("timeUpAlert")}</strong>
              <p>
                The investigation clock ran out for this challenge. Review your clues,
                re-examine suspect statements, or reset the clock to try again!
              </p>
            </div>
            <Button
              variant="contained"
              color="warning"
              size="small"
              startIcon={<RotateCcw size={15} />}
              onClick={handleResetTimer}
              className="retry-timer-btn"
            >
              Reset Clock & Try Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Interactive Mini-Game Workspace */}
      <div className={`challenge-workspace-card ${hasTimedOut && !isCompleted ? "workspace-timed-out" : ""}`}>
        <MiniGameDispatcher
          challenge={challenge}
          onSolve={handleSolve}
          isSolved={isCompleted}
          disabled={hasTimedOut && !isCompleted}
          difficulty={difficulty}
        />
      </div>

      {/* Discrete Mathematics Proof Ledger Drawer */}
      <DiscreteMathLedger
        mathProof={challenge.mathProof}
        title={challenge.title}
        expandedDefault={false}
      />

      {/* Hint Accordion */}
      <div className="hint-card">
        <div className="hint-card-header">
          <div className="hint-icon-wrap">
            <Lightbulb size={17} />
          </div>
          <div>
            <strong>{t("detectiveHint")}</strong>
            <p>
              Stuck on this case? Use deductive logic to uncover the hidden connection.
              ({diffConfig.hintsAllowed} hints permitted in {diffConfig.label} mode)
            </p>
          </div>
          {!hintVisible && (
            <Button
              variant="outlined"
              size="small"
              onClick={handleRevealHint}
              startIcon={<HelpCircle size={14} />}
              className="reveal-hint-btn"
            >
              {t("revealHint")}
            </Button>
          )}
        </div>

        {hintVisible && (
          <motion.div
            className="hint-revealed-body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            <p className="hint-text">{challenge.hint}</p>
          </motion.div>
        )}
      </div>

      {/* Evidence Unlocked Toast Card (When solved) */}
      {isCompleted && challenge.evidence && (
        <motion.div
          className="evidence-unlocked-banner"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="evidence-seal">
            <ShieldCheck size={28} />
          </div>
          <div className="evidence-copy">
            <span className="evidence-kicker">
              {t("clueUnlocked")} & FILED TO EVIDENCE VAULT
            </span>
            <h3>{challenge.evidence.title}</h3>
            <p>{challenge.evidence.description}</p>
            <div className="evidence-meta-row">
              <span className="kind-badge">
                {challenge.evidence.category || "Verified Forensic Clue"}
              </span>
              {earnedBonus > 0 && (
                <span className="bonus-pill">
                  ⚡ +{earnedBonus} Speed Bonus Saved
                </span>
              )}
            </div>
          </div>
          <Link to="/evidence" className="vault-quick-link">
            <FolderOpen size={15} /> {t("openVault")}
          </Link>
        </motion.div>
      )}

      {/* Next Challenge / Conclusion Button */}
      <div className="challenge-nav-footer">
        <div className="progress-summary">
          <Award size={18} className="award-icon" />
          <span>
            {storyState.completedChallenges.length} of {totalChallenges} challenges solved for{" "}
            {story.title}
          </span>
        </div>

        <div className="nav-footer-right-actions">
          {!canProceed && (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              onClick={() => handleSolve(true)}
              startIcon={<Sparkles size={14} />}
              className="quick-solve-btn"
              title="Mark this mini-game solved and unlock evidence"
            >
              Auto-Solve
            </Button>
          )}

          {isFinalChallenge ? (
            canProceed ? (
              <Button
                component={Link}
                to={`/story/${storyId}/conclusion`}
                variant="contained"
                size="large"
                endIcon={<ArrowRight size={18} />}
                className="next-challenge-btn final-verdict-btn"
              >
                {t("solveMystery")}
              </Button>
            ) : (
              <Button
                variant="contained"
                size="large"
                disabled
                endIcon={<ArrowRight size={18} />}
                className="next-challenge-btn btn-disabled"
              >
                {t("solveMystery")}
              </Button>
            )
          ) : canProceed ? (
            <Button
              component={Link}
              to={`/story/${storyId}/challenge/${index + 1}`}
              variant="contained"
              size="large"
              color="primary"
              endIcon={<ArrowRight size={18} />}
              className="next-challenge-btn"
            >
              {t("nextGame")}: {story.challenges[index + 1]?.title}
            </Button>
          ) : (
            <Button
              variant="contained"
              size="large"
              disabled
              endIcon={<ArrowRight size={18} />}
              className="next-challenge-btn btn-disabled"
            >
              {t("nextGame")}: {story.challenges[index + 1]?.title}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
