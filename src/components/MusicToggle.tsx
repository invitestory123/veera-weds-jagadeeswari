import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

const TARGET_VOLUME = 0.45;
const FADE_MS = 1000;

/**
 * Floating looping background music toggle.
 * Attempts autoplay on mount, starts cleanly with a smooth fade-in on first
 * guest interaction if blocked, and avoids audio pops on start or loop.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const manuallyPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0;

    const cancelFade = () => {
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current);
        fadeRafRef.current = null;
      }
    };

    const fadeIn = () => {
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

    const onPlay = () => {
      setPlaying(true);
      fadeIn();
    };
    const onPause = () => {
      cancelFade();
      setPlaying(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const events: (keyof WindowEventMap)[] = ["pointerdown", "touchstart", "keydown"];
    const removeInteractionListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, onFirstInteraction));
    };

    const tryPlay = () => {
      if (manuallyPausedRef.current || !audioRef.current) return;
      audioRef.current.volume = 0;
      audioRef.current
        .play()
        .then(() => removeInteractionListeners())
        .catch(() => {
          // Wait for guest gesture if autoplay is blocked
        });
    };

    const onFirstInteraction = (e: Event) => {
      if (buttonRef.current && e.target instanceof Node && buttonRef.current.contains(e.target)) {
        return;
      }
      removeInteractionListeners();
      tryPlay();
    };

    events.forEach((evt) => window.addEventListener(evt, onFirstInteraction, { passive: true }));
    tryPlay();

    return () => {
      cancelFade();
      removeInteractionListeners();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
    };
  }, []);

  const toggle = () => {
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
        ref={buttonRef}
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
}
