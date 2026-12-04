// src/components/games/ArrangeCluesGame.jsx
import { useState } from "react";
import { CheckCircle2, RotateCcw, HelpCircle, ArrowLeftRight, Clock } from "lucide-react";
import { Button } from "@mui/material";

export default function ArrangeCluesGame({ challenge, onSolve, isSolved }) {
  const [items, setItems] = useState(challenge.initialItems || []);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const swapItems = (idx) => {
    if (isSolved) return;
    setFeedback(null);

    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      const next = [...items];
      const temp = next[selectedIdx];
      next[selectedIdx] = next[idx];
      next[idx] = temp;
      setItems(next);
      setSelectedIdx(null);

      // Check if correctly arranged
      const isCorrect = next.every((item, i) => item.correctPos === i);
      if (isCorrect) {
        setFeedback({
          type: "correct",
          message: "Great job! The chronological timeline is in perfect order! The sequence of events is clear."
        });
        onSolve(true);
      }
    }
  };

  const handleReset = () => {
    if (isSolved) return;
    setItems(challenge.initialItems || []);
    setSelectedIdx(null);
    setFeedback(null);
  };

  const handleHelpSolve = () => {
    const sorted = [...items].sort((a, b) => a.correctPos - b.correctPos);
    setItems(sorted);
    setSelectedIdx(null);
    setFeedback({
      type: "correct",
      message: "Timeline assembled in chronological order!"
    });
    onSolve(true);
  };

  const isComplete = isSolved || items.every((item, i) => item.correctPos === i);

  return (
    <div className="mini-game-container arrange-clues-game">
      <div className="mini-game-instruction">
        <ArrowLeftRight size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      <div className="arrange-helper-banner">
        <Clock size={16} />
        <span>Click on any two cards to swap their positions into chronological order (Earliest to Latest):</span>
      </div>

      {/* Scattered Cards Timeline Grid */}
      <div className="timeline-cards-grid">
        {items.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          const isPosCorrect = isComplete || item.correctPos === idx;

          return (
            <div
              key={item.id}
              className={`timeline-card ${isSelected ? "card-selected" : ""} ${isPosCorrect ? "pos-correct" : ""}`}
              onClick={() => swapItems(idx)}
              title="Click to select and swap"
            >
              <div className="card-step-badge">STEP {idx + 1}</div>
              <div className="card-timestamp">{item.time}</div>
              <p className="card-label-text">{item.label}</p>
              <span className="card-swap-prompt">
                {isSelected ? "Selected for swap" : "Click to swap"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isComplete
            ? "Timeline sequence confirmed!"
            : selectedIdx !== null
            ? "Now click another card to swap."
            : "Click a card to begin swapping."}
        </span>

        <div className="button-row">
          {!isComplete && (
            <>
              <Button
                variant="outlined"
                size="small"
                startIcon={<RotateCcw size={14} />}
                onClick={handleReset}
              >
                Reset Order
              </Button>
              <Button
                variant="text"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleHelpSolve}
              >
                Help Me Arrange
              </Button>
            </>
          )}
        </div>
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Timeline Assembled!" : "Keep Trying"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
