// src/components/games/TimelineReconstructionGame.jsx
import { useState } from "react";
import { Clock, ArrowUp, ArrowDown, CheckCircle2, AlertTriangle, HelpCircle, GitCommit, ShieldCheck } from "lucide-react";
import { Button } from "@mui/material";
import { SequencesLogic } from "../../logic/discreteMath";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function TimelineReconstructionGame({ challenge, onSolve, isSolved }) {
  const initialEvents = challenge.events || [];
  const strictOrders = challenge.strictOrders || []; // Array of [beforeId, afterId, explanation]

  const [events, setEvents] = useState(() => {
    if (isSolved && challenge.correctOrder) {
      return [...challenge.correctOrder];
    }
    return [...initialEvents];
  });

  const [feedback, setFeedback] = useState(null);

  const moveItem = (index, direction) => {
    if (isSolved) return;
    setFeedback(null);
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= events.length) return;

    const copy = [...events];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    setEvents(copy);
  };

  const handleValidateTimeline = () => {
    if (isSolved) return;

    // Use Discrete Mathematics Sequences & Partial Orders engine
    const result = SequencesLogic.validatePartialOrder(events, strictOrders);

    if (result.isValid) {
      setFeedback({
        type: "correct",
        message: "Timeline Reconstructed Successfully! All temporal partial orders and causality constraints are satisfied."
      });
      onSolve(true);
    } else {
      const firstViolation = result.violations[0];
      setFeedback({
        type: "incorrect",
        message: `Timeline Error: ${firstViolation.reason}`
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    if (challenge.correctOrder) {
      setEvents([...challenge.correctOrder]);
      setFeedback({
        type: "correct",
        message: "Topological Sort Applied: Events ordered according to directed acyclic graph dependencies."
      });
      onSolve(true);
    }
  };

  const proofData = {
    graphNodes: events.map((e) => e.title),
    graphEdges: strictOrders.map(([a, b]) => `${a} ≺ ${b}`),
    pathFound: events.map((e) => e.time || e.id)
  };

  return (
    <div className="mini-game-container timeline-reconstruction-game">
      {/* Instructions */}
      <div className="mini-game-instruction">
        <Clock size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || "Arrange the shuffled crime events into strict chronological order based on witness timestamps and physical evidence."}</p>
        </div>
      </div>

      {/* Events Timeline List */}
      <div className="timeline-cards-stack">
        {events.map((event, index) => {
          return (
            <div key={event.id} className={`timeline-event-card ${isSolved ? "locked" : ""}`}>
              {/* Sequence Position */}
              <div className="event-index-badge">
                <GitCommit size={14} />
                <span>STEP {index + 1}</span>
              </div>

              {/* Event Content */}
              <div className="event-main-content">
                <div className="event-time-header">
                  <span className="event-time-tag">⏱ {event.time}</span>
                  <span className="event-location-tag">📍 {event.location}</span>
                  {event.suspect && <span className="event-suspect-tag">👤 {event.suspect}</span>}
                </div>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>

              {/* Up / Down Reorder Controls */}
              {!isSolved && (
                <div className="reorder-controls-col">
                  <button
                    type="button"
                    className="reorder-arrow-btn"
                    onClick={() => moveItem(index, "up")}
                    disabled={index === 0}
                    title="Move earlier"
                    aria-label="Move earlier"
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    type="button"
                    className="reorder-arrow-btn"
                    onClick={() => moveItem(index, "down")}
                    disabled={index === events.length - 1}
                    title="Move later"
                    aria-label="Move later"
                  >
                    <ArrowDown size={16} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isSolved ? "Timeline locked and verified." : "Use arrows to re-position events in chronological order."}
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
                Auto-Sort (Poset Logic)
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<ShieldCheck size={16} />}
                onClick={handleValidateTimeline}
              >
                Verify Timeline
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
            <strong>{feedback.type === "correct" ? "Chronology Verified!" : "Sequence Conflict"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Math Ledger */}
      <DiscreteMathLedger
        mathConcept="Sequences & Partial Orders — Posets & Topological Sorting"
        formula="∀(e_a, e_b) ∈ ≺ : pos(e_a) < pos(e_b)  [Total Order Completion]"
        explanation="A sequence of crime events forms a Partially Ordered Set (Poset) under the temporal precedence relation ≺. To prove what happened, the investigator must construct a Total Order satisfying all causal dependencies without temporal cycles."
        proofData={proofData}
      />
    </div>
  );
}
