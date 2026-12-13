import { lazy, Suspense, useRef, useState } from "react";
import { ArrowUpRight, Github, Play, RotateCcw, X } from "lucide-react";
import { projects } from "@/data/portfolio";
import AnimatedContent from "./ui/AnimatedContent";
import SpotlightCard from "./ui/SpotlightCard";

const demos = [
  {
    title: "SocialSync AI",
    description: "Simulation of linking LinkedIn, drafting with AI and publishing on schedule.",
    Demo: lazy(() => import("./link-demo/SocialDemo")),
  },
  {
    title: "URL Shortener",
    description: "Demo only. The link is shortened and copied in the animation.",
    Demo: lazy(() => import("./link-demo")),
  },
];

function Walkthrough() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [take, setTake] = useState(0);
  const [active, setActive] = useState(demos[0]);
  const { Demo, title, description } = active;
  return (
    <>
      <div className="work-demos">
        {demos.map(demo => (
          <button key={demo.title} type="button" className="watch-link" aria-haspopup="dialog" onClick={() => {
            setActive(demo);
            setTake(1);
            dialog.current?.showModal();
          }}><Play size={15} fill="currentColor" /> Watch {demo.title}</button>
        ))}
      </div>
      <dialog ref={dialog} className="link-theater" aria-labelledby="demo-title" onClose={() => setTake(0)}>
        <div className="demo-bar">
          <strong id="demo-title">{title}</strong>
          <button type="button" aria-label="Close demo" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </div>
        <div className="demo-frame" aria-hidden="true">
          {take > 0 && <Suspense fallback={<span>Loading demo…</span>}><Demo key={take} /></Suspense>}
        </div>
        <div className="demo-bar">
          <p>{description}</p>
          <button type="button" className="demo-replay" onClick={() => setTake(n => n + 1)}><RotateCcw size={15}/> Replay</button>
        </div>
      </dialog>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="work-heading"><h2>Selected work</h2><Walkthrough /></div>
      <div className="work-grid">
        {projects.map(project => (
          <AnimatedContent key={project.id}>
            <article>
              <a href={project.live} target="_blank" rel="noreferrer">
                <SpotlightCard>
                  <img src={`/assets/projects/${project.id}.jpg`} alt="" loading="lazy" />
                </SpotlightCard>
                <h3>{project.title} <ArrowUpRight /></h3>
              </a>
              <p>{project.description}</p>
              <details>
                <summary>How I built it</summary>
                <p>{project.note}</p>
                <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              </details>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
                <a href={project.github} target="_blank" rel="noreferrer"><Github /> Code</a>
              </div>
            </article>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
