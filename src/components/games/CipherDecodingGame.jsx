// src/components/games/CipherDecodingGame.jsx
import { useState } from "react";
import { KeyRound, CheckCircle2, AlertTriangle, HelpCircle, Lock, Unlock, Hash, BookOpen } from "lucide-react";
import { Button } from "@mui/material";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function CipherDecodingGame({ challenge, onSolve, isSolved, difficulty = "medium" }) {
  const cipherText = challenge.cipherText || "";
  const plainText = (challenge.plainText || "").toUpperCase();
  const shiftKey = challenge.shiftKey || 3;
  const cipherType = challenge.cipherType || "Caesar Substitution Cipher";

  // Pre-fill letters on easy/medium
  const [userLetters, setUserLetters] = useState(() => {
    if (isSolved) {
      return plainText.split("");
    }
    return plainText.split("").map((char, index) => {
      if (!/[A-Z0-9]/.test(char)) return char;
      // Pre-fill hints on easy
      if (difficulty === "easy" && index % 3 === 0) return char;
      if (difficulty === "medium" && index === 0) return char;
      return "";
    });
  });

  const [feedback, setFeedback] = useState(null);

  const handleLetterChange = (index, value) => {
    if (isSolved) return;
    setFeedback(null);
    const upper = value.slice(-1).toUpperCase();
    const updated = [...userLetters];
    updated[index] = upper;
    setUserLetters(updated);

    // Auto-advance focus to next empty input
    if (upper && index + 1 < userLetters.length) {
      for (let next = index + 1; next < userLetters.length; next++) {
        if (/[A-Z0-9]/.test(plainText[next])) {
          const nextInput = document.getElementById(`cipher-input-${next}`);
          if (nextInput) {
            nextInput.focus();
            break;
          }
        }
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (isSolved) return;
    if (e.key === "Backspace" && !userLetters[index]) {
      for (let prev = index - 1; prev >= 0; prev--) {
        if (/[A-Z0-9]/.test(plainText[prev])) {
          const prevInput = document.getElementById(`cipher-input-${prev}`);
          if (prevInput) {
            prevInput.focus();
            break;
          }
        }
      }
    } else if (e.key === "ArrowLeft") {
      for (let prev = index - 1; prev >= 0; prev--) {
        if (/[A-Z0-9]/.test(plainText[prev])) {
          const prevInput = document.getElementById(`cipher-input-${prev}`);
          if (prevInput) {
            prevInput.focus();
            break;
          }
        }
      }
    } else if (e.key === "ArrowRight") {
      for (let next = index + 1; next < userLetters.length; next++) {
        if (/[A-Z0-9]/.test(plainText[next])) {
          const nextInput = document.getElementById(`cipher-input-${next}`);
          if (nextInput) {
            nextInput.focus();
            break;
          }
        }
      }
    }
  };

  const handleValidate = () => {
    if (isSolved) return;

    const submitted = userLetters.join("").trim();
    if (submitted === plainText) {
      setFeedback({
        type: "correct",
        message: "Cipher Decoded! The secret message unmasks the suspect's hidden instructions."
      });
      onSolve(true);
    } else {
      setFeedback({
        type: "incorrect",
        message: "Decoding error: Letters do not match the mathematical cipher mapping. Review the shift key and letter hints."
      });
      onSolve(false);
    }
  };

  const handleAutoSolve = () => {
    setUserLetters(plainText.split(""));
    setFeedback({
      type: "correct",
      message: "Decryption Key Applied: Modular arithmetic inverse P = (C - k) mod 26 solved."
    });
    onSolve(true);
  };

  const isComplete = isSolved || userLetters.join("") === plainText;

  const proofData = {
    combinatorics: {
      notation: "Key Space Size = 26! (Substitution) or Z_26 (Shift)",
      value: "26 Possible Shift Keys | Modular Ring Z/26Z",
      description: `Shift key k = ${shiftKey}. Decryption formula: P = (C - ${shiftKey}) mod 26`
    }
  };

  // Sample cipher reference mapping for display
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div className="mini-game-container cipher-decoding-game">
      {/* Instructions */}
      <div className="mini-game-instruction">
        <KeyRound size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || `Decrypt the encrypted text using the ${cipherType}. Type the corresponding plain letters below.`}</p>
        </div>
      </div>

      {/* Cipher Key Clue Box */}
      <div className="cipher-clue-banner">
        <div className="clue-tag">
          <Hash size={14} />
          <span>CIPHER MECHANISM: {cipherType}</span>
        </div>
        <p className="cipher-hint-text">
          {challenge.keyClue || `Clue: Shift each character backward by k = ${shiftKey} in the 26-letter Latin/English alphabet.`}
        </p>
      </div>

      {/* Interactive Letter Grid */}
      <div className="cipher-letters-display">
        <div className="cipher-row cipher-encrypted-row">
          <span className="row-kicker">ENCRYPTED:</span>
          <div className="cipher-char-cells">
            {cipherText.split("").map((char, i) => (
              <span key={i} className={`cipher-char ${char === " " ? "space-cell" : ""}`}>
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="cipher-row cipher-input-row">
          <span className="row-kicker">DECODED:</span>
          <div className="cipher-char-cells">
            {userLetters.map((val, i) => {
              const expected = plainText[i];
              const isNonAlpha = !/[A-Z0-9]/.test(expected);

              if (isNonAlpha) {
                return (
                  <span key={i} className="cipher-char space-cell">
                    {expected}
                  </span>
                );
              }

              return (
                <input
                  key={i}
                  id={`cipher-input-${i}`}
                  type="text"
                  maxLength={1}
                  value={val}
                  disabled={isSolved}
                  onChange={(e) => handleLetterChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  autoComplete="off"
                  className={`cipher-input-box ${val === expected && isComplete ? "correct" : ""}`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isComplete ? (
            <span style={{ color: "#10b981", display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Unlock size={14} /> Secret Message Unlocked
            </span>
          ) : (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Lock size={14} /> Fill in the decoded letters above.
            </span>
          )}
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
                Auto-Decrypt (Math Inverse)
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<KeyRound size={16} />}
                onClick={handleValidate}
              >
                Verify Solution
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
            <strong>{feedback.type === "correct" ? "Decoded Successfully!" : "Incorrect Solution"}</strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Math Ledger */}
      <DiscreteMathLedger
        mathConcept="Modular Arithmetic & Combinatorics — Key Space Permutations"
        formula="C ≡ (P + k) (mod 26)  ⟺  P ≡ (C - k) (mod 26)"
        explanation="Ciphers operate in the modular ring Z/26Z. In monoalphabetic substitutions, the search space consists of 26! ≈ 4.03 × 10^26 possible keys. With knowledge of the shift congruence k, the inverse mapping is uniquely solvable."
        proofData={proofData}
      />
    </div>
  );
}
