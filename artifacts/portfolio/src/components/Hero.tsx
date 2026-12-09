import { lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiLeetcode, SiX } from "react-icons/si";
import { useTheme } from "@/contexts/ThemeContext";
import TechText from "./ui/TechText";
import { resumeUrl, socials } from "@/data/portfolio";
import { groups } from "./Skills";
import VisitorCounter from "./VisitorCounter";
import HeroLikeCounter from "./HeroLikeCounter";
const HeroQuickLinks = lazy(() => import("./HeroQuickLinks"));

const profiles = {
  GitHub: { Icon: SiGithub, description: "Source code", accent: "github" },
  LinkedIn: { Icon: FaLinkedin, description: "Professional profile", accent: "linkedin" },
  LeetCode: { Icon: SiLeetcode, description: "Coding practice", accent: "leetcode" },
  X: { Icon: SiX, description: "Tech posts", accent: "x" },
} satisfies Record<(typeof socials)[number]["label"], {
  Icon: typeof SiGithub;
  description: string;
  accent: string;
}>;
export default function Hero() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [enhanced, setEnhanced] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  useEffect(() => {
    const media = matchMedia(
      "(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnhanced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const word = (text: string) => (
    <div className={`flow-word flow-word-${text.toLowerCase()}`}>
      <span
        className={
          enhanced && !reduced
            ? "flow-word-fallback is-enhanced"
            : "flow-word-fallback"
        }
      >
        {text}
      </span>
      {enhanced && !reduced && (
        <div className="flow-word-canvas" aria-hidden="true">
          <TechText
            text={text}
            fontWeight={700}
            fontSize={420}
            fitText={text}
            align="left"
            color={theme === "dark" ? "#f5f5f5" : "#101722"}
            accentColor={theme === "dark" ? "#F4D03F" : "#005bd8"}
            introDuration={1.6}
            specks={8}
            labels={false}
            draggable={false}
            reach={110}
          />
        </div>
      )}
    </div>
  );
  return (
    <section
      id="hero"
      className="flow-hero flow-shell"
      aria-labelledby="hero-name"
    >
      <div className="flow-index">
        <div className="flow-hero-lead">
          <p className="flow-eyebrow">Backend developer & BCA student</p>
          <a className="flow-button is-primary" href="#projects">
            View selected work <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="flow-hero-status">
          <div>WEST BENGAL, INDIA<br /><span className="flow-available">● OPEN TO WORK</span></div>
          <div id="views" className="flow-hero-metrics" aria-label="Portfolio views and appreciation">
            <VisitorCounter />
            <HeroLikeCounter />
          </div>
        </div>
      </div>
      <h1 id="hero-name" className="sr-only">
        Rudranil Kesh — backend developer
      </h1>
      <div className="flow-wordmark" aria-hidden="true">
        {word("RUDRANIL")}
        <div className="flow-name-bottom">
          <figure className="flow-portrait">
            <img
              src="/assets/images/portrait-384.webp"
              srcSet="/assets/images/portrait-384.webp 384w, /assets/images/portrait-768.webp 768w"
              sizes="(min-width:768px) 24vw, 38vw"
              width="768"
              height="768"
              alt=""
              fetchPriority="high"
            />
            <figcaption>RK_01 / DEVELOPER</figcaption>
          </figure>
          {word("KESH")}
          <span className="flow-name-symbol">✳</span>
        </div>
      </div>
      <div className="flow-hero-intro" id="about">
        <div>
          <p className="flow-current">
            APIs, web apps, and <span>everything in between_</span>
          </p>
        </div>
        <div>
          <p className="flow-bio">
            I build backend services and the interfaces that use them. My
            projects include a social publishing workspace, a URL shortener,
            and a task board.
          </p>
          <p className="flow-bio flow-muted">
            Away from the keyboard, I play guitar and take photos.
          </p>
        </div>
        <div className="flow-hero-cta">
          <a
            className="flow-button"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View résumé <span>↗</span>
          </a>
          <button
            className="flow-text-button"
            aria-expanded={directoryOpen}
            aria-controls="quick-directory"
            onClick={() => setDirectoryOpen(!directoryOpen)}
          >
            {directoryOpen ? "Close" : "Open"} quick-link directory{" "}
            {directoryOpen ? "−" : "+"}
          </button>
        </div>
        <nav className="flow-profile-links" aria-label="Social and coding profiles">
          <ul>
            {socials.map(({ label, href }) => {
              const { Icon, description, accent } = profiles[label];
              return (
                <li key={label}>
                  <a
                    className="flow-profile-link"
                    data-platform={accent}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="flow-profile-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="flow-profile-text">
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </span>
                    <ArrowUpRight className="flow-profile-arrow" size={16} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {directoryOpen && (
        <div id="quick-directory" className="flow-directory">
          <Suspense fallback={<p role="status">Opening directory…</p>}>
            <HeroQuickLinks
              onScrollTo={(id) =>
                document
                  .querySelector(id)
                  ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" })
              }
            />
          </Suspense>
        </div>
      )}
      <div className="flow-marquee" role="region" aria-label="Skills and languages" tabIndex={0}>
        <div className="flow-marquee-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {groups.flatMap(({ tools }) => tools).map((skill) => (
                <li key={skill}>{skill}<span aria-hidden="true">✳</span></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
