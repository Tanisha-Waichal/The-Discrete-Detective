import { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight, FileSearch, LockKeyhole } from "lucide-react";
import { Button, TextField } from "@mui/material";
import HintPanel from "../game/HintPanel";

export default function PuzzleWorkspace({ puzzle, completed, onComplete, onAttempt, onUseHint }) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);

  const submit = () => {
    const correct = String(answer).trim().toLowerCase() === String(puzzle.answer).trim().toLowerCase();
    setFeedback(correct ? "correct" : "incorrect");
    onAttempt?.(puzzle.id, correct);
    if (correct && !completed) onComplete?.(puzzle.id, puzzle.points || 100);
  };

  const reset = () => { setAnswer(""); setFeedback(null); };

  return (
    <section className="puzzle-workspace">
      <div className="puzzle-heading">
        <div className="puzzle-index"><FileSearch size={18} /></div>
        <div><span className="eyebrow">ACTIVE CHALLENGE</span><h2>{puzzle.title}</h2></div>
        {completed && <span className="completed-pill"><CheckCircle2 size={14} /> SOLVED</span>}
      </div>
      <div className="puzzle-concept"><LockKeyhole size={15} /><span>{puzzle.concept}</span><span className="puzzle-points">+{puzzle.points} XP</span></div>
      <div className="story-excerpt"><span className="eyebrow">CASE NOTES</span><p>{puzzle.story}</p></div>
      <h3 className="puzzle-question">{puzzle.question}</h3>

      {puzzle.type === "multiple" ? (
        <div className="answer-options">
          {puzzle.options.map((option, index) => (
            <button key={option.value} className={`answer-option ${answer === option.value ? "selected" : ""}`} onClick={() => { setAnswer(option.value); setFeedback(null); }} disabled={completed}>
              <span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option.label}</span>
              <span className="option-radio">{answer === option.value ? "●" : "○"}</span>
            </button>
          ))}
        </div>
      ) : (
        <TextField fullWidth value={answer} onChange={(event) => { setAnswer(event.target.value); setFeedback(null); }} placeholder="Enter your answer…" disabled={completed} onKeyDown={(event) => event.key === "Enter" && submit()} />
      )}

      {feedback && (
        <div className={`answer-feedback ${feedback}`}>
          {feedback === "correct" ? <CheckCircle2 size={19} /> : <XCircle size={19} />}
          <div><strong>{feedback === "correct" ? "Deduction confirmed" : "That doesn't fit the evidence yet"}</strong><p>{feedback === "correct" ? puzzle.explanation : "Review the case notes or reveal a hint, then try again."}</p></div>
        </div>
      )}
      {completed && !feedback && <div className="answer-feedback correct"><CheckCircle2 size={19} /><div><strong>Challenge completed</strong><p>{puzzle.explanation}</p></div></div>}
      <HintPanel hint={puzzle.hint} onUseHint={onUseHint} />
      <div className="puzzle-actions">
        <span className="attempt-note">Your reasoning is part of the evidence.</span>
        <div className="button-row">
          {!completed && <Button variant="outlined" onClick={reset}>Reset answer</Button>}
          <Button variant="contained" endIcon={<ArrowRight size={16} />} onClick={submit} disabled={completed || !answer.trim()}>{completed ? "Solved" : "Submit deduction"}</Button>
        </div>
      </div>
    </section>
  );
}
