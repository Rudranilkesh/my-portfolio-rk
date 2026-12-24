import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Moon, Sun } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiLeetcode, SiX } from "react-icons/si";
import { email, resumeUrl, socials } from "@/data/portfolio";
import { useTheme } from "@/contexts/ThemeContext";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Activity from "@/components/Activity";
import Journal from "@/components/Journal";
import CampusWalk from "@/components/CampusWalk";
import VisitorCounter from "@/components/VisitorCounter";
import HeroLikeCounter from "@/components/HeroLikeCounter";
import "@/styles/personal.css";

const icons = { GitHub: SiGithub, LinkedIn: FaLinkedin, LeetCode: SiLeetcode, X: SiX };

function ContactDetails() {
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address to copy it manually.");
    }
  }
  return (
    <div className="contact-details">
      <div>
        <h2>Let’s <em>talk.</em></h2>
        <p>Hiring a backend developer or building an AI tool? I’d love to hear what you’re working on.</p>
      </div>
      <div>
        <div className="email-row">
          <a className="email" href={`mailto:${email}`}>{email} <ArrowUpRight /></a>
          <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail} onBlur={() => setMessage("")}>
            {message === "Email copied" ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <span role="status" data-error={!!message && message !== "Email copied"}>{message}</span>
        <nav aria-label="Social profiles">
          {socials.map(({ label, href }) => {
            const Icon = icons[label];
            return <a key={label} href={href} target="_blank" rel="noreferrer"><Icon /> {label}</a>;
          })}
        </nav>
      </div>
    </div>
  );
}

export default function Home() {
  const { theme, toggle } = useTheme();
  return (
    <div className="personal" id="hero">
      <div className="page-light" aria-hidden="true" />
      <a className="skip" href="#main-content">Skip to content</a>
      <header>
        <a className="initials" aria-label="Rudranil Kesh, home" href="#hero">RK<span>.</span></a>
        <nav aria-label="Main">
          <a href="#projects">Work</a>
          <a className="experience-link" href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="resume-link" href={resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight /></a>
          <button onClick={toggle} aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}>
            <span className="theme-swap" aria-hidden="true"><Sun /><Moon /></span>
          </button>
        </nav>
      </header>
      <main id="main-content">
        <div className="hero-field">
          <Hero />
        </div>
        <Projects />
        <Experience />
        <section id="about">
          <h2>About me</h2>
          <div className="about-copy">
            <p>I’m studying computer applications at Dr. B.C. Roy Academy of Professional Courses in West Bengal.</p>
            <p>These days I’m interested in what happens after you hit a button. Where does a scheduled post go? What happens if a request arrives twice? Those are the kinds of questions I like working through.</p>
            <p>When I close my laptop, I usually pick up my guitar or my camera.</p>
          </div>
          <Resume />
        </section>
        <Skills />
        <Activity />
        <Journal />
      </main>
      <footer id="contact">
        <ContactDetails />
        <a className="signature" href="#hero" aria-label="Rudranil Kesh, back to top"
          onPointerMove={event => {
            if (event.pointerType === "touch") return;
            const link = event.currentTarget;
            const rect = link.getBoundingClientRect();
            link.style.setProperty("--x", `${event.clientX - rect.left}px`);
            link.style.setProperty("--y", `${event.clientY - rect.top}px`);
          }}>
          <svg viewBox="0 0 1020 210" aria-hidden="true">
            <text x="10" y="165" textLength="1000" lengthAdjust="spacingAndGlyphs">
              Rudranil <tspan fontStyle="italic">Kesh</tspan>
            </text>
          </svg>
        </a>
        <CampusWalk />
        <div className="credits">
          <span>© {new Date().getFullYear()} Rudranil Kesh</span>
          <div id="views"><VisitorCounter /><HeroLikeCounter /></div>
          <a href="#hero" aria-label="Back to top"><ArrowUp /></a>
        </div>
      </footer>
    </div>
  );
}
