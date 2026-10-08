import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { useMagneticButtons } from "@/hooks/useMagneticButtons";

export default function Home() {
  useSmoothScroll();
  useScrollAnimations(false);
  useMagneticButtons();

  return (
    <div className="min-h-screen bg-transparent text-foreground relative">
      <CustomCursor />

      <div className="scroll-progress-bar fixed top-0 left-0 h-[2px] w-full bg-primary z-[9998] origin-left scale-x-0" />

      <div>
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
