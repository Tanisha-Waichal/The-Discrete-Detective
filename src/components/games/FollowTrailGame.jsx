// src/components/games/FollowTrailGame.jsx
import { useState } from "react";
import { CheckCircle2, Footprints, HelpCircle } from "lucide-react";
import { Button } from "@mui/material";

export default function FollowTrailGame({ challenge, onSolve, isSolved }) {
  const steps = challenge.trailSteps || [];
  const [visitedStep, setVisitedStep] = useState(isSolved ? steps.length : 0);
  const [feedback, setFeedback] = useState(null);

  const handleStepClick = (step) => {
    if (isSolved) return;

    if (step.stepNumber === visitedStep + 1) {
      const next = visitedStep + 1;
      setVisitedStep(next);

      if (next >= steps.length) {
        setFeedback({
          type: "correct",
          message: "Trail Complete! You followed the exact footsteps to the secret destination!"
        });
        onSolve(true);
      }
    } else if (step.stepNumber <= visitedStep) {
      // Already visited
    } else {
      setFeedback({
        type: "incorrect",
        message: `Follow the footsteps in order! Click Step ${visitedStep + 1} next.`
      });
    }
  };

  const handleHelpSolve = () => {
    setVisitedStep(steps.length);
    setFeedback({
      type: "correct",
      message: "Trail successfully traced to destination!"
    });
    onSolve(true);
  };

  const isComplete = isSolved || visitedStep >= steps.length;

  return (
    <div className="mini-game-container follow-trail-game">
      <div className="mini-game-instruction">
        <Footprints size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      <div className="trail-instruction-bar">
        <span>Click the waypoints along the trail in sequence (1 to {steps.length}):</span>
      </div>

      {/* Interactive Trail Map */}
      <div className="trail-map-board">
        <div className="trail-steps-flex">
          {steps.map((step, idx) => {
            const isReached = isComplete || step.stepNumber <= visitedStep;
            const isNext = step.stepNumber === visitedStep + 1;

            return (
              <div key={step.id} className="trail-node-wrapper">
                <button
                  type="button"
                  className={`trail-step-circle ${isReached ? "reached" : ""} ${isNext ? "next-active" : ""}`}
                  onClick={() => handleStepClick(step)}
                  disabled={isComplete}
                >
                  <span className="step-num">{isReached ? "✓" : step.stepNumber}</span>
                  <Footprints size={18} className="step-foot-icon" />
                </button>
                <span className="trail-step-name">{step.name}</span>

                {idx < steps.length - 1 && (
                  <div className={`trail-connecting-line ${isReached && visitedStep > step.stepNumber ? "line-active" : ""}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isComplete
            ? "Trail tracking finished!"
            : `Click Step ${visitedStep + 1} to continue tracing.`}
        </span>

        {!isComplete && (
          <Button
            variant="text"
            size="small"
            color="inherit"
            startIcon={<HelpCircle size={14} />}
            onClick={handleHelpSolve}
          >
            Auto Trace Trail
          </Button>
        )}
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Trail Complete!" : "Step Mismatch"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
