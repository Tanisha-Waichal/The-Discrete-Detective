// src/pages/SceneInvestigation.jsx
import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  Users,
  Search,
  ShieldAlert,
  Sparkles,
  Gamepad2
} from "lucide-react";
import { Button } from "@mui/material";
import { getStoryById } from "../data/stories";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";

export default function SceneInvestigation() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const { getStoryState, startStory } = useGame();
  const { t, translateStory } = useLanguage();
  
  const rawStory = getStoryById(storyId);
  const story = rawStory ? translateStory(rawStory) : null;

  useEffect(() => {
    if (!rawStory) {
      navigate("/dashboard", { replace: true });
    }
  }, [rawStory, navigate]);

  if (!story) return null;

  const storyState = getStoryState(storyId);
  const nextChallengeIndex = storyState.currentChallengeIndex || 0;

  const handleStartChallenges = () => {
    startStory(storyId);
    navigate(`/story/${storyId}/challenge/${nextChallengeIndex}`);
  };

  return (
    <div className="page-stack scene-investigation-page">
      {/* Top Return Nav */}
      <div className="story-nav-top">
        <Link to={`/story/${storyId}`} className="back-link">
          <ArrowLeft size={16} /> {t("backToStory")}
        </Link>
        <span className="case-id-badge">{story.badgeLabel} · {t("crimeScene")}</span>
      </div>

      {/* Header Banner */}
      <motion.section
        className="scene-hero-banner"
        style={{ "--story-accent": story.accentColor }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="scene-hero-emblem">
          <Search size={32} />
        </div>
        <div className="scene-hero-text">
          <span className="eyebrow">{t("crimeScene").toUpperCase()}</span>
          <h1>{story.sceneBriefing?.headline || `${story.title} - Investigation`}</h1>
          <p>{story.sceneBriefing?.description || story.overview}</p>
        </div>
      </motion.section>

      {/* Initial Clues Noticed On Site */}
      {story.sceneBriefing?.cluesFound && (
        <section className="panel initial-clues-panel">
          <div className="panel-title-row">
            <Sparkles size={20} className="panel-icon" />
            <div>
              <span className="eyebrow">FIRST OBSERVATIONS</span>
              <h2>{t("initialClues")}</h2>
            </div>
          </div>
          <div className="clues-bullet-grid">
            {story.sceneBriefing.cluesFound.map((clue, idx) => (
              <div key={idx} className="clue-bullet-item">
                <span className="bullet-num">{idx + 1}</span>
                <p>{clue}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Suspect Depositions Section */}
      {story.characters && (
        <section className="panel suspects-interrogation-panel">
          <div className="panel-title-row">
            <Users size={20} className="panel-icon" />
            <div>
              <span className="eyebrow">{t("suspects").toUpperCase()}</span>
              <h2>{t("suspectAlibis")}</h2>
            </div>
          </div>

          <div className="suspects-interrogation-grid">
            {story.characters.map((char) => (
              <div key={char.id} className="suspect-deep-card">
                <div className="suspect-card-header">
                  <div
                    className="suspect-avatar-badge"
                    style={{ backgroundColor: char.color + "22", color: char.color, borderColor: char.color + "55" }}
                  >
                    {char.initials}
                  </div>
                  <div>
                    <strong>{char.name}</strong>
                    <small>{char.role}</small>
                  </div>
                </div>

                <div className="suspect-trait">
                  <span className="trait-label">Personality: </span>
                  <span>{char.personality}</span>
                </div>

                <div className="suspect-quote-box">
                  <p>"{char.statement}"</p>
                </div>

                <div className="suspect-clue-flag">
                  <ShieldAlert size={14} />
                  <span>{char.clue}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mini-Games Roadmap */}
      <section className="panel mini-games-roadmap-panel">
        <div className="panel-title-row">
          <Gamepad2 size={20} className="panel-icon" />
          <div>
            <span className="eyebrow">INVESTIGATION ROADMAP</span>
            <h2>Challenges to Solve in This Case ({story.challenges.length})</h2>
          </div>
        </div>

        <div className="roadmap-steps-list">
          {story.challenges.map((c, i) => {
            const isDone = storyState.completedChallenges.includes(c.id);
            return (
              <div key={c.id} className={`roadmap-step-row ${isDone ? "step-done" : ""}`}>
                <span className="step-badge">{isDone ? "✓" : i + 1}</span>
                <div className="step-info">
                  <strong>{c.title}</strong>
                  <p>{c.description}</p>
                </div>
                <span className="step-xp">+{c.points || 100} XP</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA to start mini-game */}
      <motion.section
        className="scene-action-footer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="footer-left">
          <Compass size={24} className="footer-icon" />
          <div>
            <strong>Ready to Play Mini-Games?</strong>
            <p>Search rooms, complete patterns, follow footprints, and collect evidence to crack the case!</p>
          </div>
        </div>

        <Button
          variant="contained"
          size="large"
          color="primary"
          endIcon={<ArrowRight size={18} />}
          onClick={handleStartChallenges}
          className="cta-start-btn"
        >
          {nextChallengeIndex > 0
            ? `Resume: Mini-Game ${nextChallengeIndex + 1} of ${story.challenges.length}`
            : `Begin Mini-Game 1: ${story.challenges[0]?.title}`}
        </Button>
      </motion.section>
    </div>
  );
}
