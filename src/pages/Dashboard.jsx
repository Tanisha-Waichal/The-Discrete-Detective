// src/pages/Dashboard.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Fingerprint,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Shield,
  UserCheck,
  LogOut,
  Users
} from "lucide-react";
import { Button, Chip } from "@mui/material";
import { useGame } from "../context/GameContext";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    storiesData,
    getStoryState,
    totalScore,
    totalCompletedStories,
    allCollectedEvidence,
    detectiveRank,
    startStory
  } = useGame();
  const { user, logout } = useAuth();
  const { translateStory } = useLanguage();

  const [activeRegion, setActiveRegion] = useState("all");

  const handleOpenStory = (storyId) => {
    startStory(storyId);
    navigate(`/story/${storyId}`);
  };

  const filteredStories = storiesData.filter((story) => {
    if (activeRegion === "all") return true;
    if (activeRegion === "rajasthan") return story.id.includes("royal");
    if (activeRegion === "pune") return story.id.includes("ganpati");
    if (activeRegion === "mumbai") return story.id.includes("mumbai");
    if (activeRegion === "maharashtra") return story.id.includes("haunted");
    if (activeRegion === "hyderabad") return story.id.includes("charminar");
    if (activeRegion === "bengaluru") return story.id.includes("cyber");
    return true;
  });

  return (
    <div className="page-stack">
      {/* Central Command Header Banner */}
      <motion.section
        className="dossier-command-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="command-brand-block">
          <div className="bureau-gold-emblem">
            <Fingerprint size={36} />
          </div>
          <div>
            <div className="bureau-serial-strip">
              <span className="live-dot" /> THE DISCRETE DETECTIVE · CENTRAL COMMAND
              <span className="clearance-tag">ACTIVE CASEBOOK</span>
            </div>
            <h1 className="bureau-main-title">
              Criminal Investigation Casebook<span className="heading-period">.</span>
            </h1>
            <p className="bureau-main-subtext">
              Examine cold-case files across regions. Cross-reference witness statements against physical trace evidence, reconstruct strict timelines, and execute warrants with deductive proof.
            </p>
          </div>
        </div>

        {/* Investigator HUD Credentials */}
        <div className="command-hud-card">
          <div className="hud-header-row">
            <span className="hud-eyebrow">ACTIVE INVESTIGATOR</span>
            <span className="hud-rank-chip">{detectiveRank}</span>
          </div>
          <div className="hud-officer-info">
            <Shield size={20} className="hud-shield-icon" />
            <div>
              <strong>{user?.username || "Lead Detective"}</strong>
              <small>BADGE: {user?.badgeNumber || "INV-507"} · FORENSIC INVESTIGATION</small>
            </div>
          </div>
          <div className="hud-stats-grid">
            <div className="hud-stat-cell">
              <span>DETECTIVE XP</span>
              <strong>{totalScore} PTS</strong>
            </div>
            <div className="hud-stat-cell">
              <span>SOLVED CASES</span>
              <strong>{totalCompletedStories} / {storiesData.length}</strong>
            </div>
            <div className="hud-stat-cell">
              <span>EVIDENCE LOGGED</span>
              <strong>{allCollectedEvidence.length} in Vault</strong>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px", borderTop: "1px solid rgba(151,171,204,0.12)", paddingTop: "10px" }}>
            <Link to="/profile" style={{ flex: 1 }}>
              <Button
                variant="outlined"
                size="small"
                fullWidth
                startIcon={<UserCheck size={14} />}
                sx={{
                  color: "#cbd5e1",
                  borderColor: "rgba(151,171,204,0.2)",
                  fontSize: "11px",
                  textTransform: "none",
                  borderRadius: "7px"
                }}
              >
                Profile & Dossier
              </Button>
            </Link>
            <Button
              variant="outlined"
              size="small"
              onClick={logout}
              startIcon={<LogOut size={14} />}
              sx={{
                color: "#ff7185",
                borderColor: "rgba(255,113,133,0.2)",
                fontSize: "11px",
                textTransform: "none",
                borderRadius: "7px"
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Regional Investigation Filter Chips */}
      <div className="dossier-filter-row">
        <span className="filter-label">REGIONAL JURISDICTION:</span>
        <div className="filter-chips-list">
          {[
            { id: "all", label: `All Case Files (${storiesData.length})`, icon: "📁" },
            { id: "rajasthan", label: "Rajasthan (#RAJ-101)", icon: "🏰" },
            { id: "pune", label: "Pune (#PUN-202)", icon: "🛕" },
            { id: "mumbai", label: "Mumbai Local (#MUM-303)", icon: "🚆" },
            { id: "maharashtra", label: "Bhairavgarh (#BHR-404)", icon: "🏚️" },
            { id: "hyderabad", label: "Hyderabad (#HYD-505)", icon: "💎" },
            { id: "bengaluru", label: "Bengaluru (#BLR-606)", icon: "💻" }
          ].map((chip) => (
            <Chip
              key={chip.id}
              label={`${chip.icon} ${chip.label}`}
              onClick={() => setActiveRegion(chip.id)}
              className={`region-filter-chip ${activeRegion === chip.id ? "active-chip" : ""}`}
              variant={activeRegion === chip.id ? "filled" : "outlined"}
            />
          ))}
        </div>
      </div>

      {/* Police Dossier Case Folders Grid */}
      <div className="dossier-cases-grid">
        {filteredStories.map((rawStory) => {
          const story = translateStory(rawStory);
          const state = getStoryState(story.id);
          const solved = state.completed;
          const started = state.started;
          const completedCount = state.completedChallenges?.length || 0;
          const totalChallenges = story.challenges.length;
          const progressPercent = Math.round((completedCount / totalChallenges) * 100);

          return (
            <motion.div
              key={story.id}
              className={`case-folder-card ${solved ? "folder-solved" : started ? "folder-active" : "folder-unopened"}`}
              style={{ "--folder-accent": story.accentColor }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Manila Top Tab */}
              <div className="folder-top-tab">
                <span className="folder-serial-stamp">{story.badgeLabel || story.number}</span>
                <span className="folder-region-tag">
                  <MapPin size={12} /> {story.setting}
                </span>
              </div>

              {/* Folder Body Content */}
              <div className="folder-body-content">
                {/* Dossier Rubber Stamp */}
                <div className="dossier-stamp-wrap">
                  {solved ? (
                    <span className="rubber-stamp stamp-solved">
                      <CheckCircle2 size={11} /> CLOSED
                    </span>
                  ) : started ? (
                    <span className="rubber-stamp stamp-active">
                      ● ACTIVE
                    </span>
                  ) : (
                    <span className="rubber-stamp stamp-classified">
                      CLASSIFIED
                    </span>
                  )}
                </div>

                {/* Case Title Block */}
                <div className="case-title-block">
                  <div className="case-number-eyebrow">
                    <span>{story.number}</span>
                    <span className="difficulty-pill">{story.difficulty}</span>
                  </div>
                  <h3 className="case-headline">{story.title}</h3>
                  <p className="case-brief-text">{story.tagline || story.overview}</p>
                </div>

                {/* Persons of Interest Lineup */}
                {story.characters && story.characters.length > 0 && (
                  <div className="folder-suspects-row">
                    <span className="suspects-label">
                      <Users size={11} /> PERSONS OF INTEREST:
                    </span>
                    <div className="suspect-mini-avatars-list">
                      {story.characters.map((c) => (
                        <div
                          key={c.id}
                          className="mini-suspect-pill"
                          style={{
                            borderColor: (c.color || "#38bdf8") + "44",
                            color: c.color || "#38bdf8",
                            background: (c.color || "#38bdf8") + "12"
                          }}
                          title={`${c.name} (${c.role})`}
                        >
                          <span>{c.initials || c.name.slice(0, 2).toUpperCase()}</span>
                          <small>{c.name.split(" ")[0]}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Progress Meter */}
                <div className="folder-progress-meter">
                  <div className="meter-label-row">
                    <span>CASE PROGRESS ({completedCount}/{totalChallenges} STAGES)</span>
                    <strong>{progressPercent}%</strong>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-fill"
                      style={{
                        width: `${Math.max(progressPercent, solved ? 100 : started ? 12 : 0)}%`,
                        backgroundColor: story.accentColor || "#38bdf8"
                      }}
                    />
                  </div>
                </div>

                {/* Action Footer */}
                <div className="folder-action-footer">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--muted)", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>
                    <span>⏱ {story.estimatedTime}</span>
                    <span>·</span>
                    <span style={{ color: "var(--gold)" }}>⭐ {state.score || 0} XP</span>
                  </div>
                  <Button
                    variant="contained"
                    size="small"
                    color={solved ? "secondary" : "primary"}
                    onClick={() => handleOpenStory(story.id)}
                    endIcon={<ArrowRight size={14} />}
                    className="folder-investigate-btn"
                  >
                    {solved ? "Review Dossier" : started ? "Resume Case" : "Open Case File"}
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
