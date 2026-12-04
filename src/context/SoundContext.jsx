
// src/context/SoundContext.jsx

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

const SoundContext = createContext(null);

const STORAGE_KEY_SOUND_ENABLED = "detective_ambient_sound_enabled";
const STORAGE_KEY_VOLUME = "detective_ambient_sound_volume";

// Your downloaded background soundtrack
const BACKGROUND_MUSIC = "/audio/mystery-ambient.mp3";

export function SoundProvider({ children }) {
  // Remember whether sound was enabled previously
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SOUND_ENABLED);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  // Remember the user's preferred volume
  const [volume, setVolumeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VOLUME);
      return saved !== null ? Number(saved) : 0.35;
    } catch {
      return 0.35;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);

  // Audio references
  const audioTagRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);

  // Prevent repeated playback attempts
  const isMountedRef = useRef(true);

  // Create Web Audio Context for sound effects
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioCtx) return null;

      const ctx = new AudioCtx();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(1, ctx.currentTime);
      masterGain.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
    }

    return audioCtxRef.current;
  }, []);

  // Save and apply volume
  const setVolume = useCallback((newVolume) => {
    const clamped = Math.max(0, Math.min(1, Number(newVolume)));

    setVolumeState(clamped);

    try {
      localStorage.setItem(
        STORAGE_KEY_VOLUME,
        String(clamped)
      );
    } catch {
      // Ignore localStorage errors
    }

    if (audioTagRef.current) {
      audioTagRef.current.volume = clamped;
    }
  }, []);

  // Start the background soundtrack
  const startSound = useCallback(async () => {
    const audio = audioTagRef.current;

    if (!audio) {
      console.warn("Background audio element is not available.");
      return;
    }

    try {
      audio.volume = volume;

      await audio.play();

      if (isMountedRef.current) {
        setSoundEnabled(true);
        setIsPlaying(true);

        try {
          localStorage.setItem(
            STORAGE_KEY_SOUND_ENABLED,
            JSON.stringify(true)
          );
        } catch {
          // Ignore storage errors
        }
      }
    } catch (error) {
      console.warn(
        "Unable to play background soundtrack:",
        error
      );

      if (isMountedRef.current) {
        setIsPlaying(false);
      }
    }
  }, [volume]);

  // Stop the background soundtrack
  const stopSound = useCallback(() => {
    const audio = audioTagRef.current;

    if (audio) {
      audio.pause();
    }

    setIsPlaying(false);
    setSoundEnabled(false);

    try {
      localStorage.setItem(
        STORAGE_KEY_SOUND_ENABLED,
        JSON.stringify(false)
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Toggle music on/off
  const toggleSound = useCallback(() => {
    if (isPlaying) {
      stopSound();
    } else {
      startSound();
    }
  }, [isPlaying, startSound, stopSound]);

  // Apply saved volume when the audio element is ready
  useEffect(() => {
    if (audioTagRef.current) {
      audioTagRef.current.volume = volume;
    }
  }, [volume]);

  // Handle playback status if audio is paused or ended unexpectedly
  const handleAudioPlay = () => {
    setIsPlaying(true);
    setSoundEnabled(true);
  };

  const handleAudioPause = () => {
    setIsPlaying(false);
  };

  const handleAudioError = () => {
    console.error(
      "Could not load the mystery soundtrack. Check public/audio/mystery-ambient.mp3"
    );
    setIsPlaying(false);
  };

  // Sound Effects Player
  const playSfx = useCallback(
    (type = "click") => {
      if (!soundEnabled) return;

      const ctx = getAudioContext();

      if (!ctx || !masterGainRef.current) return;

      try {
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }

        const now = ctx.currentTime;
        const sfxGain = ctx.createGain();

        sfxGain.connect(masterGainRef.current);

        if (type === "click") {
          // Short detective-style click
          const osc = ctx.createOscillator();

          osc.type = "sine";
          osc.frequency.setValueAtTime(800, now);
          osc.frequency.exponentialRampToValueAtTime(
            120,
            now + 0.04
          );

          sfxGain.gain.setValueAtTime(0.08, now);
          sfxGain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.04
          );

          osc.connect(sfxGain);
          osc.start(now);
          osc.stop(now + 0.05);

        } else if (type === "correct" || type === "unlock") {
          // Indian-inspired success chime
          const notes = [
            261.63,
            329.63,
            392.0,
            493.88,
            523.25,
          ];

          notes.forEach((freq, index) => {
            const osc = ctx.createOscillator();
            const noteGain = ctx.createGain();

            const startTime = now + index * 0.06;

            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, startTime);

            noteGain.gain.setValueAtTime(
              0.12,
              startTime
            );

            noteGain.gain.exponentialRampToValueAtTime(
              0.0001,
              startTime + 0.8
            );

            osc.connect(noteGain);
            noteGain.connect(sfxGain);

            osc.start(startTime);
            osc.stop(startTime + 0.85);
          });

        } else if (type === "incorrect") {
          // Soft wooden thud
          const osc = ctx.createOscillator();

          osc.type = "triangle";
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(
            55,
            now + 0.18
          );

          sfxGain.gain.setValueAtTime(0.15, now);
          sfxGain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.2
          );

          osc.connect(sfxGain);
          osc.start(now);
          osc.stop(now + 0.22);

        } else if (type === "hint") {
          // Hint notification chime
          const osc = ctx.createOscillator();

          osc.type = "sine";
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.linearRampToValueAtTime(
            880,
            now + 0.25
          );

          sfxGain.gain.setValueAtTime(0.08, now);
          sfxGain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.35
          );

          osc.connect(sfxGain);
          osc.start(now);
          osc.stop(now + 0.38);
        }
      } catch (error) {
        console.warn("Sound effect error:", error);
      }
    },
    [soundEnabled, getAudioContext]
  );

  // Clean up audio when the provider unmounts
  useEffect(() => {
    isMountedRef.current = true;
    const audioTag = audioTagRef.current;

    return () => {
      isMountedRef.current = false;

      if (audioTag) {
        audioTag.pause();
      }

      if (
        audioCtxRef.current &&
        audioCtxRef.current.state !== "closed"
      ) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        volume,
        isPlaying,
        toggleSound,
        setVolume,
        playSfx,
        customTrackUrl: BACKGROUND_MUSIC,
        setCustomTrackUrl: () => {},
      }}
    >
      {children}

      <audio
        ref={audioTagRef}
        src={BACKGROUND_MUSIC}
        loop
        preload="auto"
        onPlay={handleAudioPlay}
        onPause={handleAudioPause}
        onError={handleAudioError}
        style={{ display: "none" }}
      />
    </SoundContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSound() {
  const context = useContext(SoundContext);

  if (!context) {
    throw new Error(
      "useSound must be used within a SoundProvider"
    );
  }

  return context;
}
