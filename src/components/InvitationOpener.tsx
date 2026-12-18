import { motion } from "framer-motion";
import { Music, Sparkles } from "lucide-react";
import { wedding } from "@/config";

interface InvitationOpenerProps {
  onOpen: () => void;
}

/**
 * Welcome invitation card overlay.
 * Tapping anywhere unlocks browser audio synchronously and reveals the invite with music playing.
 */
export default function InvitationOpener({ onOpen }: InvitationOpenerProps) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#f7efdb] px-6 py-10 text-center select-none"
    >
      <img
        src="/assets/texture-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(120,72,20,0.18)_100%)]" />

      {/* top hanging garland */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 flex justify-center">
        <img
          src="https://media.invitestory.in/kalyana-mandapam/assets/garland-top.webp"
          alt=""
          className="w-[135%] max-w-none select-none sm:w-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="card-frame relative z-10 mt-14 w-full max-w-sm rounded-2xl px-6 py-8"
      >
        <p className="text-[12px] tracking-[0.18em] text-[#8c2323]">{wedding.blessing}</p>

        <p className="mt-4 text-[10px] uppercase tracking-[0.38em] text-[#9a6b1f]">
          {wedding.occasionTelugu}
        </p>

        <h2 className="font-script mt-1 text-4xl leading-tight text-[#7b1e1e] sm:text-5xl">
          Vasamsetti’s
          <span className="font-display mt-1 block text-xs uppercase tracking-[0.26em] text-[#9a6b1f]">
            Pelli Sandadi
          </span>
        </h2>

        <div className="hairline-gold my-5 mx-auto w-32" />

        <p className="font-script flex flex-col items-center gap-0.5 text-3xl leading-snug text-[#3d2b1f]">
          <span>{wedding.groom}</span>
          <span className="font-display text-base text-[#b98a2f]">❤</span>
          <span>{wedding.bride}</span>
        </p>

        <p className="font-display mt-4 text-[11px] uppercase tracking-[0.24em] text-[#6b543a]">
          {wedding.weekdayLabel} · {wedding.dateLabel}
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#c99327] to-[#9a6b1f] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#fdf8ea] shadow-[0_10px_24px_-10px_rgba(154,107,31,0.75)] transition-transform active:scale-95"
        >
          <Sparkles className="h-4 w-4" strokeWidth={2} />
          Open Invitation
          <Music className="h-3.5 w-3.5 opacity-90" strokeWidth={2} />
        </button>

        <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#9a6b1f]/80">
          Tap anywhere to open with music
        </p>
      </motion.div>
    </motion.div>
  );
}
