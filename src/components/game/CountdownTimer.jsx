
import { useEffect, useState, useRef, useCallback } from "react";
import {
  Timer,
  AlertTriangle,
  Pause,
  Play,
  Award,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const RADIUS = 19;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CountdownTimer({
  duration = 90,
  isSolved = false,
  onTimeout,
  onTimeUpdate,
  difficulty = "medium",
}) {
  const { t } = useLanguage();

  const [timeLeft, setTimeLeft] = useState(duration);
  const [isPaused, setIsPaused] = useState(false);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  const timeRef = useRef(duration);
  const intervalRef = useRef(null);
  const timeoutCallback = useRef(onTimeout);
  const updateCallback = useRef(onTimeUpdate);
  const timeoutCalled = useRef(false);

  useEffect(() => {
    timeoutCallback.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    updateCallback.current = onTimeUpdate;
  }, [onTimeUpdate]);

  // Reset when duration changes
  useEffect(() => {
    clearInterval(intervalRef.current);

    timeRef.current = duration;
    setTimeLeft(duration);
    setIsPaused(false);
    setHasTimedOut(false);
    timeoutCalled.current = false;
  }, [duration]);

  // Countdown
  useEffect(() => {
    if (isSolved || isPaused || hasTimedOut) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      const next = Math.max(timeRef.current - 1, 0);

      timeRef.current = next;
      setTimeLeft(next);
      updateCallback.current?.(next);

      if (next === 0) {
        clearInterval(intervalRef.current);
        setHasTimedOut(true);

        if (!timeoutCalled.current) {
          timeoutCalled.current = true;
          timeoutCallback.current?.();
        }
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isSolved, isPaused, hasTimedOut]);

  // Pause / Resume
  const togglePause = useCallback(() => {
    if (isSolved || hasTimedOut) return;
    setIsPaused((prev) => !prev);
  }, [isSolved, hasTimedOut]);

  // Format time
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  // Progress ring
  const percentage =
    duration > 0 ? Math.max(0, (timeLeft / duration) * 100) : 0;

  const offset =
    CIRCUMFERENCE - (CIRCUMFERENCE * percentage) / 100;

  // Timer states
  const isCritical = timeLeft <= 15 && timeLeft > 0 && !isSolved;
  const isWarning =
    timeLeft <= 45 && timeLeft > 15 && !isSolved;

  const timerColor = hasTimedOut || isCritical
    ? "#FF626B"
    : isWarning
    ? "#E5B354"
    : isSolved
    ? "#2DD4A0"
    : "#38BDF8";

  const difficultyName = String(difficulty).toLowerCase();

  return (
    <>
      <style>{`
        .countdown-timer-hud {
          width: 100%;
          max-width: 520px;
          padding: 10px;
          box-sizing: border-box;
          border: 1px solid #29384f;
          border-radius: 22px;
          background: #111827;
          color: #e8edf7;
          box-shadow: 0 12px 30px rgba(0,0,0,.18);
          transition: border-color .25s ease, box-shadow .25s ease;
        }

        .timer-clock-card {
          display: flex;
          align-items: center;
          gap: 16px;
          min-height: 88px;
          padding: 14px 18px;
          box-sizing: border-box;
          border: 1px solid #26364d;
          border-radius: 18px;
          background: #172235;
        }

        .timer-ring-container {
          position: relative;
          display: grid;
          place-items: center;
          flex: 0 0 58px;
          width: 58px;
          height: 58px;
        }

        .timer-svg {
          display: block;
          transform: rotate(-90deg);
          overflow: visible;
        }

        .timer-track {
          stroke: #29374d;
        }

        .timer-fill {
          transition: stroke-dashoffset 1s linear, stroke .25s ease;
        }

        .timer-center-icon {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: #38bdf8;
          pointer-events: none;
        }

        .timer-copy {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
        }

        .timer-label {
          color: #aebbd0;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: .09em;
          text-transform: uppercase;
        }

        .timer-digital-display {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 700;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          letter-spacing: -.035em;
        }

        .timer-status {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .12em;
        }

        .timer-status.paused { color: #e5b354; }
        .timer-status.expired { color: #ff626b; }
        .timer-status.completed { color: #2dd4a0; }

        .timer-pause-btn {
          display: grid;
          place-items: center;
          flex: 0 0 40px;
          width: 40px;
          height: 40px;
          border: 1px solid #34445d;
          border-radius: 10px;
          background: #202d42;
          color: #e8edf7;
          cursor: pointer;
          transition: all .2s ease;
        }

        .timer-pause-btn:hover {
          background: #2a3a52;
          border-color: #38bdf8;
          transform: translateY(-1px);
        }

        .timer-pause-btn:active {
          transform: scale(.96);
        }

        .timer-pause-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 3px;
        }

        .timer-difficulty {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex: 0 0 auto;
          min-width: 88px;
          padding: 10px 13px;
          border: 1px solid #34445d;
          border-radius: 999px;
          background: #111b2b;
          color: #c8d2e3;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .difficulty-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
          box-shadow: 0 0 8px currentColor;
        }

        .diff-easy {
          color: #2dd4a0;
          border-color: rgba(45,212,160,.45);
        }

        .diff-medium, .diff-standard {
          color: #e5b354;
          border-color: rgba(229,179,84,.45);
        }

        .diff-hard {
          color: #ffb84d;
          border-color: rgba(255,184,77,.5);
        }

        .timer-critical {
          border-color: rgba(255,98,107,.55);
          box-shadow: 0 0 22px rgba(255,98,107,.08);
        }

        .timer-critical .timer-clock-card {
          border-color: rgba(255,98,107,.25);
        }

        .timer-critical .timer-center-icon {
          color: #ff626b;
        }

        .timer-expired {
          border-color: rgba(255,98,107,.7);
        }

        .timer-expired .timer-clock-card {
          background: #211c2b;
          border-color: rgba(255,98,107,.35);
        }

        .timer-completed {
          border-color: rgba(45,212,160,.45);
        }

        .timer-completed .timer-clock-card {
          border-color: rgba(45,212,160,.25);
        }

        @media(max-width: 520px) {
          .countdown-timer-hud {
            padding: 7px;
            border-radius: 18px;
          }

          .timer-clock-card {
            gap: 10px;
            min-height: 76px;
            padding: 11px;
          }

          .timer-ring-container {
            flex-basis: 48px;
            width: 48px;
            height: 48px;
          }

          .timer-svg {
            width: 48px;
            height: 48px;
          }

          .timer-difficulty {
            min-width: auto;
            padding: 8px 9px;
            font-size: 9px;
          }

          .timer-pause-btn {
            flex-basis: 34px;
            width: 34px;
            height: 34px;
          }
        }

        @media(max-width: 380px) {
          .timer-clock-card {
            flex-wrap: wrap;
          }

          .timer-difficulty {
            margin-left: auto;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .countdown-timer-hud,
          .timer-fill,
          .timer-pause-btn {
            transition: none;
          }
        }
      `}</style>

      <section
        className={[
          "countdown-timer-hud",
          isCritical ? "timer-critical" : "",
          hasTimedOut ? "timer-expired" : "",
          isSolved ? "timer-completed" : "",
        ].join(" ")}
        aria-label="Investigation timer"
      >
        <div className="timer-clock-card">

          {/* Circular Progress Ring */}
          <div className="timer-ring-container">
            <svg
              className="timer-svg"
              width="58"
              height="58"
              viewBox="0 0 46 46"
              aria-hidden="true"
            >
              <circle
                className="timer-track"
                cx="23"
                cy="23"
                r={RADIUS}
                fill="none"
                strokeWidth="3.5"
              />

              <circle
                className="timer-fill"
                cx="23"
                cy="23"
                r={RADIUS}
                fill="none"
                stroke={timerColor}
                strokeWidth="3.5"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>

            <div
              className="timer-center-icon"
              style={{ color: timerColor }}
            >
              {hasTimedOut ? (
                <AlertTriangle size={18} />
              ) : isSolved ? (
                <Award size={18} />
              ) : (
                <Timer size={18} />
              )}
            </div>
          </div>

          {/* Timer Display */}
          <div className="timer-copy">
            <span className="timer-label">
              {hasTimedOut
                ? t("timeExpired")
                : isSolved
                ? t("timeBonus")
                : t("timeRemaining")}
            </span>

            <strong
              className="timer-digital-display"
              style={{ color: timerColor }}
              aria-live="polite"
            >
              {formattedTime}
            </strong>

            {isPaused && !isSolved && !hasTimedOut && (
              <span className="timer-status paused">PAUSED</span>
            )}

            {hasTimedOut && (
              <span className="timer-status expired">TIME EXPIRED</span>
            )}

            {isSolved && (
              <span className="timer-status completed">
                CHALLENGE COMPLETE
              </span>
            )}
          </div>

          {/* Pause / Resume */}
          {!isSolved && !hasTimedOut && (
            <button
              type="button"
              onClick={togglePause}
              className="timer-pause-btn"
              title={isPaused ? "Resume timer" : "Pause timer"}
              aria-label={isPaused ? "Resume timer" : "Pause timer"}
            >
              {isPaused ? <Play size={17} /> : <Pause size={17} />}
            </button>
          )}

          {/* Difficulty */}
          <div className={`timer-difficulty diff-${difficultyName}`}>
            <span className="difficulty-dot" />
            <span>{difficultyName}</span>
          </div>

        </div>
      </section>
    </>
  );
}
