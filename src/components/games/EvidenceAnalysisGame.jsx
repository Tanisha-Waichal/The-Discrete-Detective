// src/components/games/EvidenceAnalysisGame.jsx
import { useState } from "react";
import { CheckCircle2, AlertTriangle, HelpCircle, FileSearch, ShieldCheck, Tag, ZoomIn } from "lucide-react";
import { Button } from "@mui/material";
import { SetTheory } from "../../logic/discreteMath";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function EvidenceAnalysisGame({ challenge, onSolve, isSolved, difficulty = "medium" }) {
  const allItems = challenge.evidencePool || [];
  const requiredIds = challenge.relevantIds || [];
  const decoyIds = challenge.decoyIds || [];

  // Filter decoys on Easy if specified
  const displayItems = difficulty === "easy" ? allItems.filter((item) => !decoyIds.includes(item.id)) : allItems;

  const [selectedIds, setSelectedIds] = useState(() => (isSolved ? [...requiredIds] : []));
  const [inspectingItem, setInspectingItem] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const toggleSelect = (item) => {
    if (isSolved) return;
    setFeedback(null);
    setSelectedIds((prev) => (prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]));
  };

  const handleValidateAnalysis = () => {
    if (isSolved) return;

    // Set Theory Evaluation
    const intersection = SetTheory.intersection(selectedIds, requiredIds);
    const falsePositives = SetTheory.intersection(selectedIds, decoyIds);
    const falseNegatives = SetTheory.difference(requiredIds, selectedIds);

    const isExactMatch = intersection.length === requiredIds.length && falsePositives.length === 0;

    if (isExactMatch) {
      setFeedback({
        type: "correct",
        message: "Forensic Analysis Complete! You isolated all genuine incriminating evidence and discarded planted decoys."
      });
      onSolve(true);
    } else {
      let msg = "Forensic analysis inconclusive. ";
      if (falsePositives.length > 0) {
        msg += "Warning: You included planted or misleading decoy evidence! Check provenance. ";
      }
      if (falseNegatives.length > 0) {
        msg += `You missed ${falseNegatives.length} critical crime scene artifacts.`;
      }
      setFeedback({
        type: "incorrect",
        message: msg
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    setSelectedIds([...requiredIds]);
    setFeedback({
      type: "correct",
      message: "Set Sieve Applied: Exact evidence set isolated according to mathematical logic."
    });
    onSolve(true);
  };

  const proofData = {
    sets: {
      "E_pool (All)": displayItems.map((i) => i.title),
      "E_relevant (Target)": displayItems.filter((i) => requiredIds.includes(i.id)).map((i) => i.title),
      "E_selected (Player)": displayItems.filter((i) => selectedIds.includes(i.id)).map((i) => i.title)
    },
    setOperation: "E_selected ∩ E_relevant",
    setResult: displayItems.filter((i) => selectedIds.includes(i.id) && requiredIds.includes(i.id)).map((i) => i.title)
  };

  return (
    <div className="mini-game-container evidence-analysis-game">
      {/* Instructions Banner */}
      <div className="mini-game-instruction">
        <FileSearch size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || "Inspect the gathered artifacts. Select ONLY genuine relevant evidence and filter out misleading decoys."}</p>
        </div>
      </div>

      {/* Evidence Grid */}
      <div className="evidence-analysis-grid">
        {displayItems.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const isDecoy = decoyIds.includes(item.id);

          return (
            <div
              key={item.id}
              className={`evidence-analysis-card ${isSelected ? "selected" : ""} ${isSolved && isSelected ? "verified" : ""}`}
              onClick={() => toggleSelect(item)}
            >
              <div className="evidence-card-top">
                <span className="evidence-badge-tag">
                  <Tag size={12} /> {item.category || "Forensic Item"}
                </span>
                <button
                  type="button"
                  className="inspect-btn-icon"
                  title="Inspect item details"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectingItem(item);
                  }}
                >
                  <ZoomIn size={14} />
                </button>
              </div>

              <div className="evidence-visual-preview">
                <span className="evidence-icon-symbol">{item.icon || "📄"}</span>
              </div>

              <div className="evidence-meta-content">
                <h4>{item.title}</h4>
                <p className="evidence-short-desc">{item.description}</p>
                <span className="provenance-tag">📍 {item.provenance || "Found at Scene"}</span>
              </div>

              <div className="evidence-select-footer">
                <div className={`checkbox-custom ${isSelected ? "checked" : ""}`}>
                  {isSelected && <CheckCircle2 size={15} />}
                </div>
                <span>{isSelected ? "Marked as Relevant" : "Click to Mark Relevant"}</span>
              </div>

              {/* Reveal Decoy on solved */}
              {isSolved && isDecoy && (
                <div className="decoy-stamp">PLANTED DECOY</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Inspect Item Modal / Popup */}
      {inspectingItem && (
        <div className="modal-backdrop-inspect" onClick={() => setInspectingItem(null)}>
          <div className="inspect-item-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🔍 Forensic Inspection: {inspectingItem.title}</h3>
              <button className="close-btn" onClick={() => setInspectingItem(null)}>✕</button>
            </div>
            <div className="modal-body-inspect">
              <div className="inspect-icon-hero">{inspectingItem.icon || "🔍"}</div>
              <div className="inspect-details">
                <p><strong>Category:</strong> {inspectingItem.category || "Physical Artifact"}</p>
                <p><strong>Location Found:</strong> {inspectingItem.provenance || "Crime Scene"}</p>
                <p><strong>Forensic Analysis:</strong> {inspectingItem.forensicNote || inspectingItem.description}</p>
                <p><strong>Chain of Custody:</strong> Logged by CID Forensics Division</p>
              </div>
            </div>
            <div className="modal-footer-inspect">
              <Button
                variant={selectedIds.includes(inspectingItem.id) ? "outlined" : "contained"}
                color="primary"
                onClick={() => {
                  toggleSelect(inspectingItem);
                  setInspectingItem(null);
                }}
              >
                {selectedIds.includes(inspectingItem.id) ? "Remove from Relevant Set" : "Add to Relevant Evidence Set"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          Selected: {selectedIds.length} of {displayItems.length} items marked as relevant.
        </span>

        <div className="button-row">
          {!isSolved && (
            <>
              <Button
                variant="outlined"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleAutoSolve}
              >
                Auto-Sieve (Logic Proof)
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<ShieldCheck size={16} />}
                onClick={handleValidateAnalysis}
                disabled={selectedIds.length === 0}
              >
                Validate Evidence Set
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          {feedback.type === "correct" ? <CheckCircle2 size={22} /> : <AlertTriangle size={22} />}
          <div>
            <strong>{feedback.type === "correct" ? "Analysis Validated!" : "Analysis Incomplete"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Mathematics Ledger */}
      <DiscreteMathLedger
        mathConcept="Set Theory — Set Difference & Intersection"
        formula="E_selected ⊆ E_relevant  ∧  (E_selected ∩ E_decoy = ∅)"
        explanation="In criminal forensics, the set of collected evidence E must equal the relevant evidence set while excluding the decoy set. Using relative complements (E_relevant \ E_selected), we verify that all essential crime artifacts have been accounted for."
        proofData={proofData}
      />
    </div>
  );
}
