import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import Hero from "@/sections/Hero";
import CountdownSection from "@/sections/CountdownSection";
import Invitation from "@/sections/Invitation";
import Events from "@/sections/Events";
import Venue from "@/sections/Venue";
import Footer from "@/sections/Footer";
import Petals from "@/components/Petals";
import MusicToggle, { type MusicToggleHandle } from "@/components/MusicToggle";
import InvitationOpener from "@/components/InvitationOpener";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<MusicToggleHandle | null>(null);

  // Smoothest scroll — Lenis
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const handleOpen = () => {
    musicRef.current?.start();
    setOpened(true);
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#f7efdb] text-[#3d2b1f]">
      <AnimatePresence>{!opened && <InvitationOpener onOpen={handleOpen} />}</AnimatePresence>
      <Petals count={14} />
      <MusicToggle ref={musicRef} />
      <Hero />
      <CountdownSection />
      <Invitation />
      <Events />
      <Venue />
      <Footer />
    </main>
  );
}
