// src/pages/Landing.jsx
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Fingerprint,
  ArrowRight,
  Shield,
  MapPin,
  LogIn,
  UserPlus,
  ArrowUpRight,
  ScanSearch,
  Network
} from "lucide-react";
import { Button } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import AmbientSoundToggle from "../components/audio/AmbientSoundToggle";
import { STORIES } from "../data/stories";

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing-page">
      {/* Landing Top Navigation */}
      <nav className="landing-nav">
        <div className="landing-brand">
          <div className="brand-mark">
            <Fingerprint size={22} />
          </div>
          <div>
            <span>
              THE DISCRETE <b>DETECTIVE</b>
            </span>
          </div>
        </div>

        <span className="landing-edition">INTERACTIVE INVESTIGATION · VOL. 01</span>

        <div className="landing-nav-actions" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <AmbientSoundToggle />

          {isAuthenticated ? (
            <Link to="/dashboard" className="landing-nav-link">
              Command Center <ArrowUpRight size={16} />
            </Link>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Link to="/login">
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<LogIn size={14} />}
                  sx={{
                    borderColor: "rgba(151, 171, 204, 0.25)",
                    color: "#cbd5e1",
                    textTransform: "none",
                    fontSize: "12px",
                    fontWeight: 600,
                    borderRadius: "8px"
                  }}
                >
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  startIcon={<UserPlus size={14} />}
                  sx={{
                    textTransform: "none",
                    fontSize: "12px",
                    fontWeight: 700,
                    borderRadius: "8px"
                  }}
                >
                  Register Badge
                </Button>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="live-dot" /> ACTIVE INVESTIGATION ARCHIVE · CASE FILE #001 OPEN
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Every clue has<br />
            a <em>logical</em> answer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            A royal necklace vanishes from a locked suite. Conflicting alibis cloud the truth.
            Examine forensic dossiers, cross-reference evidence sets, interrogate suspects, and
            reconstruct crime timelines using the formal power of discrete mathematics.
          </motion.p>

          <div className="hero-actions">
            <Link
              to={isAuthenticated ? "/story/royal-necklace" : "/login"}
              className="primary-link"
            >
              Begin investigation <ArrowRight size={16} />
            </Link>
            <Link
              to={isAuthenticated ? "/dashboard" : "/login"}
              className="secondary-link"
            >
              {isAuthenticated ? "View command center" : "Sign in to casebook"}
            </Link>
          </div>

          <div className="hero-proof">
            <div className="proof-avatars">
              <span>AS</span>
              <span>MB</span>
              <span>RR</span>
              <span>VK</span>
            </div>
            <div>
              <strong>Multiple persons of interest</strong>
              <small>6 distinct cases · 6 discrete math disciplines</small>
            </div>
          </div>
        </div>

        {/* Hero Visual Art Dossier Graphic */}
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-fingerprint">
            <Fingerprint size={150} strokeWidth={0.75} />
          </div>
          <div className="floating-note note-one">
            <span className="note-pin" />
            <small>EXHIBIT 01</small>
            <strong>Contradictory alibi</strong>
            <span>PROPOSITIONAL LOGIC / REFUTED</span>
          </div>
          <div className="floating-note note-two">
            <span className="note-pin gold" />
            <small>EVIDENCE SET SIEVE</small>
            <strong>E_relevant ∩ E_scene</strong>
            <span>SET THEORY / ISOLATED</span>
          </div>
          <div className="art-stamp">
            MANDAWA<br />
            <b>CASE RJ-101</b>
          </div>
          <div className="art-bottom">
            <span>FIELD INTELLIGENCE SYSTEM</span>
            <span>27°59' N / 75°09' E</span>
          </div>
        </motion.div>
      </section>

      {/* Six Expanded Cases Archive Section */}
      <section className="landing-bottom" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="bottom-heading">
          <span className="eyebrow">ACTIVE INVESTIGATION ARCHIVES</span>
          <h2>Six Distinct Mystery Dossiers</h2>
          <p style={{ color: "var(--muted)", fontSize: "13px", marginTop: "6px" }}>
            Each case features forensic crime scenes, suspect interrogations, timeline reconstruction, and logical deduction.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "18px",
            marginTop: "32px"
          }}
        >
          {STORIES.map((story) => (
            <div
              key={story.id}
              style={{
                background: "rgba(18, 26, 43, 0.7)",
                border: "1px solid rgba(151, 171, 204, 0.15)",
                borderRadius: "14px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                position: "relative",
                transition: "all 0.2s ease"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ font: "9px 'DM Mono', monospace", color: "var(--cyan)", letterSpacing: "0.1em" }}>
                  {story.number}
                </span>
                <span style={{ font: "9px 'DM Mono', monospace", color: "var(--muted)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <MapPin size={11} /> {story.setting}
                </span>
              </div>

              <h3 style={{ font: "700 16px 'Space Grotesk', sans-serif", margin: 0, color: "#edf2fb" }}>
                {story.title}
              </h3>

              <p style={{ color: "#94a3b8", fontSize: "12px", lineHeight: "1.6", margin: 0, flex: 1 }}>
                {story.tagline || story.overview?.slice(0, 120) + "..."}
              </p>

              <div style={{ display: "flex", gap: "12px", fontSize: "11px", color: "var(--muted)", paddingTop: "8px", borderTop: "1px solid rgba(151,171,204,0.1)" }}>
                <span>🎯 {story.challenges.length} Stages</span>
                <span>⏱ {story.estimatedTime}</span>
                <span>⭐ {story.difficulty}</span>
              </div>

              <Link
                to={isAuthenticated ? `/story/${story.id}` : "/login"}
                style={{
                  marginTop: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "9px 14px",
                  borderRadius: "8px",
                  background: "rgba(82, 215, 232, 0.08)",
                  border: "1px solid rgba(82, 215, 232, 0.2)",
                  color: "var(--cyan)",
                  fontSize: "11px",
                  fontWeight: 700,
                  transition: "all 0.2s ease"
                }}
              >
                Inspect Case File <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Investigation Features Section */}
      <section className="landing-bottom">
        <div className="bottom-heading">
          <span className="eyebrow">YOUR INVESTIGATION BEGINS HERE</span>
          <h2>
            Think like a detective.<br />
            <em>Reason like a mathematician.</em>
          </h2>
        </div>
        <div className="landing-features">
          <div>
            <Shield />
            <strong>Evidence-Led Dossiers</strong>
            <p>Every solved forensic challenge uncovers an unrefuted piece of the case.</p>
          </div>
          <div>
            <ScanSearch />
            <strong>Six Disciplines</strong>
            <p>Set theory, graph networks, propositional logic, relations, and sequence ordering.</p>
          </div>
          <div>
            <Network />
            <strong>One Connected Mystery</strong>
            <p>Follow the evidence trail from the crime scene to the final judicial accusation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
