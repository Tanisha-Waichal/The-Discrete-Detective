
// src/components/audio/AmbientSoundToggle.jsx

import { useState } from "react";
import {
  Volume2,
  VolumeX,
} from "lucide-react";

import { useSound } from "../../context/SoundContext";

export default function AmbientSoundToggle() {
  const {
    isPlaying,
    toggleSound,
    volume,
    setVolume,
    playSfx,
  } = useSound();

  const [showSlider, setShowSlider] = useState(false);

  const handleToggle = () => {
    playSfx?.("click");
    toggleSound();
  };

  const handleVolumeChange = (event) => {
    setVolume(Number(event.target.value));
  };

  return (
    <div
      className="ambient-sound-control"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Original-style sound button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? "Mute sound" : "Enable sound"}
        title={isPlaying ? "Mute sound" : "Enable sound"}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          background: "transparent",
          border: "none",
          color: "inherit",
          cursor: "pointer",
          padding: "8px",
          transition: "all 0.2s ease",
        }}
      >
        {isPlaying ? (
          <Volume2 size={19} />
        ) : (
          <VolumeX size={19} />
        )}

        {/* Animated equalizer */}
        {isPlaying && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3px",
              height: "16px",
            }}
          >
            {[8, 14, 10, 16].map((height, index) => (
              <span
                key={index}
                style={{
                  width: "3px",
                  height: `${height}px`,
                  borderRadius: "3px",
                  background: "currentColor",
                  animation: `soundWave 0.7s ease-in-out ${
                    index * 0.12
                  }s infinite alternate`,
                }}
              />
            ))}
          </div>
        )}
      </button>

      {/* Volume slider */}
      {showSlider && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 12px",
            borderRadius: "8px",
            background: "var(--card-bg, #19191f)",
            border: "1px solid rgba(212, 175, 55, 0.25)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
          }}
        >
          <VolumeX size={14} />

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            aria-label="Background music volume"
            style={{
              width: "95px",
              accentColor: "var(--accent-gold, #d4af37)",
              cursor: "pointer",
            }}
          />

          <Volume2 size={14} />
        </div>
      )}

      {/* Equalizer animation */}
      <style>
        {`
          @keyframes soundWave {
            from {
              transform: scaleY(0.45);
              opacity: 0.65;
            }
            to {
              transform: scaleY(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
