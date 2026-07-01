import { useState } from "react";
import BootSequence from "@/components/BootSequence";
import LetterGlitch from "@/components/LetterGlitch";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import CustomCursor from "@/components/CustomCursor";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { useMagneticButtons } from "@/hooks/useMagneticButtons";

const skipBoot = new URLSearchParams(window.location.search).has("skip");

export default function Home() {
  const [booting, setBooting] = useState(!skipBoot);

  useSmoothScroll();
  useScrollAnimations(booting);
  useMagneticButtons();

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <CustomCursor />
      
      {/* ── Permanent Background LetterGlitch ── */}
      <div className="fixed inset-0 -z-10 opacity-[0.07] pointer-events-none">
        <LetterGlitch
          glitchSpeed={60}
          centerVignette={true}
          outerVignette={true}
          smooth={true}
          glitchColors={["#00FF66", "#00F0FF", "#FFB800", "#3b82f6"]}
        />
      </div>

      <div className="scroll-progress-bar fixed top-0 left-0 h-[2px] w-full bg-primary z-[9998] origin-left scale-x-0" />
      
      {!skipBoot && <BootSequence onComplete={() => setBooting(false)} />}
      <div
        style={{
          opacity: booting ? 0 : 1,
          transition: "opacity 0.8s ease",
          pointerEvents: booting ? "none" : "auto",
        }}
      >
        <Navbar />
        <main className="pb-24">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </main>
      </div>
    </div>
  );
}
