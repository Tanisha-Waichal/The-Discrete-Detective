// src/components/games/UnlockSecretBoxGame.jsx
import { useState } from "react";
import { CheckCircle2, Lock, Unlock, ChevronUp, ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { Button } from "@mui/material";

export default function UnlockSecretBoxGame({ challenge, onSolve, isSolved }) {
  const dials = challenge.dials || [];

  const [currentIndices, setCurrentIndices] = useState(() => {
    if (isSolved) {
      return dials.map((dial) => {
        const found = dial.options.indexOf(dial.correct);
        return found >= 0 ? found : 0;
      });
    }
    return dials.map(() => 0);
  });

  const [feedback, setFeedback] = useState(() =>
    isSolved
      ? {
          type: "correct",
          message: "Secret drawer unlocked! The compartment is open."
        }
      : null
  );

  // If solved from props, show the solved combination
  const effectiveIndices = isSolved
    ? dials.map((dial) => {
        const found = dial.options.indexOf(dial.correct);
        return found >= 0 ? found : 0;
      })
    : currentIndices;

  const isDialsMatched =
    dials.length > 0 &&
    dials.every((dial, i) => {
      const idx = effectiveIndices[i] || 0;
      return dial.options[idx] === dial.correct;
    });

  const isUnlocked = isSolved || isDialsMatched || feedback?.type === "correct";

  const cycleDial = (dialIdx, direction) => {
    if (isSolved || feedback?.type === "correct") return;
    setFeedback(null);

    const next = [...currentIndices];
    const opts = dials[dialIdx].options;
    if (direction === "up") {
      next[dialIdx] = (next[dialIdx] + 1) % opts.length;
    } else {
      next[dialIdx] = (next[dialIdx] - 1 + opts.length) % opts.length;
    }
    setCurrentIndices(next);

    // If this move completes the combination, trigger solve immediately
    const allMatched = dials.every((dial, i) => {
      const idx = next[i] || 0;
      return dial.options[idx] === dial.correct;
    });

    if (allMatched) {
      setFeedback({
        type: "correct",
        message: "Click! The brass lock snaps open! The secret drawer unlocks smoothly."
      });
      onSolve(true);
    }
  };

  const handleTestUnlock = () => {
    if (isSolved || feedback?.type === "correct") return;

    const isCorrect = dials.every((dial, i) => {
      const selected = dial.options[currentIndices[i] || 0];
      return selected === dial.correct;
    });

    if (isCorrect) {
      setFeedback({
        type: "correct",
        message: "Click! The brass lock snaps open! The secret drawer unlocks smoothly."
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "The latch won't budge. Adjust the dials to match the visual clues."
      });
      onSolve(false);
    }
  };

  const handleHelpSolve = () => {
    const solvedIndices = dials.map((dial) => {
      const found = dial.options.indexOf(dial.correct);
      return found >= 0 ? found : 0;
    });
    setCurrentIndices(solvedIndices);
    setFeedback({
      type: "correct",
      message: "Dials aligned! The secret lock is open!"
    });
    onSolve(true);
  };

  return (
    <div className="mini-game-container unlock-secret-box-game">
      <div className="mini-game-instruction">
        {isUnlocked ? (
          <Unlock size={20} className="mini-game-icon unlocked-gold" />
        ) : (
          <Lock size={20} className="mini-game-icon" />
        )}
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      {/* Secret Box Visual Lock Frame */}
      <div className={`secret-box-board ${isUnlocked ? "box-open" : "box-closed"}`}>
        <div className="lock-crest-header">
          <span className="crest-title">ANTIQUE BRASS TUMBLER LOCK</span>
          <span className="lock-status-badge">
            {isUnlocked ? "🔓 UNLOCKED" : "🔒 LOCKED"}
          </span>
        </div>

        {/* Dials Row */}
        <div className="lock-dials-row">
          {dials.map((dial, dialIdx) => {
            const activeVal = dial.options[effectiveIndices[dialIdx] || 0];
            const isMatch = isUnlocked || activeVal === dial.correct;

            return (
              <div key={dial.id} className="dial-column">
                <button
                  type="button"
                  className="dial-arrow-btn"
                  onClick={() => cycleDial(dialIdx, "up")}
                  disabled={isUnlocked}
                  aria-label="Previous symbol"
                >
                  <ChevronUp size={18} />
                </button>

                <div className={`dial-display-cylinder ${isMatch ? "dial-correct" : ""}`}>
                  <span className="dial-symbol-text">{activeVal}</span>
                </div>

                <button
                  type="button"
                  className="dial-arrow-btn"
                  onClick={() => cycleDial(dialIdx, "down")}
                  disabled={isUnlocked}
                  aria-label="Next symbol"
                >
                  <ChevronDown size={18} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isUnlocked
            ? "Secret compartment successfully opened! Proceed to the final verdict."
            : "Use the arrows above and below each dial to cycle symbols."}
        </span>

        <div className="button-row">
          {!isUnlocked ? (
            <>
              <Button
                variant="outlined"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleHelpSolve}
              >
                Auto-Unlock
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleTestUnlock}
              >
                Turn Brass Latch
              </Button>
            </>
          ) : (
            <div className="unlocked-indicator-pill">
              <Sparkles size={16} />
              <span>Lock Open — Clue Retrieved!</span>
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Unlocked!" : "Locked"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
