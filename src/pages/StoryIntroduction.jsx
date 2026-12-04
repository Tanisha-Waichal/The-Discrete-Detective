// src/pages/StoryIntroduction.jsx
import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Clock3,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Users,
  Compass,
  ArrowLeft,
  Sparkles,
  Gamepad2
} from "lucide-react";
import { Button } from "@mui/material";
import { getStoryById } from "../data/stories";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import { useNarration } from "../hooks/useNarration";
import NarrationPlayer from "../components/audio/NarrationPlayer";
import StoryIllustration from "../components/stories/StoryIllustration";

export default function StoryIntroduction() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const { getStoryState, startStory } = useGame();
  const { t, translateStory } = useLanguage();

  const rawStory = getStoryById(storyId);
  const story = rawStory ? translateStory(rawStory) : null;

  // Hook call unconditionally at top level
  const narration = useNarration(story?.audioScript || "");

  useEffect(() => {
    if (!rawStory) {
      navigate("/dashboard", { replace: true });
    }
  }, [rawStory, navigate]);

  if (!story) return null;

  const storyState = getStoryState(storyId);
  const completedCount = storyState.completedChallenges?.length || 0;
  const progressPercent = Math.round((completedCount / (story.challenges?.length || 5)) * 100);

  const handleBeginInvestigation = () => {
    startStory(storyId);
    narration.stop();
    navigate(`/story/${storyId}/learn`);
  };

  return (
    <div className="page-stack story-intro-page">
      {/* Top Breadcrumb & Return */}
      <div className="story-nav-top">
        <Link to="/dashboard" className="back-link" onClick={() => narration.stop()}>
          <ArrowLeft size={16} /> {t("backToCommandCenter")}
        </Link>
        <span className="case-id-badge">{story.badgeLabel}</span>
      </div>

      {/* Hero Dossier Header */}
      <motion.section
        className="story-dossier-hero"
        style={{ "--story-accent": story.accentColor }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="dossier-hero-left">
          <div className="dossier-classification">
            <span className="live-dot" /> ACTIVE MYSTERY CASE DOSSIER
            <span className="story-number-tag">{story.number}</span>
          </div>

          <h1 className="dossier-title">{story.title}</h1>
          <p className="dossier-tagline">{story.tagline}</p>

          <div className="dossier-meta-grid">
            <div className="meta-pill">
              <MapPin size={14} />
              <span>{story.location}</span>
            </div>
            <div className="meta-pill">
              <Clock3 size={14} />
              <span>{story.time}</span>
            </div>
            <div className="meta-pill">
              <Compass size={14} />
              <span>{story.difficulty} · {story.estimatedTime}</span>
            </div>
            <div className="meta-pill highlight">
              <Gamepad2 size={14} />
              <span>{story.challenges.length} Interactive Mini-Games</span>
            </div>
          </div>

          <div className="dossier-progress-box">
            <div className="progress-label-row">
              <span>CASE COMPLETION</span>
              <strong>{progressPercent}% SOLVED</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${progressPercent}%`, backgroundColor: story.accentColor }} />
            </div>
            <div className="progress-sub-row">
              <span>{completedCount} of {story.challenges.length} mini-games finished</span>
              <span>{storyState.score} XP earned</span>
            </div>
          </div>
        </div>

        <div className="dossier-hero-right">
          <StoryIllustration storyId={story.id} size="medium" />
        </div>
      </motion.section>

      {/* Audio Narration Section */}
      <motion.section
        className="narration-wrapper"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <NarrationPlayer
          narration={narration}
          spokenText={story.audioScript}
          title={`Audio Briefing: ${story.title}`}
        />
      </motion.section>

      {/* Main Narrative Dossier Content */}
      <div className="story-grid-two-col">
        <section className="panel story-narrative-panel">
          <div className="panel-title-row">
            <Sparkles size={18} className="panel-icon" />
            <div>
              <span className="eyebrow">{t("caseBriefing").toUpperCase()}</span>
              <h2>The Mystery Story</h2>
            </div>
          </div>
          <p className="story-full-overview">{story.overview}</p>

          <div className="object-of-mystery-box">
            <span className="eyebrow">WHAT WENT MISSING?</span>
            <div className="mystery-object-tag">
              <Sparkles size={14} />
              <strong>{story.objectOfMystery}</strong>
            </div>
          </div>
        </section>

        {/* Suspect / Character Cards */}
        {story.characters && (
          <section className="panel story-suspects-panel">
            <div className="panel-title-row">
              <Users size={18} className="panel-icon" />
              <div>
                <span className="eyebrow">{t("suspects").toUpperCase()}</span>
                <h2>{t("suspectAlibis")} ({story.characters.length})</h2>
              </div>
            </div>

            <div className="suspects-mini-list">
              {story.characters.map((s) => (
                <div key={s.id} className="suspect-mini-card">
                  <div
                    className="suspect-initials"
                    style={{ backgroundColor: s.color + "22", color: s.color, borderColor: s.color + "55" }}
                  >
                    {s.initials}
                  </div>
                  <div className="suspect-details">
                    <div className="suspect-name-role">
                      <strong>{s.name}</strong>
                      <small>{s.role}</small>
                    </div>
                    <p className="suspect-statement">"{s.statement}"</p>
                    <div className="suspect-clue-pill">
                      <span>OBSERVATION: </span>{s.clue}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Call to Action Footer */}
      <section className="story-cta-footer">
        <div className="cta-copy">
          <ShieldCheck size={24} className="cta-icon" />
          <div>
            <h3>Enter the Investigation Scene</h3>
            <p>
              Inspect the location, talk to witnesses, and play interactive mini-games to find hidden objects and clues!
            </p>
          </div>
        </div>

        <Button
          variant="contained"
          size="large"
          color="primary"
          endIcon={<ArrowRight size={18} />}
          onClick={handleBeginInvestigation}
          className="cta-start-btn"
        >
          {completedCount > 0 ? "Continue Investigation" : "Enter Investigation Scene"}
        </Button>
      </section>
    </div>
  );
}
