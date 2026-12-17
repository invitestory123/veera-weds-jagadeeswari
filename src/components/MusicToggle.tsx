import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

/**
 * Floating looping background music toggle.
 * Attempts autoplay on mount and falls back to starting on first guest interaction.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const manuallyPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.45;

    const tryPlay = () => {
      if (manuallyPausedRef.current || !audioRef.current) return;
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };

    tryPlay();

    const onFirstInteraction = (e: Event) => {
      if (buttonRef.current && e.target instanceof Node && buttonRef.current.contains(e.target)) {
        return;
      }
      tryPlay();
    };

    const events: (keyof WindowEventMap)[] = ["pointerdown", "touchstart", "keydown"];
    events.forEach((evt) =>
      window.addEventListener(evt, onFirstInteraction, { once: true, passive: true })
    );

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, onFirstInteraction));
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      manuallyPausedRef.current = false;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      manuallyPausedRef.current = true;
      audio.pause();
      setPlaying(false);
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
