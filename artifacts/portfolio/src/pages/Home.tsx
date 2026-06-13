import React, { useState, useEffect } from "react";
import BootSequence from "@/components/BootSequence";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  const [booting, setBooting] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {booting ? (
        <BootSequence onComplete={() => setBooting(false)} />
      ) : (
        <div className="relative z-10 w-full animate-in fade-in duration-1000">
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
      )}
    </div>
  );
}
