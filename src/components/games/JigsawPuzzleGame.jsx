// src/components/games/JigsawPuzzleGame.jsx
import { useState } from "react";
import { CheckCircle2, RotateCcw, HelpCircle, Puzzle } from "lucide-react";
import { Button } from "@mui/material";

export default function JigsawPuzzleGame({ challenge, onSolve, isSolved }) {
  const [pieces, setPieces] = useState(challenge.initialPieces || []);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const swapPieces = (idx) => {
    if (isSolved) return;
    setFeedback(null);

    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      const next = [...pieces];
      const temp = next[selectedIdx];
      next[selectedIdx] = next[idx];
      next[idx] = temp;
      setPieces(next);
      setSelectedIdx(null);

      const isComplete = next.every((p, i) => p.correctPos === i);
      if (isComplete) {
        setFeedback({
          type: "correct",
          message: "Puzzle Complete! All torn fragments have been seamlessly reconstructed!"
        });
        onSolve(true);
      }
    }
  };

  const handleReset = () => {
    if (isSolved) return;
    setPieces(challenge.initialPieces || []);
    setSelectedIdx(null);
    setFeedback(null);
  };

  const handleHelpSolve = () => {
    const sorted = [...pieces].sort((a, b) => a.correctPos - b.correctPos);
    setPieces(sorted);
    setSelectedIdx(null);
    setFeedback({
      type: "correct",
      message: "Pieces assembled into complete document!"
    });
    onSolve(true);
  };

  const isComplete = isSolved || pieces.every((p, i) => p.correctPos === i);

  return (
    <div className="mini-game-container jigsaw-puzzle-game">
      <div className="mini-game-instruction">
        <Puzzle size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      <div className="jigsaw-instruction-bar">
        <span>Click on any two torn fragments to swap their positions into the reconstructed order:</span>
      </div>

      {/* Jigsaw Pieces Grid */}
      <div className={`jigsaw-pieces-stack ${isComplete ? "jigsaw-solved" : ""}`}>
        {pieces.map((piece, idx) => {
          const isSelected = selectedIdx === idx;
          const isPosCorrect = isComplete || piece.correctPos === idx;

          return (
            <div
              key={piece.id}
              className={`jigsaw-fragment ${isSelected ? "fragment-selected" : ""} ${isPosCorrect ? "fragment-correct" : ""}`}
              onClick={() => swapPieces(idx)}
              title="Click to swap fragment"
            >
              <div className="fragment-slot-num">SECTION {idx + 1}</div>
              <p className="fragment-text">{piece.label}</p>
              <span className="fragment-status">
                {isComplete ? "✓ Locked" : isSelected ? "Selected to swap" : "Click to swap"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isComplete
            ? "Document successfully reconstructed!"
            : selectedIdx !== null
            ? "Now click another piece to swap positions."
            : "Click a fragment to select."}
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
                Reset Pieces
              </Button>
              <Button
                variant="text"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleHelpSolve}
              >
                Assemble Document
              </Button>
            </>
          )}
        </div>
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Reconstruction Complete!" : "Try Swapping Pieces"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
