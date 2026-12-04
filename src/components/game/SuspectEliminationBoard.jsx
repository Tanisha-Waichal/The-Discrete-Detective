// src/components/game/SuspectEliminationBoard.jsx
import { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  FolderOpen,
  Scale
} from "lucide-react";
import { Button } from "@mui/material";

export default function SuspectEliminationBoard({ story, collectedEvidence = [] }) {
  const suspects = story.characters || [];
  const correctCulpritId =
    story.conclusion?.correctSuspectId ||
    story.conclusion?.options?.find((o) => o.isCorrect)?.id;

  // Track eliminated suspects: suspectId -> { eliminated: boolean, reason: string }
  const [eliminatedMap, setEliminatedMap] = useState({});
  const [selectedSuspectId, setSelectedSuspectId] = useState(suspects[0]?.id || null);
  const [selectedEvidenceForAlibi, setSelectedEvidenceForAlibi] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const activeSuspect = suspects.find((s) => s.id === selectedSuspectId);
  const totalSuspects = suspects.length;
  const eliminatedCount = Object.values(eliminatedMap).filter((e) => e.eliminated).length;

  const handleTestElimination = () => {
    if (!activeSuspect || !selectedEvidenceForAlibi) {
      setFeedback({
        type: "incorrect",
        message: "Select a piece of collected evidence from your vault that corroborates this suspect's innocence."
      });
      return;
    }

    const evidenceObj = collectedEvidence.find((e) => e.id === selectedEvidenceForAlibi);

    // If suspect is the real culprit, they CANNOT be exonerated!
    if (activeSuspect.id === correctCulpritId) {
      setFeedback({
        type: "incorrect",
        title: "ALIBI REFUTED — LOGICAL CONTRADICTION!",
        message: `Forensic clue "${evidenceObj?.title || "Physical Evidence"}" directly contradicts ${activeSuspect.name}'s claims! In discrete propositional logic, (P ∧ ¬P ⊢ ⊥). This suspect has no alibi and remains your PRIME SUSPECT.`
      });
      return;
    }

    // Suspect is truly innocent
    const alibiReason =
      activeSuspect.exonerationProof ||
      `Corroborated by forensic clue "${evidenceObj?.title || "Physical Evidence"}": ${activeSuspect.name}'s whereabouts at the time of the crime are verified.`;

    setEliminatedMap((prev) => ({
      ...prev,
      [activeSuspect.id]: { eliminated: true, reason: alibiReason }
    }));

    setFeedback({
      type: "correct",
      title: "ALIBI VERIFIED & CORROBORATED!",
      message: `${activeSuspect.name} has been verified innocent and exonerated from the suspect list based on forensic evidence.`
    });
    setSelectedEvidenceForAlibi(null);
  };

  return (
    <div className="suspect-elimination-board corkboard-theme">
      {/* Corkboard Header */}
      <div className="corkboard-header-bar">
        <div className="corkboard-title-group">
          <div className="corkboard-badge-icon">
            <Scale size={24} />
          </div>
          <div>
            <span className="eyebrow">POLICE LINEUP & ALIBI TRIAGE ARCHIVE</span>
            <h3 className="corkboard-title">Suspect Cross-Examination & Elimination Board</h3>
            <p className="corkboard-subtitle">
              Inspect witness statements against collected evidence. Cross-examine suspects to prove their innocence until only the true culprit remains.
            </p>
          </div>
        </div>

        <div className="triage-status-pill">
          <span className="status-label">LINEUP STATUS:</span>
          <strong>{eliminatedCount} / {totalSuspects - 1} Innocents Exonerated</strong>
        </div>
      </div>

      {/* Suspect Dossier Cards Corkboard Grid */}
      <div className="elimination-suspects-grid">
        {suspects.map((suspect) => {
          const isEliminated = Boolean(eliminatedMap[suspect.id]?.eliminated);
          const isSelected = selectedSuspectId === suspect.id;
          const isPrimeSuspect =
            !isEliminated &&
            eliminatedCount >= totalSuspects - 1 &&
            suspect.id === correctCulpritId;

          return (
            <div
              key={suspect.id}
              className={`suspect-dossier-card ${isEliminated ? "card-exonerated" : ""} ${isSelected ? "card-selected" : ""} ${isPrimeSuspect ? "card-prime-target" : ""}`}
              onClick={() => {
                setSelectedSuspectId(suspect.id);
                setFeedback(null);
              }}
            >
              {/* Brass Pushpin Decor */}
              <div className="card-pushpin" />

              {/* Rubber Stamp Status */}
              <div className="card-stamp-container">
                {isEliminated ? (
                  <div className="rubber-stamp stamp-exonerated">
                    <ShieldCheck size={14} /> EXONERATED · INNOCENT
                  </div>
                ) : isPrimeSuspect ? (
                  <div className="rubber-stamp stamp-prime-suspect">
                    <ShieldAlert size={14} /> PRIME SUSPECT · NO ALIBI
                  </div>
                ) : (
                  <div className="rubber-stamp stamp-under-investigation">
                    <span>UNDER INVESTIGATION</span>
                  </div>
                )}
              </div>

              {/* Suspect Head & Identity */}
              <div className="suspect-card-head">
                <div
                  className="suspect-avatar-badge"
                  style={{
                    borderColor: suspect.color || "#f59e0b",
                    backgroundColor: (suspect.color || "#f59e0b") + "22",
                    color: suspect.color || "#f59e0b"
                  }}
                >
                  <span>{suspect.initials || suspect.name.slice(0, 2).toUpperCase()}</span>
                </div>
                <div className="suspect-meta-info">
                  <h4 className="suspect-name-display">{suspect.name}</h4>
                  <span className="suspect-role-badge">{suspect.role}</span>
                </div>
              </div>

              {/* Official Recorded Alibi Deposition */}
              <div className="suspect-deposition-box">
                <span className="deposition-label">RECORDED WITNESS DEPOSITION:</span>
                <p className="deposition-text">"{suspect.statement}"</p>
              </div>

              {/* Exoneration Proof (When Cleared) */}
              {isEliminated && (
                <div className="exoneration-proof-banner">
                  <ShieldCheck size={16} className="proof-icon" />
                  <div>
                    <strong>VERIFIED ALIBI:</strong>
                    <p>{eliminatedMap[suspect.id]?.reason}</p>
                  </div>
                </div>
              )}

              {/* Card Footer / Selector */}
              <div className="card-select-footer">
                {!isEliminated ? (
                  <Button
                    size="small"
                    variant={isSelected ? "contained" : "outlined"}
                    color="primary"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSuspectId(suspect.id);
                      setFeedback(null);
                    }}
                    className="select-cross-exam-btn"
                  >
                    {isSelected ? "Active in Cross-Examination" : "Select to Cross-Examine"}
                  </Button>
                ) : (
                  <span className="cleared-indicator">
                    ✓ Cleared by CID Forensics
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Alibi Cross-Examination Console */}
      {activeSuspect && !eliminatedMap[activeSuspect.id]?.eliminated && (
        <div className="alibi-cross-exam-console">
          <div className="console-header-row">
            <UserCheck size={20} className="console-icon" />
            <div>
              <h4>Cross-Examining Deposition of {activeSuspect.name}</h4>
              <p>
                Present verified physical evidence from your vault that confirms their whereabouts or refutes their claims.
              </p>
            </div>
          </div>

          <div className="console-claim-summary">
            <span className="claim-tag">SUSPECT CLAIMS:</span>
            <em>"{activeSuspect.statement}"</em>
          </div>

          <div className="evidence-vault-selector-zone">
            <span className="zone-label">
              <FolderOpen size={14} /> SELECT EVIDENCE ITEM TO TEST ALIBI:
            </span>

            {collectedEvidence.length === 0 ? (
              <div className="no-clues-alert">
                <AlertTriangle size={16} />
                <span>No physical clues collected yet! Solve the forensic mini-games above to gather evidence.</span>
              </div>
            ) : (
              <div className="clues-selector-chips-grid">
                {collectedEvidence.map((clue) => {
                  const isSelected = selectedEvidenceForAlibi === clue.id;
                  return (
                    <button
                      key={clue.id}
                      type="button"
                      className={`evidence-pick-pill ${isSelected ? "selected" : ""}`}
                      onClick={() => {
                        setSelectedEvidenceForAlibi(clue.id);
                        setFeedback(null);
                      }}
                    >
                      <span className="clue-icon-tag">🔍</span>
                      <div className="clue-pick-text">
                        <strong>{clue.title}</strong>
                        <small>{clue.category || "Forensic Clue"}</small>
                      </div>
                      {isSelected && <span className="pick-check">✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="console-action-row">
            <Button
              variant="contained"
              color="primary"
              size="medium"
              onClick={handleTestElimination}
              disabled={!selectedEvidenceForAlibi}
              startIcon={<ShieldCheck size={17} />}
              className="verify-alibi-button"
            >
              Verify Alibi with Selected Evidence
            </Button>
          </div>
        </div>
      )}

      {/* Real-time Feedback Banner */}
      {feedback && (
        <div className={`triage-feedback-banner ${feedback.type}`}>
          <div className="feedback-icon-wrap">
            {feedback.type === "correct" ? <CheckCircle2 size={24} /> : <AlertTriangle size={24} />}
          </div>
          <div className="feedback-copy">
            <strong>{feedback.title || (feedback.type === "correct" ? "Alibi Verified!" : "Verification Failed")}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
