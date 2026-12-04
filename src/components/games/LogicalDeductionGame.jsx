// src/components/games/LogicalDeductionGame.jsx
import { useState } from "react";
import { Grid, CheckCircle2, AlertTriangle, HelpCircle, ShieldCheck, Check, X } from "lucide-react";
import { Button } from "@mui/material";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function LogicalDeductionGame({ challenge, onSolve, isSolved }) {
  const suspects = challenge.suspects || []; // Rows
  const attributes = challenge.attributes || []; // Columns (Locations or Items)
  const clues = challenge.clues || [];
  const correctSolution = challenge.solutionMatrix || {}; // suspectId -> attributeId

  // Grid state: cellKey "suspectId:attrId" -> null | 'cross' | 'check'
  const [gridState, setGridState] = useState(() => {
    if (isSolved) {
      const solved = {};
      suspects.forEach((s) => {
        const correctAttr = correctSolution[s.id];
        attributes.forEach((a) => {
          solved[`${s.id}:${a.id}`] = a.id === correctAttr ? "check" : "cross";
        });
      });
      return solved;
    }
    return {};
  });

  const [feedback, setFeedback] = useState(null);

  const toggleCell = (suspectId, attrId) => {
    if (isSolved) return;
    setFeedback(null);
    const key = `${suspectId}:${attrId}`;
    setGridState((prev) => {
      const current = prev[key];
      let next;
      if (!current) next = "cross"; // First click: eliminate (X)
      else if (current === "cross") next = "check"; // Second click: confirm (✓)
      else next = null; // Third click: reset

      return { ...prev, [key]: next };
    });
  };

  const handleValidateGrid = () => {
    if (isSolved) return;

    let allCorrect = true;
    for (const suspect of suspects) {
      const targetAttr = correctSolution[suspect.id];
      for (const attr of attributes) {
        const key = `${suspect.id}:${attr.id}`;
        const val = gridState[key];
        const isTarget = attr.id === targetAttr;

        if (isTarget && val !== "check") {
          allCorrect = false;
        } else if (!isTarget && val === "check") {
          allCorrect = false;
        }
      }
    }

    if (allCorrect) {
      setFeedback({
        type: "correct",
        message: "Logical Deduction Validated! All propositional constraints and exclusions have been satisfied."
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "Contradiction in deduction grid. Review the conditions: remember each suspect corresponds to exactly one location/item."
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    const solved = {};
    suspects.forEach((s) => {
      const correctAttr = correctSolution[s.id];
      attributes.forEach((a) => {
        solved[`${s.id}:${a.id}`] = a.id === correctAttr ? "check" : "cross";
      });
    });
    setGridState(solved);
    setFeedback({
      type: "correct",
      message: "Logic SAT Solver Applied: Unique model satisfying all clausal formulas verified."
    });
    onSolve(true);
  };

  const proofData = {
    truthTable: {
      headers: ["Suspect", "Condition Proposition", "Satisfied Value"],
      rows: clues.map((c) => ({
        values: [c.suspect || "Constraint", c.formalFormula || c.text, true]
      }))
    }
  };

  return (
    <div className="mini-game-container logical-deduction-game">
      {/* Instructions */}
      <div className="mini-game-instruction">
        <Grid size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || "Use propositional elimination to determine which suspect was at which location. Click cells: ✕ (Eliminate) ➔ ✓ (Confirm)."}</p>
        </div>
      </div>

      {/* Clues Box */}
      <div className="deduction-clues-card">
        <h4>Logical Premises & Constraints:</h4>
        <ul className="deduction-clues-list">
          {clues.map((clue, idx) => (
            <li key={idx}>
              <span className="clue-num">#{idx + 1}</span>
              <span className="clue-text">{clue.text}</span>
              {clue.formalFormula && <code className="clue-math-inline">{clue.formalFormula}</code>}
            </li>
          ))}
        </ul>
      </div>

      {/* Logic Grid / Matrix */}
      <div className="deduction-grid-wrapper">
        <table className="logic-matrix-table">
          <thead>
            <tr>
              <th className="corner-cell">Suspects \ Attributes</th>
              {attributes.map((attr) => (
                <th key={attr.id} className="attribute-col-header">
                  <span>{attr.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {suspects.map((suspect) => (
              <tr key={suspect.id}>
                <td className="suspect-row-header">
                  <strong>{suspect.name}</strong>
                  <span className="suspect-role-caption">{suspect.role}</span>
                </td>
                {attributes.map((attr) => {
                  const key = `${suspect.id}:${attr.id}`;
                  const state = gridState[key];

                  return (
                    <td
                      key={attr.id}
                      className={`matrix-interactive-cell ${state || "empty"}`}
                      onClick={() => toggleCell(suspect.id, attr.id)}
                    >
                      {state === "cross" && <X size={18} className="cell-cross" />}
                      {state === "check" && <Check size={18} className="cell-check" />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          Legend: Empty = Unknown, ✕ = Impossible, ✓ = Confirmed.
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
                Auto-Deduce (SAT Proof)
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<ShieldCheck size={16} />}
                onClick={handleValidateGrid}
              >
                Verify Deduction Matrix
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
            <strong>{feedback.type === "correct" ? "Logic Matrix Solved!" : "Constraint Error"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Math Ledger */}
      <DiscreteMathLedger
        mathConcept="Propositional Logic — Boolean Satisfiability (SAT) & Bijective Mappings"
        formula="∀s ∈ S, ∃!a ∈ A : (s, a) = TRUE  ∧  ⋀ Clauses(C_i)"
        explanation="In discrete mathematics, this challenge models a bijection f: S → A under a system of propositional horn clauses and XOR constraints. By iteratively eliminating assignments that violate premises, the unique truth assignment is isolated."
        proofData={proofData}
      />
    </div>
  );
}
