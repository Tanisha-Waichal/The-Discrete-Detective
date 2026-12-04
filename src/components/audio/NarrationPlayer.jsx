// src/components/audio/NarrationPlayer.jsx
import { Volume2, Play, Pause, Square, RotateCcw, VolumeX, Sparkles } from "lucide-react";
import { Button } from "@mui/material";

export default function NarrationPlayer({
  narration,
  spokenText,
  title = "Audio Briefing"
}) {
  const {
    isPlaying,
    isPaused,
    isSupported,
    rate,
    setRate,
    play,
    pause,
    resume,
    stop,
    replay
  } = narration;

  if (!isSupported) {
    return (
      <div className="narration-panel fallback">
        <div className="narration-header">
          <VolumeX size={18} />
          <span>Speech audio not supported on this browser</span>
        </div>
        <p className="narration-text">{spokenText}</p>
      </div>
    );
  }

  return (
    <div className={`narration-panel ${isPlaying ? "active" : ""}`}>
      <div className="narration-header">
        <div className="narration-badge">
          <Volume2 size={16} className={isPlaying ? "pulse-icon" : ""} />
          <span>{title}</span>
          {isPlaying && (
            <span className="live-pill">
              <span className="live-dot" /> NARRATING
            </span>
          )}
          {isPaused && <span className="paused-pill">PAUSED</span>}
        </div>

        {/* Visual equalizer wave */}
        <div className={`audio-visualizer ${isPlaying ? "playing" : ""}`}>
          <span className="wave-bar bar-1" />
          <span className="wave-bar bar-2" />
          <span className="wave-bar bar-3" />
          <span className="wave-bar bar-4" />
          <span className="wave-bar bar-5" />
          <span className="wave-bar bar-6" />
        </div>

        {/* Speed toggle */}
        <div className="narration-speed-controls">
          <button
            type="button"
            className={`speed-chip ${rate === 0.85 ? "selected" : ""}`}
            onClick={() => setRate(0.85)}
            title="Slow pace"
          >
            0.85x
          </button>
          <button
            type="button"
            className={`speed-chip ${rate === 0.95 || rate === 1.0 ? "selected" : ""}`}
            onClick={() => setRate(0.95)}
            title="Normal pace"
          >
            1.0x
          </button>
          <button
            type="button"
            className={`speed-chip ${rate === 1.15 ? "selected" : ""}`}
            onClick={() => setRate(1.15)}
            title="Fast pace"
          >
            1.15x
          </button>
        </div>
      </div>

      {/* Narration controls */}
      <div className="narration-controls-row">
        {!isPlaying && !isPaused && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<Play size={16} />}
            onClick={() => play(spokenText)}
            className="narration-main-btn"
          >
            Listen to Story
          </Button>
        )}

        {isPlaying && (
          <Button
            variant="outlined"
            startIcon={<Pause size={16} />}
            onClick={pause}
            className="narration-btn"
          >
            Pause
          </Button>
        )}

        {isPaused && (
          <Button
            variant="contained"
            startIcon={<Play size={16} />}
            onClick={resume}
            className="narration-main-btn"
          >
            Resume
          </Button>
        )}

        {(isPlaying || isPaused) && (
          <Button
            variant="outlined"
            color="error"
            startIcon={<Square size={14} />}
            onClick={stop}
            className="narration-btn"
          >
            Stop
          </Button>
        )}

        <Button
          variant="text"
          startIcon={<RotateCcw size={15} />}
          onClick={() => replay(spokenText)}
          className="narration-replay-btn"
          title="Replay from beginning"
        >
          Replay
        </Button>
      </div>

      {/* Spoken transcript box */}
      <div className="narration-transcript">
        <div className="transcript-label">
          <Sparkles size={12} />
          <span>SPOKEN TRANSCRIPT</span>
        </div>
        <p className="transcript-copy">{spokenText}</p>
      </div>
    </div>
  );
}
