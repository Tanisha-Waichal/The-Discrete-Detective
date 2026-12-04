// src/pages/StoryConclusion.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Trophy,
  RotateCcw,
  Home,
  Award,
  Zap,
  Target,
  FileCheck2,
  Sparkles,
  Binary,
  Scale,
  ShieldAlert,
  FolderOpen,
  Clock
} from "lucide-react";
import { Button } from "@mui/material";
import { getStoryById } from "../data/stories";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import { useSound } from "../context/SoundContext";
import EvidenceCard from "../components/game/EvidenceCard";
import SuspectEliminationBoard from "../components/game/SuspectEliminationBoard";

export default function StoryConclusion() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const { getStoryState, solveStoryConclusion, resetStory } = useGame();
  const { translateStory } = useLanguage();
  const { playSfx } = useSound();

  const rawStory = getStoryById(storyId);
  const story = rawStory ? translateStory(rawStory) : null;
  const storyState = getStoryState(storyId);

  const [selectedSuspect, setSelectedSuspect] = useState(
    () => storyState?.accusation || ""
  );
  const [selectedMotive, setSelectedMotive] = useState("");
  const [selectedEvidence, setSelectedEvidence] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(
    () => Boolean(storyState?.completed)
  );
  const [feedback, setFeedback] = useState(null);
  const [elapsedMinutes] = useState(() => {
    const start = storyState?.startedAt ? new Date(storyState.startedAt).getTime() : 0;
    const end = storyState?.completedAt ? new Date(storyState.completedAt).getTime() : 0;
    if (start && end) {
      return Math.max(4, Math.round((end - start) / 60000));
    }
    return 14;
  });

  useEffect(() => {
    if (!rawStory) {
      navigate("/dashboard", { replace: true });
    }
  }, [rawStory, navigate]);

  if (!story) return null;

  const hasAdvancedAccusation = Boolean(
    story.conclusion?.motives && story.conclusion?.evidences
  );

  const handleSubmitIndictment = () => {
    if (!selectedSuspect) return;

    const choice = story.conclusion.options.find((opt) => opt.id === selectedSuspect);
    const isSuspectCorrect = Boolean(choice?.isCorrect);

    let isMotiveCorrect = true;
    let isEvidenceCorrect = true;

    if (hasAdvancedAccusation) {
      if (!selectedMotive || !selectedEvidence) {
        setFeedback({
          type: "incorrect",
          title: "INCOMPLETE INDICTMENT APPLICATION",
          summary: "A judicial arrest warrant requires both a substantiated Motive and primary Incriminating Evidence."
        });
        return;
      }

      const motiveObj = story.conclusion.motives?.find((m) => m.id === selectedMotive);
      const evidenceObj = story.conclusion.evidences?.find((e) => e.id === selectedEvidence);
      isMotiveCorrect = Boolean(motiveObj?.isCorrect);
      isEvidenceCorrect = Boolean(evidenceObj?.isCorrect);
    }

    const isFullyCorrect = isSuspectCorrect && isMotiveCorrect && isEvidenceCorrect;

    solveStoryConclusion(storyId, selectedSuspect, isFullyCorrect, choice?.summary);
    setHasSubmitted(true);

    if (isFullyCorrect) {
      playSfx("correct");
      setFeedback({
        type: "correct",
        title: "ARREST WARRANT EXECUTED! CASE CLOSED SUCCESSFULLY!",
        summary: choice.summary
      });
    } else {
      playSfx("incorrect");
      let failMsg;
      if (!isSuspectCorrect) {
        failMsg = choice?.summary || "The forensic evidence refutes this accusation. You have indicted an innocent individual!";
      } else if (!isMotiveCorrect) {
        failMsg = "You identified the correct perpetrator, but the stated motive is factually inaccurate according to financial records!";
      } else {
        failMsg = "You identified the correct perpetrator, but selected an unverified or planted decoy as your primary evidence!";
      }

      setFeedback({
        type: "incorrect",
        title: "WARRANT REJECTED BY MAGISTRATE!",
        summary: failMsg
      });
    }
  };

  const handleReplay = () => {
    if (window.confirm(`Reset progress for "${story.title}" to re-examine the case file?`)) {
      resetStory(storyId);
      navigate(`/story/${storyId}`);
    }
  };

  const isCaseSolved = storyState.completed || feedback?.type === "correct";
  const isFailedAttempt = hasSubmitted && feedback?.type === "incorrect";

  // Calculate investigation report metrics
  const totalChallenges = story.challenges?.length || 5;
  const attempts = storyState.attempts || totalChallenges;
  const hintsUsed = storyState.hintsUsed || 0;
  const penalty = Math.max(0, (attempts - totalChallenges) * 5 + hintsUsed * 6);
  const accuracyPercent = Math.max(68, Math.min(100, 100 - penalty));

  return (
    <div className="page-stack story-conclusion-page">
      {/* Classified Header Dossier */}
      <div className="conclusion-dossier-header">
        <div className="dossier-serial-bar">
          <span className="serial-badge">{story.badgeLabel || story.number}</span>
          <span className="crumb-slash">/</span>
          <span className="clearance-tag">FINAL JUDICIAL INDICTMENT DOSSIER</span>
        </div>

        <div className="conclusion-header-content">
          <div>
            <h1 className="conclusion-main-title">
              Official Arrest Warrant & Investigation Report<span className="heading-period">.</span>
            </h1>
            <p className="conclusion-subtext">
              Review witness depositions, cross-examine suspect alibis against physical evidence, and execute the final judicial indictment.
            </p>
          </div>

          <div className="warrant-seal-box">
            <Scale size={28} />
            <span>JUDICIAL CLEARANCE</span>
          </div>
        </div>
      </div>

      {/* STAGE 8: COMPREHENSIVE INVESTIGATION REPORT (When Solved) */}
      <AnimatePresence>
        {isCaseSolved && (
          <motion.section
            className="conclusion-victory-hero"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="victory-medal-badge">
              <Trophy size={46} />
            </div>
            <span className="victory-kicker">FORENSIC CLEARANCE CERTIFICATE · CASE SOLVED</span>
            <h2>Investigation Complete: Perpetrator in Custody!</h2>
            <p className="victory-summary-text">
              {feedback?.summary || story.conclusion.options.find((o) => o.isCorrect)?.summary}
            </p>

            {/* Official Report Metrics Table */}
            <div className="report-metrics-grid">
              <div className="report-metric-cell">
                <Zap size={18} />
                <span>TOTAL SCORE</span>
                <strong>{storyState.score} XP</strong>
              </div>
              <div className="report-metric-cell">
                <Target size={18} />
                <span>ACCURACY RATING</span>
                <strong>{accuracyPercent}%</strong>
              </div>
              <div className="report-metric-cell">
                <Clock size={18} />
                <span>TIME TAKEN</span>
                <strong>~{elapsedMinutes} Min</strong>
              </div>
              <div className="report-metric-cell">
                <FolderOpen size={18} />
                <span>EVIDENCE COLLECTED</span>
                <strong>{storyState.collectedEvidence.length} / {totalChallenges} Clues</strong>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Failed Indictment Warning Banner */}
      <AnimatePresence>
        {isFailedAttempt && (
          <motion.div
            className="failed-indictment-banner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="failed-icon-wrap">
              <ShieldAlert size={32} />
            </div>
            <div className="failed-copy">
              <h3>{feedback.title}</h3>
              <p>{feedback.summary}</p>
              <div className="failed-directive">
                <span>⚠️ In an official investigation, an unsubstantiated warrant allows the real perpetrator to destroy evidence. Review suspect depositions and physical traces below.</span>
              </div>
            </div>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => {
                setHasSubmitted(false);
                setFeedback(null);
              }}
              startIcon={<RotateCcw size={15} />}
              className="reopen-indictment-btn"
            >
              Re-Examine Indictment
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Part 1: Suspect Elimination & Alibi Cross-Examination Board */}
      <SuspectEliminationBoard
        story={story}
        collectedEvidence={storyState.collectedEvidence || []}
      />

      {/* STAGE 7: OFFICIAL ARREST WARRANT INDICTMENT FORM */}
      <section className="arrest-warrant-section">
        <div className="warrant-form-card">
          <div className="warrant-card-header">
            <FileCheck2 size={24} className="warrant-header-icon" />
            <div>
              <span className="eyebrow">STAGE 7: JUDICIAL ACCUSATION</span>
              <h2>{story.conclusion.prompt || "Formal Indictment of the Culprit"}</h2>
              <p className="warrant-warning-note">
                Specify the Perpetrator, substantiate their Motive, and cite the primary Incriminating Evidence:
              </p>
            </div>
          </div>

          {/* Section 1: Choose the Culprit */}
          <div className="warrant-sub-block">
            <span className="warrant-field-label">1. PRIMARY CULPRIT:</span>
            <div className="warrant-suspects-lineup">
              {story.conclusion.options.map((opt) => {
                const isSelected = selectedSuspect === opt.id;
                const isConfirmedGuilty = isCaseSolved && opt.isCorrect;

                return (
                  <div
                    key={opt.id}
                    className={`warrant-choice-card ${isSelected ? "selected" : ""} ${isConfirmedGuilty ? "confirmed-target" : ""}`}
                    onClick={() => {
                      if (!hasSubmitted || isFailedAttempt) {
                        setSelectedSuspect(opt.id);
                      }
                    }}
                  >
                    <div className="choice-radio-indicator">
                      {isSelected ? "●" : "○"}
                    </div>
                    <div className="choice-content-col">
                      <div className="choice-title-row">
                        <strong>{opt.name}</strong>
                        {isCaseSolved && (
                          <span className={`verdict-tag ${opt.isCorrect ? "target-culprit" : "innocent-tag"}`}>
                            {opt.verdict}
                          </span>
                        )}
                      </div>
                      <p className="choice-summary-p">{opt.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Choose Motive (When Available) */}
          {hasAdvancedAccusation && (
            <div className="warrant-sub-block" style={{ marginTop: "24px" }}>
              <span className="warrant-field-label">2. VERIFIED MOTIVE:</span>
              <div className="warrant-options-column">
                {story.conclusion.motives.map((m) => {
                  const isSelected = selectedMotive === m.id;
                  return (
                    <div
                      key={m.id}
                      className={`warrant-option-pill ${isSelected ? "selected" : ""}`}
                      onClick={() => {
                        if (!hasSubmitted || isFailedAttempt) {
                          setSelectedMotive(m.id);
                        }
                      }}
                    >
                      <span className="choice-bullet">{isSelected ? "■" : "□"}</span>
                      <span>{m.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 3: Choose Primary Incriminating Evidence (When Available) */}
          {hasAdvancedAccusation && (
            <div className="warrant-sub-block" style={{ marginTop: "24px" }}>
              <span className="warrant-field-label">3. PRIMARY INCRIMINATING EVIDENCE:</span>
              <div className="warrant-options-column">
                {story.conclusion.evidences.map((e) => {
                  const isSelected = selectedEvidence === e.id;
                  return (
                    <div
                      key={e.id}
                      className={`warrant-option-pill ${isSelected ? "selected" : ""}`}
                      onClick={() => {
                        if (!hasSubmitted || isFailedAttempt) {
                          setSelectedEvidence(e.id);
                        }
                      }}
                    >
                      <span className="choice-bullet">{isSelected ? "■" : "□"}</span>
                      <span>{e.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Submission Action */}
          {(!hasSubmitted || isFailedAttempt) && (
            <div className="warrant-submit-action-row" style={{ marginTop: "28px" }}>
              <Button
                variant="contained"
                size="large"
                color="primary"
                disabled={!selectedSuspect}
                onClick={handleSubmitIndictment}
                className="execute-warrant-button"
                startIcon={<Scale size={18} />}
              >
                Execute Judicial Arrest Warrant
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Part 3: Official Case Breakdown & Discrete Math Proof */}
      {isCaseSolved && (
        <motion.section
          className="solution-breakdown-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="breakdown-header-row">
            <Sparkles size={22} className="breakdown-sparkle-icon" />
            <div>
              <span className="eyebrow">OFFICIAL CRIME BRANCH RECONSTRUCTION</span>
              <h2>How the Investigation Solved the Case</h2>
            </div>
          </div>

          <p className="breakdown-narrative-text">{story.conclusion.solutionBreakdown}</p>

          <div className="discrete-math-proof-box">
            <div className="math-proof-header">
              <Binary size={18} />
              <span>Discrete Mathematics Formal Logic Verification</span>
            </div>
            <p className="math-proof-summary">
              By applying propositional logic refutation (Modus Tollens: ¬Q, P → Q ⊢ ¬P) and graph-theoretical bipartite matching between physical clues and suspect alibis, the solution space was uniquely reduced to exactly one unrefuted perpetrator. Contradictions (P ∧ ¬P ⊢ ⊥) eliminated all innocent persons of interest without ambiguity.
            </p>
          </div>
        </motion.section>
      )}

      {/* Part 4: Case Clues Vault Recap */}
      <section className="evidence-vault-recap-section">
        <div className="section-title-strip">
          <FolderOpen size={20} />
          <h3>Physical Artifacts & Forensic Clues ({storyState.collectedEvidence.length})</h3>
        </div>

        {storyState.collectedEvidence.length > 0 ? (
          <div className="evidence-grid">
            {storyState.collectedEvidence.map((item, index) => (
              <EvidenceCard key={item.id} evidence={item} index={index} />
            ))}
          </div>
        ) : (
          <p className="no-evidence-note">No physical evidence artifacts were logged for this case.</p>
        )}
      </section>

      {/* Part 5: Navigation Footer */}
      <div className="conclusion-navigation-footer">
        <Link to="/dashboard">
          <Button variant="contained" color="primary" startIcon={<Home size={18} />}>
            Return to Command Center
          </Button>
        </Link>
        <Link to="/progress">
          <Button variant="outlined" startIcon={<Award size={18} />}>
            View Casebook & Badges
          </Button>
        </Link>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<RotateCcw size={16} />}
          onClick={handleReplay}
        >
          Re-Examine Investigation
        </Button>
      </div>
    </div>
  );
}
