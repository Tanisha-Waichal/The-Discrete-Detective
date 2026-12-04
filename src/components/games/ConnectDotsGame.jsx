// src/components/games/ConnectDotsGame.jsx
import { useState } from "react";
import { CheckCircle2, Sparkles, HelpCircle } from "lucide-react";
import { Button } from "@mui/material";

export default function ConnectDotsGame({ challenge, onSolve, isSolved }) {
  const dots = challenge.dots || [];
  const [connectedCount, setConnectedCount] = useState(isSolved ? dots.length : 0);
  const [feedback, setFeedback] = useState(null);

  const handleDotClick = (dot) => {
    if (isSolved) return;

    if (dot.id === connectedCount + 1) {
      const next = connectedCount + 1;
      setConnectedCount(next);

      if (next >= dots.length) {
        setFeedback({
          type: "correct",
          message: "Constellation Cipher Solved! The glowing lines reveal the heritage crest of the haveli!"
        });
        onSolve(true);
      }
    } else if (dot.id <= connectedCount) {
      // Already connected
    } else {
      setFeedback({
        type: "incorrect",
        message: `Connect in sequence! Click Dot ${connectedCount + 1} next.`
      });
    }
  };

  const handleHelpSolve = () => {
    setConnectedCount(dots.length);
    setFeedback({
      type: "correct",
      message: "Secret emblem constellation complete!"
    });
    onSolve(true);
  };

  const isComplete = isSolved || connectedCount >= dots.length;

  return (
    <div className="mini-game-container connect-dots-game">
      <div className="mini-game-instruction">
        <Sparkles size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      <div className="dots-instruction-bar">
        <span>Click the glowing dots in numbered order (1 → 2 → 3 → 4 → 5 → 6) to reveal the crest:</span>
      </div>

      {/* SVG Interactive Constellation Board */}
      <div className="constellation-board">
        <svg viewBox="0 0 100 100" className="constellation-svg">
          {/* Background Grid */}
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="1" strokeDasharray="2,2" />

          {/* Drawn Connected Lines */}
          {dots.slice(0, connectedCount).map((dot, i) => {
            if (i === 0) return null;
            const prev = dots[i - 1];
            return (
              <line
                key={`line-${i}`}
                x1={prev.x}
                y1={prev.y}
                x2={dot.x}
                y2={dot.y}
                stroke="#a855f7"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="glowing-drawn-line"
              />
            );
          })}

          {/* Closing line if complete */}
          {isComplete && dots.length > 2 && (
            <line
              x1={dots[dots.length - 1].x}
              y1={dots[dots.length - 1].y}
              x2={dots[0].x}
              y2={dots[0].y}
              stroke="#a855f7"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="glowing-drawn-line"
            />
          )}

          {/* Glowing Crest Symbol Center (Revealed upon finish) */}
          {isComplete && (
            <text x="50" y="54" fill="#f59e0b" fontSize="16" textAnchor="middle" className="revealed-crest-symbol">
              ⚜
            </text>
          )}

          {/* Clickable Dots */}
          {dots.map((dot) => {
            const isDotConnected = isComplete || dot.id <= connectedCount;
            const isNext = dot.id === connectedCount + 1;

            return (
              <g
                key={dot.id}
                onClick={() => handleDotClick(dot)}
                className={`constellation-dot-group ${isDotConnected ? "connected" : ""} ${isNext ? "next-target" : ""}`}
                style={{ cursor: isComplete ? "default" : "pointer" }}
              >
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r={isNext ? 5 : 4}
                  fill={isDotConnected ? "#a855f7" : "#1e1b4b"}
                  stroke={isNext ? "#f59e0b" : "#a855f7"}
                  strokeWidth={isNext ? "1.8" : "1"}
                  className={isNext ? "pulse-dot" : ""}
                />
                <text
                  x={dot.x}
                  y={dot.y - 6}
                  fill="#f1f5f9"
                  fontSize="4"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {dot.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isComplete
            ? "Secret emblem fully illuminated!"
            : `Click Dot ${connectedCount + 1} to connect next line.`}
        </span>

        {!isComplete && (
          <Button
            variant="text"
            size="small"
            color="inherit"
            startIcon={<HelpCircle size={14} />}
            onClick={handleHelpSolve}
          >
            Auto-Connect All
          </Button>
        )}
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Secret Emblem Revealed!" : "Click in Sequence"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
