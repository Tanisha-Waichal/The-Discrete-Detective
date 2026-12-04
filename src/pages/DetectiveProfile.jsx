// src/pages/DetectiveProfile.jsx
import { useState } from "react";
import {
  Fingerprint,
  Award,
  Shield,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  Calendar,
  Building,
  LogOut,
  UserCheck,
  Mail
} from "lucide-react";
import { Button } from "@mui/material";
import { useGame } from "../context/GameContext";
import { useAuth } from "../context/AuthContext";
import { STORIES } from "../data/stories";

export default function DetectiveProfile() {
  const {
    state,
    totalScore,
    totalCompletedStories,
    allCollectedEvidence,
    detectiveRank,
    resetAllProgress,
    resetStory
  } = useGame();
  const { user, logout } = useAuth();

  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);

  const handleResetAll = () => {
    resetAllProgress();
    setConfirmResetAll(false);
    setResetMessage("All case files, scores, and evidence have been reset to initial state.");
    setTimeout(() => setResetMessage(null), 4000);
  };

  const handleResetSingle = (storyId, storyTitle) => {
    if (window.confirm(`Reset all progress for "${storyTitle}"? This cannot be undone.`)) {
      resetStory(storyId);
      setResetMessage(`Progress for "${storyTitle}" has been reset.`);
      setTimeout(() => setResetMessage(null), 4000);
    }
  };

  return (
    <div className="page-stack profile-page">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">INVESTIGATOR DOSSIER · SERVICE RECORD</span>
          <h1>
            Detective Profile<span className="heading-period">.</span>
          </h1>
          <p>
            Official credentials, service records, and investigative achievements across India.
          </p>
        </div>
        <div className="report-seal">
          <Fingerprint size={20} />
          <span>BADGE #{user?.badgeNumber || "INV-507"} · VERIFIED</span>
        </div>
      </div>

      {resetMessage && (
        <div className="answer-feedback correct">
          <CheckCircle2 size={18} />
          <div>
            <strong>Action Recorded</strong>
            <p>{resetMessage}</p>
          </div>
        </div>
      )}

      {/* Agent Identity Card */}
      <section className="panel agent-dossier-card">
        <div className="agent-badge-visual">
          <div className="agent-large-avatar">
            <Fingerprint size={48} />
          </div>
          <span className="agent-security-clearance">FIELD INVESTIGATOR</span>
        </div>

        <div className="agent-dossier-details">
          <div className="dossier-header-row">
            <div>
              <span className="eyebrow">ACTIVE INVESTIGATOR</span>
              <h2>{user?.username || state.agent?.name || "Lead Detective"}</h2>
            </div>
            <div className="rank-stamp">{detectiveRank}</div>
          </div>

          <div className="agent-attributes-grid">
            <div className="attr-cell">
              <span className="attr-label">
                <Shield size={13} /> BADGE NUMBER
              </span>
              <strong className="attr-value">{user?.badgeNumber || state.agent?.badgeNumber || "INV-507"}</strong>
            </div>

            <div className="attr-cell">
              <span className="attr-label">
                <Mail size={13} /> AGENT EMAIL
              </span>
              <strong className="attr-value">{user?.email || "detective@discrete.gov"}</strong>
            </div>

            <div className="attr-cell">
              <span className="attr-label">
                <Building size={13} /> JURISDICTION
              </span>
              <strong className="attr-value">Central Investigative Bureau</strong>
            </div>

            <div className="attr-cell">
              <span className="attr-label">
                <Calendar size={13} /> FIELD STATUS
              </span>
              <strong className="attr-value">
                <UserCheck size={13} style={{ display: "inline", marginRight: "4px", color: "#10b981" }} />
                Authenticated Session
              </strong>
            </div>
          </div>

          <div className="profile-account-actions">
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              startIcon={<LogOut size={14} />}
              onClick={logout}
              className="profile-logout-btn"
            >
              Sign Out of Account
            </Button>
          </div>
        </div>
      </section>

      {/* Career Metrics Breakdown */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon gold">
            <Award size={20} />
          </div>
          <div>
            <span>CURRENT RANK</span>
            <strong>{detectiveRank}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon cyan">
            <Fingerprint size={20} />
          </div>
          <div>
            <span>TOTAL XP EARNED</span>
            <strong>{totalScore} PTS</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span>CASES CLOSED</span>
            <strong>{totalCompletedStories} / {STORIES.length} Solved</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <FolderOpen size={20} />
          </div>
          <div>
            <span>EVIDENCE LOGGED</span>
            <strong>{allCollectedEvidence.length} items</strong>
          </div>
        </div>
      </div>

      {/* Case Management & Replay Controls */}
      <section className="panel case-management-panel">
        <div className="panel-title-row">
          <RotateCcw size={20} className="panel-icon" />
          <div>
            <span className="eyebrow">CASEBOOK REPLAY & DATA RESET</span>
            <h2>Investigation Dossier Management ({STORIES.length} Cases)</h2>
          </div>
        </div>
        <p className="panel-desc">
          You can individually reset any case to replay its story and mini-games from the beginning, or reset your entire detective profile.
        </p>

        <div className="individual-reset-grid">
          {STORIES.map((item) => {
            const isStarted = state.stories[item.id]?.started;
            const isDone = state.stories[item.id]?.completed;
            return (
              <div key={item.id} className="case-reset-card">
                <div>
                  <strong>{item.title}</strong>
                  <small>
                    {isDone
                      ? "Status: Solved ✓"
                      : isStarted
                      ? "Status: In Progress"
                      : "Status: Not Started"}
                  </small>
                </div>
                <Button
                  size="small"
                  variant="outlined"
                  color="inherit"
                  disabled={!isStarted}
                  onClick={() => handleResetSingle(item.id, item.title)}
                >
                  Reset Case
                </Button>
              </div>
            );
          })}
        </div>

        <div className="danger-zone-box">
          <div className="danger-text">
            <AlertTriangle size={20} className="danger-icon" />
            <div>
              <strong>Complete Casebook Wipe</strong>
              <p>Permanently reset all progress, evidence, clues, and scores across all {STORIES.length} Indian cases.</p>
            </div>
          </div>

          {!confirmResetAll ? (
            <Button
              variant="outlined"
              color="error"
              onClick={() => setConfirmResetAll(true)}
            >
              Reset All Progress
            </Button>
          ) : (
            <div className="confirm-row">
              <span className="confirm-warning">Are you sure?</span>
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={handleResetAll}
              >
                Yes, Reset All
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                onClick={() => setConfirmResetAll(false)}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
