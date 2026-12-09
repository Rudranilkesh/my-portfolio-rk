import { lazy, Suspense, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiLeetcode, SiX } from "react-icons/si";
import { resumeUrl, socials } from "@/data/portfolio";
import { groups } from "./Skills";
import VisitorCounter from "./VisitorCounter";
import HeroLikeCounter from "./HeroLikeCounter";
import HeroVoiceIntro from "./HeroVoiceIntro";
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

function positionNameArc(event: PointerEvent<HTMLHeadingElement>) {
  if (event.pointerType === "touch") return;

  const name = event.currentTarget;
  const bounds = name.getBoundingClientRect();
  name.style.setProperty("--name-x", `${event.clientX - bounds.left}px`);
  name.style.setProperty("--name-y", `${event.clientY - bounds.top}px`);
  name.dataset.arc = "active";
}

export default function Hero({ introReady }: { introReady: boolean }) {
  const reduced = useReducedMotion();
  const [directoryOpen, setDirectoryOpen] = useState(false);
  return (
    <section
      id="hero"
      className="flow-hero flow-shell"
      aria-labelledby="hero-name"
    >
      <div className="flow-hero-stage">
        <div className="flow-index">
          <p className="flow-eyebrow"><span>●</span> Backend developer &amp; BCA student</p>
          <div className="flow-hero-status">
            <div>WEST BENGAL, INDIA<br /><span className="flow-available">OPEN TO WORK</span></div>
            <div id="views" className="flow-hero-metrics" aria-label="Portfolio views and appreciation">
              <VisitorCounter />
              <HeroLikeCounter />
            </div>
          </div>
        </div>
        <figure className="flow-portrait">
          <img
            src="/assets/images/hero-portrait-384.webp"
            srcSet="/assets/images/hero-portrait-384.webp 384w, /assets/images/hero-portrait-768.webp 768w"
            sizes="(min-width:768px) 460px, 80vw"
            width="768"
            height="722"
            alt="Portrait of Rudranil Kesh"
            fetchPriority="high"
          />
        </figure>
        <h1
          id="hero-name"
          className="flow-wordmark"
          onPointerMove={reduced ? undefined : positionNameArc}
          onPointerLeave={(event) => delete event.currentTarget.dataset.arc}
          onPointerCancel={(event) => delete event.currentTarget.dataset.arc}
        >
          <span>Rudranil <em>Kesh</em></span>
          <span className="flow-name-lit" aria-hidden="true">Rudranil <em>Kesh</em></span>
          <svg className="flow-name-arc" viewBox="0 0 96 96" aria-hidden="true">
            <path d="M 13 35 A 37 37 0 0 1 71 19 M 85 57 A 38 38 0 0 1 29 81" />
            <path d="M 23 61 A 29 29 0 0 1 27 29 M 61 23 A 29 29 0 0 1 76 56" />
            <circle cx="71" cy="19" r="2" />
            <circle cx="29" cy="81" r="2" />
          </svg>
        </h1>
        <p className="flow-hero-summary">I build backend services, web apps, and AI tools.</p>
        <div className="flow-hero-actions">
          <a className="flow-button is-primary" href="#projects">
            Explore my work <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="flow-button flow-hero-contact" href="#contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <HeroVoiceIntro ready={introReady} />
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
