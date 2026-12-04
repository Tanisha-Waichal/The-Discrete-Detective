// src/pages/MyProgress.jsx
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Award,
  Zap,
  Target,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  MapPin
} from "lucide-react";
import { Button } from "@mui/material";
import { useGame } from "../context/GameContext";
import { STORIES } from "../data/stories";

export default function MyProgress() {
  const {
    state,
    totalScore,
    totalCompletedStories,
    totalCompletedChallenges,
    detectiveRank
  } = useGame();

  const totalChallengesPossible = STORIES.reduce((sum, s) => sum + s.challenges.length, 0);
  const overallPercent = Math.round((totalCompletedChallenges / (totalChallengesPossible || 1)) * 100);

  const detectiveSkills = [
    {
      name: "Observation & Forensic Sifting",
      desc: "Spotting concealed items and isolating decoy artifacts",
      storyId: "royal-necklace",
      accent: "#f59e0b"
    },
    {
      name: "Rangoli & Symmetry Reconstruction",
      desc: "Reconstructing symmetrical Indian motifs and spatial geometry",
      storyId: "ganpati-idol",
      accent: "#ef4444"
    },
    {
      name: "Chronology & Poset Scheduling",
      desc: "Sequencing transit and crowd timelines with partial orders",
      storyId: "mumbai-local",
      accent: "#38bdf8"
    },
    {
      name: "Forensic Trail & Shadow Tracking",
      desc: "Following optical angles and floor footprint paths",
      storyId: "haunted-haveli",
      accent: "#a855f7"
    },
    {
      name: "Acoustic & Vibration Cryptanalysis",
      desc: "Decoding frequency combinations and acoustic safe tumblers",
      storyId: "charminar-diamond",
      accent: "#06b6d4"
    },
    {
      name: "Graph Network Packet Tracing",
      desc: "Tracing hops, shortest attack vectors, and session key decryptors",
      storyId: "bengaluru-cyber",
      accent: "#10b981"
    }
  ];

  const badges = [
    {
      title: "Royal Sleuth of Rajasthan",
      desc: "Recovered the royal Navratna necklace in Mandawa",
      earned: state.stories["royal-necklace"]?.completed,
      accent: "#f59e0b"
    },
    {
      title: "Guardian of the Wada",
      desc: "Found Bappa safely in Sadashiv Peth, Pune",
      earned: state.stories["ganpati-idol"]?.completed,
      accent: "#ef4444"
    },
    {
      title: "Mumbai Local Ace",
      desc: "Retrieved Kabir's lost suitcase at Dadar Station",
      earned: state.stories["mumbai-local"]?.completed,
      accent: "#38bdf8"
    },
    {
      title: "Phantom Buster of Bhairavgarh",
      desc: "Uncovered the human clockwork illusion in the haveli",
      earned: state.stories["haunted-haveli"]?.completed,
      accent: "#a855f7"
    },
    {
      title: "Nizam's Jewel Guardian",
      desc: "Recovered the Golconda Blue Diamond in Hyderabad",
      earned: state.stories["charminar-diamond"]?.completed,
      accent: "#06b6d4"
    },
    {
      title: "Silicon City Cryptanalyst",
      desc: "Neutralized the Bengaluru cyber heist and traced server logs",
      earned: state.stories["bengaluru-cyber"]?.completed,
      accent: "#10b981"
    },
    {
      title: "Master Detective of India",
      desc: "Successfully closed all 6 Indian mystery cases",
      earned: totalCompletedStories === STORIES.length,
      accent: "#eab308"
    }
  ];

  return (
    <div className="page-stack progress-page">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">COMMAND ARCHIVES · CASEBOOK & LOG</span>
          <h1>
            My Investigation Casebook<span className="heading-period">.</span>
          </h1>
          <p>
            Track your detective rank, case completion records, investigation skills, and earned Indian detective badges.
          </p>
        </div>
        <div className="report-seal">
          <Award size={20} />
          <span>{detectiveRank}</span>
        </div>
      </div>

      {/* Aggregate Metrics Bar */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon gold">
            <Award size={22} />
          </div>
          <div>
            <span>CURRENT RANK</span>
            <strong>{detectiveRank}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon cyan">
            <Zap size={22} />
          </div>
          <div>
            <span>DETECTIVE XP</span>
            <strong>{totalScore} PTS</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Target size={22} />
          </div>
          <div>
            <span>CASES SOLVED</span>
            <strong>{totalCompletedStories} / {STORIES.length} Closed</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <ShieldCheck size={22} />
          </div>
          <div>
            <span>OVERALL PROGRESS</span>
            <strong>{overallPercent}% Complete</strong>
          </div>
        </div>
      </div>

      {/* Six Stories Progress Breakdown */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">CASE RECORDS</span>
          <h2>Independent Mystery Investigations ({STORIES.length} Cases)</h2>
        </div>
      </div>

      <div className="progress-stories-list">
        {STORIES.map((story) => {
          const sState = state.stories[story.id] || {};
          const solved = sState.completed;
          const started = sState.started;
          const completedCount = sState.completedChallenges?.length || 0;
          const totalCount = story.challenges.length;
          const percent = Math.round((completedCount / totalCount) * 100);

          return (
            <motion.div
              key={story.id}
              className={`progress-story-row ${solved ? "story-row-solved" : ""}`}
              style={{ "--row-accent": story.accentColor }}
            >
              <div className="story-row-num">{story.number}</div>

              <div className="story-row-info">
                <div className="story-row-top">
                  <strong>{story.title}</strong>
                  <span className="story-topic-inline">
                    <MapPin size={12} /> {story.setting}
                  </span>
                </div>
                <div className="story-row-track-wrap">
                  <div className="progress-track">
                    <span
                      style={{
                        width: `${percent}%`,
                        backgroundColor: story.accentColor
                      }}
                    />
                  </div>
                  <span className="percent-label">{percent}%</span>
                </div>
              </div>

              <div className="story-row-stats">
                <div className="stat-cell">
                  <small>GAMES</small>
                  <strong>{completedCount} / {totalCount}</strong>
                </div>
                <div className="stat-cell">
                  <small>XP</small>
                  <strong>{sState.score || 0} pts</strong>
                </div>
                <div className="stat-cell">
                  <small>STATUS</small>
                  <span className={`status-badge-inline ${solved ? "done" : started ? "in-progress" : "new"}`}>
                    {solved ? "Solved" : started ? "In Progress" : "Unopened"}
                  </span>
                </div>
              </div>

              <div className="story-row-action">
                <Link to={`/story/${story.id}`}>
                  <Button
                    size="small"
                    variant={solved ? "outlined" : "contained"}
                    color="primary"
                    endIcon={<ArrowRight size={14} />}
                  >
                    {solved ? "Review Dossier" : started ? "Resume Case" : "Open Dossier"}
                  </Button>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Investigative Skills Mastered */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">FIELD CAPABILITIES</span>
          <h2>Investigative Competencies Unlocked</h2>
        </div>
      </div>

      <div className="skills-grid">
        {detectiveSkills.map((skill, idx) => {
          const isUnlocked = state.stories[skill.storyId]?.completed;
          return (
            <div
              key={idx}
              className={`skill-card ${isUnlocked ? "skill-unlocked" : "skill-locked"}`}
              style={{ "--skill-accent": skill.accent }}
            >
              <div className="skill-card-top">
                <div className="skill-icon-wrap">
                  <Sparkles size={16} />
                </div>
                <span className={`skill-status-tag ${isUnlocked ? "mastered" : "locked"}`}>
                  {isUnlocked ? "Mastered" : "Locked"}
                </span>
              </div>
              <strong>{skill.name}</strong>
              <p>{skill.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Indian Detective Badges */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">HONORS & DECORATIONS</span>
          <h2>Indian Detective Badges ({badges.filter((b) => b.earned).length} / {badges.length})</h2>
        </div>
      </div>

      <div className="badges-grid">
        {badges.map((b, idx) => (
          <div
            key={idx}
            className={`badge-item-card ${b.earned ? "badge-earned" : "badge-locked"}`}
            style={{ "--badge-accent": b.accent }}
          >
            <div className="badge-ribbon">
              <Award size={26} />
            </div>
            <strong>{b.title}</strong>
            <p>{b.desc}</p>
            <span className="badge-state-label">
              {b.earned ? "Decoded & Awarded" : "Locked by Active Investigation"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
