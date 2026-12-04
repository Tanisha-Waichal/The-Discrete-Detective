// src/components/games/SuspectInterrogationGame.jsx
import { useState } from "react";
import { MessageSquare, CheckCircle2, AlertTriangle, HelpCircle, ShieldAlert } from "lucide-react";
import { Button } from "@mui/material";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function SuspectInterrogationGame({ challenge, onSolve, isSolved }) {
  const suspects = challenge.suspects || [];
  const targetSuspectId = challenge.targetSuspectId;
  const contradictoryStatementId = challenge.contradictoryStatementId;

  const [activeSuspectId, setActiveSuspectId] = useState(suspects[0]?.id || "");
  const [askedQuestions, setAskedQuestions] = useState({}); // suspectId -> Array<questionId>
  const [selectedStatementId, setSelectedStatementId] = useState(null);
  const [selectedEvidenceClue, setSelectedEvidenceClue] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const activeSuspect = suspects.find((s) => s.id === activeSuspectId) || suspects[0] || {};
  const activeQuestions = activeSuspect.questions || [];
  const activeStatements = activeSuspect.statementsOnRecord || activeSuspect.statements || [];
  const availableClues = challenge.availableEvidenceClues || [
    { id: "item-bill", title: "Catering Crate Staging Log #04", icon: "📋" },
    { id: "item-wax", title: "Paraffin Wax Shavings", icon: "🕯️" },
    { id: "item-cufflink", title: "Silver Monogrammed Cufflink", icon: "✨" },
    { id: "item-fiber", title: "Saffron Velvet Fabric Fiber", icon: "🧵" }
  ];

  const handleAskQuestion = (suspectId, question) => {
    setAskedQuestions((prev) => {
      const existing = prev[suspectId] || [];
      if (existing.includes(question.id)) return prev;
      return { ...prev, [suspectId]: [...existing, question.id] };
    });
  };

  const handleVerifyContradiction = () => {
    if (isSolved) return;

    if (!selectedStatementId || !selectedEvidenceClue) {
      setFeedback({
        type: "incorrect",
        message: "Select both a suspect's deposition statement and the conflicting physical evidence clue."
      });
      return;
    }

    const isTargetSuspect = activeSuspect.id === targetSuspectId;
    const isTargetStatement = selectedStatementId === contradictoryStatementId;
    const isTargetEvidence = selectedEvidenceClue === challenge.targetEvidenceId;

    if (isTargetSuspect && isTargetStatement && isTargetEvidence) {
      setFeedback({
        type: "correct",
        message: `Contradiction Proven! ${activeSuspect.name}'s statement directly contradicts the physical evidence. Their alibi has collapsed!`
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "No logical contradiction between this statement and the selected evidence. In propositional logic, P and Q must assert mutually exclusive truths (P ∧ ¬P)."
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    setActiveSuspectId(targetSuspectId);
    setSelectedStatementId(contradictoryStatementId);
    setSelectedEvidenceClue(challenge.targetEvidenceId);
    setFeedback({
      type: "correct",
      message: "Logic Resolution Refutation Applied: Contradiction isolated mathematically (P ∧ ¬P ⊢ ⊥)."
    });
    onSolve(true);
  };

  const proofData = {
    truthTable: {
      headers: ["Proposition P (Statement Claim)", "Proposition Q (Physical Evidence)", "P ∧ Q (Simultaneous Truth)", "Validity"],
      rows: [
        { values: [true, false, false, "Contradiction (False)"] },
        { values: [false, true, false, "Contradiction (False)"] },
        { values: [true, true, false, "⊥ (Absurdity - Cannot Coexist)"], highlight: true }
      ]
    }
  };

  return (
    <div className="mini-game-container suspect-interrogation-game">
      {/* Instructions */}
      <div className="mini-game-instruction">
        <MessageSquare size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || "Interrogate suspects, reveal contradictory depositions, and connect a false statement with physical evidence."}</p>
        </div>
      </div>

      {/* Suspect Selector Tabs */}
      <div className="suspect-tabs-row">
        {suspects.map((suspect) => {
          const isActive = suspect.id === activeSuspectId;
          const questionsAskedCount = (askedQuestions[suspect.id] || []).length;

          return (
            <button
              key={suspect.id}
              type="button"
              className={`suspect-interrogation-tab ${isActive ? "active" : ""}`}
              onClick={() => {
                setActiveSuspectId(suspect.id);
                setSelectedStatementId(null);
                setFeedback(null);
              }}
            >
              <div className="tab-avatar-circle" style={{ borderColor: suspect.color || "#f59e0b" }}>
                <span>{suspect.initials || suspect.name.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className="tab-info">
                <strong>{suspect.name}</strong>
                <span>{suspect.role}</span>
              </div>
              {questionsAskedCount > 0 && <span className="interrogation-badge">{questionsAskedCount} Asked</span>}
            </button>
          );
        })}
      </div>

      {/* Interrogation Workspace */}
      {activeSuspect && (
        <div className="interrogation-stage-panel">
          {/* Suspect Profile Header */}
          <div className="suspect-stage-header">
            <div>
              <h3>{activeSuspect.name}</h3>
              <span className="suspect-role-sub">
                {activeSuspect.role} · Initial Alibi: "{activeSuspect.initialAlibi || activeSuspect.background || "Stationed in Haveli premises"}"
              </span>
            </div>
            <span className="personality-chip">Trait: {activeSuspect.personality || "Guarded"}</span>
          </div>

          {/* Question Options */}
          <div className="interrogation-questions-block">
            <h4>Select Interrogation Angle:</h4>
            <div className="question-buttons-grid">
              {activeQuestions.map((q) => {
                const isAsked = (askedQuestions[activeSuspect.id] || []).includes(q.id);
                const qPrompt = q.questionText || q.prompt || "Question suspect on timeline";
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`question-prompt-btn ${isAsked ? "asked" : ""}`}
                    onClick={() => handleAskQuestion(activeSuspect.id, q)}
                  >
                    <span>💬 {qPrompt}</span>
                    {isAsked ? <span className="asked-check">✓ Answered</span> : <span className="ask-action">Ask ➔</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Deposition Statements Revealed */}
          <div className="statements-revealed-block">
            <h4>Deposition Statements on Record (Click statement to challenge):</h4>
            <div className="statements-list">
              {activeStatements.map((stmt, idx) => {
                const isSelected = selectedStatementId === stmt.id;
                const statementBody = stmt.statementText || stmt.text || "";
                const propVar = stmt.variable || `P${idx + 1}`;
                const propTime = stmt.claimedTime || "Incident Window";
                return (
                  <div
                    key={stmt.id}
                    className={`statement-quote-card ${isSelected ? "selected" : ""} ${isSolved && stmt.id === contradictoryStatementId ? "flagged-lie" : ""}`}
                    onClick={() => setSelectedStatementId(stmt.id)}
                  >
                    <div className="quote-header">
                      <span className="quote-var-tag">Proposition [{propVar}]</span>
                      <span className="time-quote-tag">⏱ {propTime}</span>
                    </div>
                    <p>"{statementBody}"</p>
                    <div className="quote-status">
                      {isSelected ? "Selected for Contradiction Cross-Examination" : "Click to select this statement"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Physical Evidence Cross-Examination Clue Picker */}
          <div className="evidence-clue-cross-examination">
            <h4>Compare Against Physical Evidence from Crime Scene:</h4>
            <div className="clue-picker-row">
              {availableClues.map((clue) => {
                const isSelected = selectedEvidenceClue === clue.id;
                return (
                  <button
                    key={clue.id}
                    type="button"
                    className={`clue-comparison-chip ${isSelected ? "selected" : ""}`}
                    onClick={() => setSelectedEvidenceClue(clue.id)}
                  >
                    <span className="clue-icon-mini">{clue.icon || "🔍"}</span>
                    <span>{clue.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {selectedStatementId && selectedEvidenceClue
            ? "Ready to test propositional contradiction!"
            : "Select 1 statement above and 1 evidence clue to test contradiction."}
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
                Auto-Refute (Logic Proof)
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<ShieldAlert size={16} />}
                onClick={handleVerifyContradiction}
                disabled={!selectedStatementId || !selectedEvidenceClue}
              >
                Assert Contradiction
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
            <strong>{feedback.type === "correct" ? "Alibi Disproven!" : "No Contradiction"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Mathematics Ledger */}
      <DiscreteMathLedger
        mathConcept="Propositional Logic — Contradiction & Resolution (P ∧ ¬P ⊢ ⊥)"
        formula="Statement(P) ∧ PhysicalEvidence(¬P) ⟹ Contradiction (Absurdity)"
        explanation="In legal and philosophical propositional logic, two propositions that state P and ¬P simultaneously cannot both be true under the Law of Non-Contradiction. When physical evidence establishes ¬P, the suspect's claim P is proven false."
        proofData={proofData}
      />
    </div>
  );
}
