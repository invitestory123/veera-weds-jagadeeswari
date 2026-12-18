import { useEffect, useImperativeHandle, useRef, useState, forwardRef, type MouseEvent } from "react";
import { Music, VolumeX } from "lucide-react";

const TARGET_VOLUME = 0.45;
const FADE_MS = 900;

export interface MusicToggleHandle {
  start: () => void;
}

/**
 * Floating looping background music toggle.
 * Exposes `start()` so the invitation opener can unlock audio synchronously
 * inside the guest's tap/click gesture with zero audio pops.
 */
const MusicToggle = forwardRef<MusicToggleHandle>(function MusicToggle(_props, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const manuallyPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const cancelFade = () => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeIn = (audio: HTMLAudioElement) => {
    cancelFade();
    const start = performance.now();
    const startVol = audio.volume;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      audio.volume = startVol + (TARGET_VOLUME - startVol) * t;
      if (t < 1 && !audio.paused) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
      }
    };
    fadeRafRef.current = requestAnimationFrame(step);
  };

  const startPlayback = () => {
    const audio = audioRef.current;
    if (!audio || manuallyPausedRef.current) return;
    audio.loop = true;
    if (audio.paused) {
      audio.volume = 0;
      audio.play().catch(() => {
        // Browser blocked autoplay; will retry on interaction or toggle tap
      });
    }
  };

  useImperativeHandle(ref, () => ({
    start: () => {
      manuallyPausedRef.current = false;
      startPlayback();
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0;

    const onPlay = () => {
      setPlaying(true);
      fadeIn(audio);
    };
    const onPause = () => {
      cancelFade();
      setPlaying(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Attempt autoplay immediately on open; if blocked, keep retry listeners until play succeeds
    const events: (keyof WindowEventMap)[] = ["click", "touchend", "pointerup", "keydown"];
    const removeInteractionListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, onInteraction));
    };

    const tryAutoplay = () => {
      if (manuallyPausedRef.current || !audioRef.current) return;
      if (!audioRef.current.paused) {
        removeInteractionListeners();
        return;
      }
      audioRef.current.volume = 0;
      audioRef.current
        .play()
        .then(() => {
          removeInteractionListeners();
        })
        .catch(() => {
          // Keep listeners active until a valid gesture succeeds
        });
    };

    const onInteraction = () => {
      tryAutoplay();
    };

    events.forEach((evt) => window.addEventListener(evt, onInteraction, { passive: true }));
    tryAutoplay();

    return () => {
      cancelFade();
      removeInteractionListeners();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
    };
  }, []);

  const toggle = (e: MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      manuallyPausedRef.current = false;
      audio.volume = 0;
      audio.play().catch(() => setPlaying(false));
    } else {
      manuallyPausedRef.current = true;
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}assets/bgm.mp3`}
        loop
        preload="auto"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background music" : "Play background music"}
        title={playing ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#b98a2f]/60 bg-[#fdf8ea]/90 text-[#8c2323] shadow-[0_8px_24px_-6px_rgba(90,52,12,0.35)] backdrop-blur transition-transform hover:scale-105 active:scale-95"
      >
        {playing && (
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-full border border-[#b98a2f]/50 opacity-60"
          />
        )}
        {playing ? (
          <Music className="relative h-4 w-4" strokeWidth={2} />
        ) : (
          <VolumeX className="relative h-4 w-4 text-[#9a6b1f]" strokeWidth={2} />
        )}
      </button>
    </>
  );
});

export default MusicToggle;
