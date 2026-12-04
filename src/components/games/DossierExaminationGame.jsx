// src/components/games/DossierExaminationGame.jsx
import { useState } from "react";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  FileSearch,
  Check
} from "lucide-react";
import { Button } from "@mui/material";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function DossierExaminationGame({ challenge, onSolve, isSolved, difficulty = "medium" }) {
  const documents = challenge.documents || [];
  const requiredFindings = challenge.requiredFindings || [];
  const [activeTab, setActiveTab] = useState(0);
  const [bookmarkedFindings, setBookmarkedFindings] = useState(() => (isSolved ? [...requiredFindings] : []));
  const [feedback, setFeedback] = useState(null);

  const toggleBookmark = (findingId) => {
    if (isSolved) return;
    setFeedback(null);
    setBookmarkedFindings((prev) =>
      prev.includes(findingId) ? prev.filter((id) => id !== findingId) : [...prev, findingId]
    );
  };

  const handleValidateDossier = () => {
    if (isSolved) return;

    const collectedRequired = requiredFindings.filter((id) => bookmarkedFindings.includes(id));
    const allFound = collectedRequired.length === requiredFindings.length;
    const extraCount = bookmarkedFindings.length - collectedRequired.length;

    if (allFound) {
      setFeedback({
        type: "correct",
        message: "Dossier Examination Complete! You identified all critical forensic leads and established the preliminary investigation basis."
      });
      onSolve(true);
    } else {
      const missingCount = requiredFindings.length - collectedRequired.length;
      let msg = `Incomplete dossier audit. You have identified ${collectedRequired.length} of ${requiredFindings.length} critical evidentiary facts (${missingCount} remaining). `;
      if (extraCount > 0) {
        msg += `Notice: ${extraCount} selected observation(s) are routine administrative notes, not actionable clues. `;
      }
      msg += `Examine all document tabs carefully.`;
      setFeedback({
        type: "incorrect",
        message: msg
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    setBookmarkedFindings([...requiredFindings]);
    setFeedback({
      type: "correct",
      message: "Set Identification Applied: All primary evidentiary findings logged into the investigation vault."
    });
    onSolve(true);
  };

  const currentDoc = documents[activeTab] || documents[0];

  const proofData = {
    sets: {
      "F_total (Findings Available)": documents.flatMap((d) => d.findings).map((f) => f.title),
      "F_target (Critical Evidence)": documents.flatMap((d) => d.findings).filter((f) => requiredFindings.includes(f.id)).map((f) => f.title),
      "F_marked (Player Selection)": documents.flatMap((d) => d.findings).filter((f) => bookmarkedFindings.includes(f.id)).map((f) => f.title)
    },
    setOperation: "F_marked ∩ F_target",
    setResult: documents.flatMap((d) => d.findings).filter((f) => bookmarkedFindings.includes(f.id) && requiredFindings.includes(f.id)).map((f) => f.title)
  };

  return (
    <div className="mini-game-container dossier-examination-game">
      {/* Header Banner */}
      <div className="mini-game-instruction">
        <FileSearch size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>
            {challenge.instruction ||
              "Examine official police logs, forensic lab findings, and access records. Click to bookmark critical actionable clues."}
          </p>
        </div>
      </div>

      {/* Document Tab Navigation */}
      <div className="dossier-tabs-strip">
        {documents.map((doc, idx) => {
          const docFindings = doc.findings || [];
          const markedInDoc = docFindings.filter((f) => bookmarkedFindings.includes(f.id)).length;
          const targetInDoc = docFindings.filter((f) => requiredFindings.includes(f.id)).length;

          return (
            <button
              key={doc.id}
              type="button"
              className={`dossier-tab-btn ${activeTab === idx ? "active" : ""}`}
              onClick={() => {
                setActiveTab(idx);
              }}
            >
              <FileText size={15} />
              <span className="doc-tab-label">{doc.title}</span>
              {markedInDoc > 0 && (
                <span className="doc-finding-badge">
                  {markedInDoc}/{targetInDoc > 0 ? targetInDoc : docFindings.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Document Viewer */}
      {currentDoc && (
        <div className="dossier-paper-container">
          <div className="dossier-paper-header">
            <div className="dossier-stamp-tag">{currentDoc.classification || "CONFIDENTIAL // OFFICIAL RECORD"}</div>
            <div className="dossier-ref-strip">
              <span>DOC REF: {currentDoc.referenceNumber || "DOC-001"}</span>
              <span>DATE/TIME: {currentDoc.timestamp || "21:30 HRS"}</span>
              <span>AUTHORITY: {currentDoc.authority || "Crime Investigation Branch"}</span>
            </div>
            <h3 className="dossier-doc-heading">{currentDoc.title}</h3>
            <p className="dossier-doc-summary">{currentDoc.summary}</p>
          </div>

          <div className="dossier-paper-body">
            <div className="dossier-narrative-text">
              {currentDoc.bodyParagraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Actionable Findings in this Document */}
            <div className="dossier-findings-section">
              <span className="findings-section-eyebrow">
                IDENTIFIED INCIDENT OBSERVATIONS (CLICK TO BOOKMARK AS CRUCIAL EVIDENCE):
              </span>
              <div className="findings-cards-grid">
                {currentDoc.findings?.map((finding) => {
                  const isBookmarked = bookmarkedFindings.includes(finding.id);
                  const isCrucial = requiredFindings.includes(finding.id);

                  return (
                    <div
                      key={finding.id}
                      className={`finding-card ${isBookmarked ? "bookmarked" : ""} ${isSolved && isCrucial ? "verified-clue" : ""}`}
                      onClick={() => toggleBookmark(finding.id)}
                    >
                      <div className="finding-card-header">
                        <div className="finding-check-box">
                          {isBookmarked ? <Check size={14} /> : null}
                        </div>
                        <strong className="finding-title">{finding.title}</strong>
                        <span className="finding-category-tag">{finding.category || "Observation"}</span>
                      </div>
                      <p className="finding-description">{finding.detail}</p>
                      {finding.discreteConcept && (
                        <div className="finding-concept-tag">
                          <span>{finding.discreteConcept}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress & Verification Bar */}
      <div className="dossier-audit-bar">
        <div className="audit-counter">
          <span>CRITICAL EVIDENCE BOOKMARKED:</span>
          <strong>
            {requiredFindings.filter((id) => bookmarkedFindings.includes(id)).length} / {requiredFindings.length}
          </strong>
        </div>

        <div className="audit-actions-row">
          <Button
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleValidateDossier}
            disabled={isSolved || bookmarkedFindings.length === 0}
            startIcon={<CheckCircle2 size={16} />}
            className="dossier-validate-btn"
          >
            {isSolved ? "Evidence Verified" : "Verify Bookmarked Evidence"}
          </Button>

          {difficulty === "easy" && !isSolved && (
            <Button
              variant="outlined"
              color="secondary"
              size="small"
              onClick={handleAutoSolve}
              startIcon={<HelpCircle size={15} />}
              className="dossier-auto-solve-btn"
            >
              Set Sieve Auto-Mark
            </Button>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className={`mini-game-feedback-banner ${feedback.type}`}>
          {feedback.type === "correct" ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          <div>
            <strong>{feedback.type === "correct" ? "Forensic Dossier Verified" : "Investigation Discrepancy"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Mathematics Ledger */}
      <DiscreteMathLedger
        title="Discrete Mathematics: Set Partition & Sieve Theory"
        concept="Attribute Filtering & Subset Extraction (F_marked ⊆ F_total)"
        proofData={proofData}
        difficulty={difficulty}
      />
    </div>
  );
}
