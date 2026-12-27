import { lazy, memo, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Play, Plus, RotateCcw, X } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import SpotlightCard from "./ui/SpotlightCard";

function AgentraDemo() {
  const [failed, setFailed] = useState(false);
  if (failed) return <p role="alert">Video unavailable. Try replaying or open the live demo.</p>;
  return (
    <video
      aria-label="Agentra demo. Create a research agent, choose its tools and check the source of its answer."
      src="/assets/projects/agentra-launch.mp4"
      poster="/assets/projects/agentra-poster.webp"
      width="1080" height="1350" autoPlay muted playsInline controls
      onError={() => setFailed(true)}
    />
  );
}

const demos = {
  agentra: {
    description: "From a research question to a cited answer in Agentra. 30 seconds, silent.",
    Demo: AgentraDemo,
  },
  social: {
    description: "Simulation of linking LinkedIn, drafting with AI and publishing on schedule.",
    Demo: lazy(() => import("./link-demo/SocialDemo")),
  },
  links: {
    description: "Demo only. The link is shortened and copied in the animation.",
    Demo: lazy(() => import("./link-demo")),
  },
};

const ProjectEntry = memo(function ProjectEntry({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [take, setTake] = useState(0);
  const { Demo, description } = demos[project.preview];
  const label = `demo-${project.id}`;
  const isVideo = project.preview === "agentra";
  function watch() {
    setTake(1);
    dialog.current?.showModal();
  }
  return (
    <article>
      <Preview project={project} watch={watch} />
      <div className="work-copy" id={`work-${project.id}`}>
        <h3><a href={project.live} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight /></a></h3>
        <p>{project.description}</p>
        <p className="work-tech">{project.tech.join("  ·  ")}</p>
        <details>
          <summary>How I built it <Plus size={17} /></summary>
          <p>{project.note}</p>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          {isVideo && <AgentraScreens />}
        </details>
        <div className="project-links">
          <button type="button" className="watch-link" aria-label={`Watch demo of ${project.title}`} aria-haspopup="dialog" onClick={watch}>
            <Play size={14} fill="currentColor" /> Watch demo
          </button>
          <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
          <a href={project.github} target="_blank" rel="noreferrer"><Github /> Code</a>
        </div>
      </div>
      <dialog ref={dialog} className="link-theater" data-video={isVideo} aria-labelledby={label} onClose={() => setTake(0)}>
        <div className="demo-bar">
          <strong id={label}>{project.title}</strong>
          <button type="button" aria-label="Close demo" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </div>
        <div className="demo-frame" aria-hidden={isVideo ? undefined : true}>
          {take > 0 && <Suspense fallback={<span>Loading demo…</span>}><Demo key={take} /></Suspense>}
        </div>
        <div className="demo-bar">
          <p>{description}</p>
          <button type="button" className="demo-replay" onClick={() => setTake(n => n + 1)}><RotateCcw size={15}/> Replay</button>
        </div>
      </dialog>
    </article>
  );
});

function AgentraScreens() {
  return (
    <div className="agentra-screens">
      <a href="/assets/projects/agentra-dashboard.webp" target="_blank" rel="noreferrer">
        <img src="/assets/projects/agentra-dashboard.webp" width="1180" height="570" alt="Assign a task to a bot and see completed and running tasks" loading="lazy" />
        Dashboard <ArrowUpRight />
      </a>
      <a href="/assets/projects/agentra-run.webp" target="_blank" rel="noreferrer">
        <img src="/assets/projects/agentra-run.webp" width="1250" height="590" alt="Research Bot’s search steps, cited source and completed result" loading="lazy" />
        Execution timeline <ArrowUpRight />
      </a>
    </div>
  );
}

function Preview({ project, watch }: { project: Project; watch: () => void }) {
  const host = new URL(project.live).hostname;
  const suffix = host.indexOf(".");
  return (
    <div className={`work-art art-${project.preview}`}>
      <div className="work-wash">
        <svg className="work-etching" viewBox="0 0 600 450" fill="none" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d={`M -30 ${50 + i * 9} C 200 ${260 - i * 16}, 335 ${-150 + i * 5}, 640 ${92 + i * 9}
              M -30 ${290 + i * 10} C 200 ${250 + i * 13}, 410 ${650 - i * 12}, 640 ${190 + i * 7}`} />
          ))}
        </svg>
      </div>
      <button type="button" className="work-print" onClick={watch} aria-haspopup="dialog" tabIndex={-1} aria-label={`Play ${project.title} preview`}>
        <span className="print-bar">
          <i />
          <span className="print-host" title={host}><span>{host.slice(0, suffix)}</span>{host.slice(suffix)}</span>
          <Play fill="currentColor" />
        </span>
        <SpotlightCard>
          <img src={`/assets/projects/${project.image}`} alt="" loading="lazy" decoding="async" width="1280" height="720"
            onError={event => { event.currentTarget.hidden = true; }} />
        </SpotlightCard>
      </button>
    </div>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = section.current!;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Leave each preview in flow until every layer is ready to paint.
      const images = Array.from(root.querySelectorAll<HTMLImageElement>(".work-print img"));
      const ready = images.map(image => {
        image.loading = "eager";
        return image.decode();
      });
      Promise.all([import("./projectMotion"), Promise.allSettled(ready)]).then(([{ projectMotion }]) => {
        if (!cancelled) dispose = projectMotion(root, setCurrent);
      }).catch(() => { /* Keep inline previews if the motion chunk is unavailable. */ });
    }, { rootMargin: "600px" });
    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <section id="projects" ref={section}>
      <div className="work-heading">
        <h2>Selected <em>work</em></h2>
        <nav aria-label="Selected projects">
          {projects.map((project, index) => (
            <a key={project.id} href={`#work-${project.id}`} aria-current={index === current ? "location" : undefined}>{project.title}</a>
          ))}
        </nav>
      </div>
      <div className="work-list" style={{ gridTemplateRows: `repeat(${projects.length}, auto)` }}>
        {projects.map(project => <ProjectEntry key={project.id} project={project} />)}
      </div>
    </section>
  );
}
