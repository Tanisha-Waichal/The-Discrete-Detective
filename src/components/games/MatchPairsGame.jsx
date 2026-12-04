// src/components/games/MatchPairsGame.jsx
import { useState } from "react";
import { CheckCircle2, RotateCcw, HelpCircle, Layers } from "lucide-react";
import { Button } from "@mui/material";

export default function MatchPairsGame({ challenge, onSolve, isSolved }) {
  const cards = challenge.cards || [];
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(isSolved ? cards.map((c) => c.pairId) : []);
  const [moves, setMoves] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const handleCardClick = (card, idx) => {
    if (isSolved) return;
    if (flippedCards.length >= 2) return;
    if (flippedCards.some((f) => f.idx === idx)) return;
    if (matchedPairs.includes(card.pairId)) return;

    const newFlipped = [...flippedCards, { ...card, idx }];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = newFlipped;

      if (first.pairId === second.pairId) {
        // Matched!
        const updatedMatches = [...matchedPairs, first.pairId];
        setMatchedPairs(updatedMatches);
        setFlippedCards([]);

        // Check if all pairs are matched
        const uniquePairs = new Set(cards.map((c) => c.pairId));
        if (updatedMatches.length >= uniquePairs.size) {
          setFeedback({
            type: "correct",
            message: `Brilliant! All matching pairs found in ${moves + 1} moves!`
          });
          onSolve(true);
        }
      } else {
        // Not matched - flip back after brief pause
        setTimeout(() => {
          setFlippedCards([]);
        }, 900);
      }
    }
  };

  const handleReset = () => {
    if (isSolved) return;
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setFeedback(null);
  };

  const handleHelpSolve = () => {
    const allPairs = Array.from(new Set(cards.map((c) => c.pairId)));
    setMatchedPairs(allPairs);
    setFlippedCards([]);
    setFeedback({
      type: "correct",
      message: "All matching pairs revealed!"
    });
    onSolve(true);
  };

  const isAllMatched =
    isSolved || matchedPairs.length >= new Set(cards.map((c) => c.pairId)).size;

  return (
    <div className="mini-game-container match-pairs-game">
      <div className="mini-game-instruction">
        <Layers size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      <div className="memory-status-strip">
        <span>Moves Taken: <strong>{moves}</strong></span>
        <span>Matched Pairs: <strong>{matchedPairs.length} / {cards.length / 2}</strong></span>
      </div>

      {/* Memory Cards Grid */}
      <div className="memory-cards-grid">
        {cards.map((card, idx) => {
          const isFlipped =
            isAllMatched ||
            matchedPairs.includes(card.pairId) ||
            flippedCards.some((f) => f.idx === idx);
          const isMatched = isAllMatched || matchedPairs.includes(card.pairId);

          return (
            <div
              key={card.id}
              className={`memory-card-flip ${isFlipped ? "card-revealed" : ""} ${isMatched ? "card-matched" : ""}`}
              onClick={() => handleCardClick(card, idx)}
            >
              <div className="card-face card-front">
                <span className="card-mystery-seal">❖</span>
                <small>Haveli Card</small>
              </div>
              <div className="card-face card-back">
                <span className="card-symbol-art">{card.symbol}</span>
                <span className="card-artifact-name">{card.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isAllMatched
            ? "All memory pairs found!"
            : "Click any two cards to flip and test for a match."}
        </span>

        <div className="button-row">
          {!isAllMatched && (
            <>
              <Button
                variant="outlined"
                size="small"
                startIcon={<RotateCcw size={14} />}
                onClick={handleReset}
              >
                Shuffle
              </Button>
              <Button
                variant="text"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleHelpSolve}
              >
                Reveal Pairs
              </Button>
            </>
          )}
        </div>
      </div>

      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          <CheckCircle2 size={22} />
          <div>
            <strong>{feedback.type === "correct" ? "Pairs Matched!" : "Keep Searching"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
