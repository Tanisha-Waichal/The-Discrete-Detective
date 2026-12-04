// src/pages/EvidenceVault.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FolderOpen,
  ShieldCheck,
  Search,
  ArrowRight
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { stories } from "../data/stories";
import EvidenceCard from "../components/game/EvidenceCard";

export default function EvidenceVault() {
  const { allCollectedEvidence, state } = useGame();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredEvidence =
    activeFilter === "all"
      ? allCollectedEvidence
      : allCollectedEvidence.filter((item) => item.storyId === activeFilter);

  const getStoryClueCount = (sId) => {
    return state.stories[sId]?.collectedEvidence?.length || 0;
  };

  return (
    <div className="page-stack evidence-vault-page">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">CENTRAL FORENSIC EVIDENCE VAULT</span>
          <h1>
            Evidence Vault<span className="heading-period">.</span>
          </h1>
          <p>
            Secure physical and photographic evidence collected across all active Indian mystery investigations.
          </p>
        </div>
        <div className="vault-counter">
          <FolderOpen size={18} />
          <strong>{allCollectedEvidence.length}</strong>
          <span>CLUES VERIFIED</span>
        </div>
      </div>

      {/* Chain of Custody Banner */}
      <div className="vault-banner">
        <ShieldCheck size={20} />
        <div>
          <strong>Verified Evidence Chain of Custody</strong>
          <p>
            Artifacts from each case are logged into isolated evidence lockers to prevent cross-contamination.
          </p>
        </div>
      </div>

      {/* Case Filter Tabs */}
      <div className="vault-filter-tabs">
        <button
          type="button"
          className={`vault-filter-chip ${activeFilter === "all" ? "selected" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All Cases ({allCollectedEvidence.length})
        </button>

        {stories.map((story) => {
          const count = getStoryClueCount(story.id);
          return (
            <button
              key={story.id}
              type="button"
              className={`vault-filter-chip ${activeFilter === story.id ? "selected" : ""}`}
              onClick={() => setActiveFilter(story.id)}
            >
              <span
                className="chip-dot"
                style={{ backgroundColor: story.accentColor }}
              />
              {story.number}: {story.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Evidence Cards Grid */}
      {filteredEvidence.length > 0 ? (
        <div className="evidence-grid">
          {filteredEvidence.map((item, index) => {
            const storyObj = stories.find((s) => s.id === item.storyId);
            return (
              <div key={item.id} className="vault-evidence-card-wrapper">
                <div className="card-story-badge">
                  <span
                    className="case-accent-dot"
                    style={{ backgroundColor: storyObj?.accentColor || "#f59e0b" }}
                  />
                  <span>{storyObj?.title || "Case Clue"}</span>
                </div>
                <EvidenceCard evidence={item} index={index} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <Search size={28} />
          </div>
          <h2>No Evidence Logged in This Locker</h2>
          <p>
            {activeFilter === "all"
              ? "You haven't unlocked any clues yet. Select an investigation on the dashboard and solve mini-games to collect verified evidence."
              : `No clues have been unlocked yet for this specific case. Open the investigation to start collecting forensic evidence.`}
          </p>
          <Link
            to={activeFilter === "all" ? "/dashboard" : `/story/${activeFilter}`}
            className="primary-link"
          >
            Investigate Now <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Detective's Vault Note */}
      <div className="vault-note">
        <span className="eyebrow">CHIEF INVESTIGATOR'S DIRECTIVE</span>
        <p>
          Examine each collected evidence item carefully. From torn tickets to duplicate brass keys, every piece fits together to solve the final mystery!
        </p>
      </div>
    </div>
  );
}
