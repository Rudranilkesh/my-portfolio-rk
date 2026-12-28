import { lazy, memo, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Play, Plus, Square } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import SpotlightCard from "./ui/SpotlightCard";

function AgentraDemo() {
  const [state, setState] = useState<"loading" | "playing" | "failed">("loading");
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current!;
    player.play().catch(() => {
      if (player.isConnected && player.paused) setState("failed");
    });
  }, []);

  if (state === "failed") return <p className="preview-error" role="alert">Preview unavailable. Open the live demo.</p>;
  return (
    <video ref={video} src="/assets/projects/agentra-launch.mp4"
      width="1080" height="1350" muted playsInline loop
      data-ready={state === "playing"}
      onPlaying={() => setState("playing")} onError={() => setState("failed")} />
  );
}

const demos = {
  agentra: AgentraDemo,
  social: lazy(() => import("./link-demo/SocialDemo")),
  links: lazy(() => import("./link-demo")),
};

type PreviewProps = {
  project: Project;
  current: boolean;
  playing: boolean;
  play: (id: Project["id"] | null) => void;
};

const ProjectEntry = memo(function ProjectEntry(props: PreviewProps) {
  const { project } = props;
  return (
    <article>
      <Preview {...props} />
      <div className="work-copy" id={`work-${project.id}`}>
        <h3><a href={project.live} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight /></a></h3>
        <p>{project.description}</p>
        <p className="work-tech">{project.tech.join("  ·  ")}</p>
        <details>
          <summary>How I built it <Plus size={17} /></summary>
          <p>{project.note}</p>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          {project.preview === "agentra" && <AgentraScreens />}
        </details>
        <div className="project-links">
          <a className="live-link" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
          <a href={project.github} target="_blank" rel="noreferrer"><Github /> Code</a>
        </div>
      </div>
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

function Preview({ project, current, playing, play }: PreviewProps) {
  const Demo = demos[project.preview];
  const control = useRef<HTMLButtonElement>(null);
  const stop = () => play(null);

  useEffect(() => {
    if (!playing) return;
    const button = control.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) play(null);
    });
    const hide = () => { if (document.hidden) play(null); };
    observer.observe(button);
    document.addEventListener("visibilitychange", hide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
    };
  }, [playing, play]);

  const host = new URL(project.live).hostname;
  const suffix = host.indexOf(".");
  return (
    <div className={`work-art art-${project.preview}`} data-current={current} data-playing={playing}>
      <div className="work-wash">
        <svg className="work-etching" viewBox="0 0 600 450" fill="none" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d={`M -30 ${50 + i * 9} C 200 ${260 - i * 16}, 335 ${-150 + i * 5}, 640 ${92 + i * 9}
              M -30 ${290 + i * 10} C 200 ${250 + i * 13}, 410 ${650 - i * 12}, 640 ${190 + i * 7}`} />
          ))}
        </svg>
      </div>
      <div className="work-print" aria-hidden="true">
        <span className="print-bar">
          <i />
          <span className="print-host" title={host}><span>{host.slice(0, suffix)}</span>{host.slice(suffix)}</span>
          {playing ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
        </span>
        <SpotlightCard>
          <img src={`/assets/projects/${project.image}`} alt="" loading="lazy" decoding="async" width="1280" height="720"
            onError={event => { event.currentTarget.hidden = true; }} />
        </SpotlightCard>
      </div>
      {playing && (
        <div className="work-film" data-ss-wide="" data-ss-fill="">
          <Suspense fallback={null}><Demo /></Suspense>
        </div>
      )}
      <button ref={control} type="button" className="preview-control"
        aria-label={`${playing ? "Stop" : "Play"} ${project.title} preview`}
        onPointerEnter={event => {
          if (event.pointerType === "mouse" && !event.buttons && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            play(project.id);
          }
        }}
        onPointerLeave={event => { if (playing && event.pointerType === "mouse") stop(); }}
        onClick={() => play(playing ? null : project.id)}
        onBlur={() => { if (playing) stop(); }}
        onKeyDown={event => { if (event.key === "Escape" && playing) stop(); }}
      />
    </div>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const [playing, play] = useState<Project["id"] | null>(null);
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
        if (!cancelled) dispose = projectMotion(root, index => {
          if (root.hasAttribute("data-stack")) {
            play(id => id === projects[index].id ? id : null);
          }
          setCurrent(index);
        });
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
        {projects.map((project, index) => (
          <ProjectEntry key={project.id} project={project} current={index === current}
            playing={playing === project.id} play={play} />
        ))}
      </div>
    </section>
  );
}
