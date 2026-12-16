import Reveal from "@/components/Reveal";
import { wedding } from "@/config";

function Divider() {
  return (
    <div className="my-6 flex items-center justify-center gap-3">
      <span className="hairline-gold w-16" />
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#b98a2f]" fill="currentColor" aria-hidden>
        <path d="M12 2c1.5 3.2 4.5 4.9 8 5-3.5.1-6.5 1.8-8 5-1.5-3.2-4.5-4.9-8-5 3.5-.1 6.5-1.8 8-5Z" />
        <circle cx="12" cy="17" r="2.2" />
      </svg>
      <span className="hairline-gold w-16" />
    </div>
  );
}

export default function Invitation() {
  return (
    <section className="relative overflow-hidden px-6 py-20">
      <img
        src="/assets/texture-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="relative mx-auto max-w-md text-center">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.42em] text-[#9a6b1f]">ఆహ్వానం</p>
          <h2 className="font-script mt-2 text-5xl text-[#7b1e1e]">The Invitation</h2>
          <Divider />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-[15px] leading-relaxed tracking-wide text-[#5a4632]">
            {wedding.inviteLine1}
          </p>
          <p className="font-display mt-5 text-xl leading-snug text-[#3d2b1f]">
            {wedding.groomFamily && wedding.brideFamily ? (
              <>
                {wedding.groomFamily}
                <span className="font-script mx-2 text-2xl text-[#b98a2f]">&</span>
                {wedding.brideFamily}
              </>
            ) : (
              "Together with our families"
            )}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed tracking-wide text-[#5a4632]">
            {wedding.inviteLine2}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="card-frame mt-9 rounded-2xl px-6 py-7">
            <p className="font-script flex flex-col items-center gap-0.5 text-3xl leading-snug text-[#7b1e1e] sm:text-4xl">
              <span>{wedding.groom}</span>
              <span className="font-display text-lg text-[#b98a2f]">weds</span>
              <span>{wedding.bride}</span>
            </p>
            <p className="font-display mt-3 text-[11px] uppercase tracking-[0.32em] text-[#9a6b1f]">
              {wedding.weekdayLabel} · {wedding.dateLabel}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
