// src/components/games/MissingPatternGame.jsx
import { useState } from "react";
import { CheckCircle2, Sparkles, HelpCircle } from "lucide-react";
import { Button } from "@mui/material";

export default function MissingPatternGame({ challenge, onSolve, isSolved }) {
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleSelect = (option) => {
    if (isSolved) return;
    setSelectedId(option.id);

    if (option.isCorrect) {
      setFeedback({
        type: "correct",
        message: "Amazing! The rangoli pattern is complete. Notice how the lotus petals lead right along the corridor!"
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "Almost there! That motif doesn't quite match the symmetry. Look for the golden lotus petal."
      });
      onSolve(false);
    }
  };

  const handleHelp = () => {
    const correctOpt = challenge.options.find((o) => o.isCorrect);
    if (correctOpt) {
      handleSelect(correctOpt);
    }
  };

  return (
    <div className="mini-game-container missing-pattern-game">
      <div className="mini-game-instruction">
        <Sparkles size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      {/* Rangoli / Pattern Display Board */}
      <div className="pattern-canvas-board">
        <div className="pattern-frame">
          <div className="rangoli-grid">
            <div className="rangoli-quadrant quad-tl">
              <span className="rangoli-symbol">🪷</span>
              <small>Quadrant 1 (Top-Left)</small>
            </div>
            <div className="rangoli-quadrant quad-tr">
              <span className="rangoli-symbol">🪷</span>
              <small>Quadrant 2 (Top-Right)</small>
            </div>
            <div className="rangoli-quadrant quad-bl">
              <span className="rangoli-symbol">🪷</span>
              <small>Quadrant 3 (Bottom-Left)</small>
            </div>
            <div className={`rangoli-quadrant quad-br ${isSolved || selectedId === "p1" || selectedId === "r1" ? "restored" : "missing"}`}>
              {isSolved || selectedId === "p1" || selectedId === "r1" ? (
                <>
                  <span className="rangoli-symbol restored-symbol">
                    {challenge.options.find((o) => o.isCorrect)?.symbol || "🪷"}
                  </span>
                  <small className="restored-tag">✓ Restored</small>
                </>
              ) : (
                <div className="missing-slot-placeholder">
                  <span className="question-mark">?</span>
                  <small>Missing Quadrant</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Options Selection */}
      <div className="pattern-options-area">
        <span className="options-title">SELECT THE MATCHING RANGOLI TILE:</span>
        <div className="pattern-tiles-grid">
          {challenge.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`pattern-tile-btn ${isSelected ? "selected" : ""} ${isSolved && opt.isCorrect ? "target-tile" : ""}`}
                onClick={() => handleSelect(opt)}
                disabled={isSolved}
              >
                <span className="tile-symbol">{opt.symbol}</span>
                <span className="tile-label">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action / Help Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isSolved
            ? "Rangoli pattern fully restored!"
            : "Click on the tile that restores perfect symmetry to the pattern."}
        </span>

        {!isSolved && (
          <Button
            variant="text"
            size="small"
            color="inherit"
            startIcon={<HelpCircle size={14} />}
            onClick={handleHelp}
          >
            Help Me Solve
          </Button>
        )}
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Pattern Solved!" : "Try Again"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
