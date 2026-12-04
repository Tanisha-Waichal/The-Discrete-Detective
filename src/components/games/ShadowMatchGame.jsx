// src/components/games/ShadowMatchGame.jsx
import { useState } from "react";
import { CheckCircle2, Sparkles, HelpCircle } from "lucide-react";
import { Button } from "@mui/material";

export default function ShadowMatchGame({ challenge, onSolve, isSolved }) {
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleSelect = (opt) => {
    if (isSolved) return;
    setSelectedId(opt.id);

    if (opt.isCorrect) {
      setFeedback({
        type: "correct",
        message: "Match Confirmed! That silhouette perfectly matches the physical evidence found at the scene!"
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "That silhouette doesn't match the contours. Look closely at the outline shape."
      });
      onSolve(false);
    }
  };

  const handleHelp = () => {
    const correct = challenge.options.find((o) => o.isCorrect);
    if (correct) handleSelect(correct);
  };

  return (
    <div className="mini-game-container shadow-match-game">
      <div className="mini-game-instruction">
        <Sparkles size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      {/* Target Clue Display */}
      <div className="target-shadow-banner">
        <div className="target-silhouette-box">
          <span className="mystery-shadow-icon">
            {challenge.options.find((o) => o.isCorrect)?.symbol || "🏺"}
          </span>
          <span className="silhouette-caption">TARGET SILHOUETTE CLUE</span>
        </div>
      </div>

      <div className="options-stack">
        <span className="options-title">SELECT THE MATCHING ITEM OR TREAD:</span>
        <div className="shadow-options-grid">
          {challenge.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`shadow-option-card ${isSelected ? "selected" : ""} ${isSolved && opt.isCorrect ? "target-correct" : ""}`}
                onClick={() => handleSelect(opt)}
                disabled={isSolved}
              >
                <span className="shadow-opt-symbol">{opt.symbol}</span>
                <span className="shadow-opt-label">{opt.label}</span>
                <span className="shadow-opt-radio">{isSelected ? "●" : "○"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="game-action-bar">
        <span className="status-hint">
          {isSolved
            ? "Silhouette successfully matched with physical evidence!"
            : "Click on the matching silhouette."}
        </span>

        {!isSolved && (
          <Button
            variant="text"
            size="small"
            color="inherit"
            startIcon={<HelpCircle size={14} />}
            onClick={handleHelp}
          >
            Show Solution
          </Button>
        )}
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Match Confirmed!" : "Try Again"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
