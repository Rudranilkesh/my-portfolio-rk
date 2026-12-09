import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Process from "@/components/Process";
import Activity from "@/components/Activity";
import Journal from "@/components/Journal";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import "@/styles/portfolio-flow.css";

export default function Home({ introReady }: { introReady: boolean }) {
  return (
    <div className="portfolio-flow min-h-screen bg-transparent text-foreground relative">
      <CustomCursor />
      <a className="flow-skip" href="#main-content">
        Skip to content
      </a>

      <div>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero introReady={introReady} />
          <div className="flow-reading">
            <Projects />
            <Process />
            <Skills />
            <Activity />
            <Resume />
            <Journal />
          </div>
          <Contact />
        </main>
      </div>
    </div>
  );
}
