import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import ScrollStack, { ScrollStackItem } from "./ui/ScrollStack";

const projects = [
  {
    id: 1,
    num: "01",
    title: "Interactive Task Manager",
    difficulty: "Easy",
    date: "Jan–Feb 2025",
    tech: ["JavaScript", "HTML", "CSS"],
    description: "Build a fully interactive Task Manager Application using only HTML, CSS, and Vanilla JavaScript.",
    github: "https://github.com/Rudranilkesh/js_practice/tree/main/DOM/dom_assignment_1",
    live: "https://taskflowrk.vercel.app/",
  },
  {
    id: 2,
    num: "02",
    title: "Karcha tracking",
    difficulty: "Easy",
    date: null,
    tech: ["HTML", "CSS", "JavaScript"],
    description: "is a personal finance tracking web app that runs entirely inside the browser.",
    github: "https://github.com/Rudranilkesh/js_practice/tree/main/DOM/dom_assignment_2",
    live: "https://karchakitnahua.vercel.app",
  },
  {
    id: 3,
    num: "03",
    title: "track-productivity by rajdev...",
    difficulty: "Medium",
    date: null,
    tech: ["JavaScript", "Vite", "Notification System Integrate"],
    description: "A productivity dashboard (Todo, Planner, Goals, Pomodoro, Weather) with an escalating multi-channel notification system — desktop,email — that nags users until overdue tasks get done.",
    github: "https://github.com/Rudranilkesh/js_practice/tree/main/DOM/dom_assignment_3",
    live: "https://track-productivity.vercel.app/",
  },
  {
    id: 4,
    num: "04",
    title: "Assignment 3",
    difficulty: "Medium",
    date: null,
    tech: ["JavaScript", "Flexbox", "Dashboard", "State Management"],
    description: "Interactive dashboard focusing on structured data presentation, tabbed navigation, and user state handling.",
    github: "https://github.com/Rudranilkesh/Assignment3medium",
    live: "https://rudranilkesh.github.io/Assignment3medium/",
  },
  {
    id: 5,
    num: "05",
    title: "Assignment 4",
    difficulty: "Creative",
    date: null,
    tech: ["GSAP", "Typography", "Brutalism", "Interactions"],
    description: "Creative agency-styled project — elegant typography, hover animations, smooth visual flow.",
    github: "https://github.com/Rudranilkesh/assignment4shreyians",
    live: "https://rudranilkesh.github.io/assignment4shreyians/",
  },
  {
    id: 6,
    num: "06",
    title: "Assignment 5",
    difficulty: "Hard",
    date: null,
    tech: ["JavaScript", "Accessibility", "Design Systems", "Web Performance"],
    description: "Complex interface with advanced layouts, dynamic filtering, keyboard-first accessibility, performance optimizations.",
    github: "https://github.com/Rudranilkesh/assignment5hard",
    live: "https://rudranilkesh.github.io/assignment5hard/",
  },
];

const difficultyStyle: Record<string, { border: string; text: string; bg: string; bar: string }> = {
  Hard:     { border: "#FF4D4D", text: "#FF4D4D", bg: "rgba(255,77,77,0.12)",  bar: "#FF4D4D" },
  Medium:   { border: "#F4D03F", text: "#F4D03F", bg: "rgba(244,208,63,0.12)", bar: "#F4D03F" },
  Easy:     { border: "#00FF66", text: "#00FF66", bg: "rgba(0,255,102,0.12)",  bar: "#00FF66" },
  Creative: { border: "#4DA3FF", text: "#4DA3FF", bg: "rgba(77,163,255,0.12)", bar: "#4DA3FF" },
};

const filters = ["All", "Easy", "Medium", "Hard", "Creative"];

/* ── Individual 3-D card ──────────────────────────────────────── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef  = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const style = difficultyStyle[project.difficulty] ?? difficultyStyle.Hard;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { transformPerspective: 800, willChange: "transform" });
    const setRotationY = gsap.quickTo(el, "rotationY", { duration: 0.25, ease: "power3.out" });
    const setRotationX = gsap.quickTo(el, "rotationX", { duration: 0.25, ease: "power3.out" });
    const setDepth = gsap.quickTo(el, "z", { duration: 0.25, ease: "power3.out" });
    const onMove = (e: MouseEvent) => {
      const r  = el.getBoundingClientRect();
      const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      setRotationY(dx * 12);
      setRotationX(-dy * 8);
      setDepth(20);
    };
    const onLeave = () => {
      setRotationY(0);
      setRotationX(0);
      setDepth(0);
      setHovered(false);
    };
    const onEnter = () => setHovered(true);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mouseenter", onEnter);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mouseenter", onEnter);
      gsap.set(el, { willChange: "auto" });
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="project-card-3d flex flex-col h-full border-2 border-border bg-card relative overflow-hidden"
      style={{
        transformStyle: "preserve-3d",
        transition: "box-shadow 0.25s",
        boxShadow: hovered ? `8px 8px 0 ${style.border}` : "none",
      }}
    >
      {/* top accent bar */}
      <div className="h-1 w-full" style={{ background: style.bar }} />

      {/* number watermark */}
      <span
        className="absolute top-3 right-4 font-mono font-bold select-none pointer-events-none"
        style={{ fontSize: "4rem", lineHeight: 1, color: style.bar, opacity: 0.07 }}
      >
        {project.num}
      </span>

      {/* corner number */}
      <div className="absolute top-4 left-4 font-mono text-xs font-bold"
        style={{ color: style.text }}>
        [{project.num}]
      </div>

      <div className="p-6 pt-10 flex flex-col flex-grow">
        {/* title + badge */}
        <div className="flex justify-between items-start mb-3 gap-3">
          <h3 className="text-lg font-bold font-sans leading-snug">{project.title}</h3>
          <span
            className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase whitespace-nowrap shrink-0 border"
            style={{ color: style.text, borderColor: style.border, background: style.bg }}
          >
            {project.difficulty}
          </span>
        </div>

        {project.date && (
          <div className="font-mono text-xs text-muted-foreground mb-3">{project.date}</div>
        )}

        <p className="text-sm text-muted-foreground mb-5 flex-grow leading-relaxed">
          {project.description}
        </p>

        {/* tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span key={t}
              className="px-2 py-0.5 text-[10px] font-mono border font-bold uppercase"
              style={{ color: "hsl(var(--foreground)/0.7)", borderColor: "hsl(var(--border)/0.4)", background: "hsl(var(--muted)/0.5)" }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* progress indicator */}
        <div className="mb-5">
          <div className="flex justify-between font-mono text-[9px] text-muted-foreground mb-1">
            <span>COMPLEXITY</span>
            <span style={{ color: style.text }}>
              {project.difficulty === "Easy" ? "▓▓░░░" : project.difficulty === "Medium" ? "▓▓▓░░" : project.difficulty === "Creative" ? "▓▓▓▓░" : "▓▓▓▓▓"}
            </span>
          </div>
          <div className="h-0.5 bg-border/30 w-full overflow-hidden">
            <motion.div
              className="h-full"
              style={{ background: style.bar }}
              initial={{ width: 0 }}
              whileInView={{
                width: project.difficulty === "Easy" ? "40%" : project.difficulty === "Medium" ? "60%" : project.difficulty === "Creative" ? "80%" : "95%"
              }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.08, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* links */}
        <div className="flex gap-3 mt-auto">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="cyber-button px-4 py-2 text-xs flex-1 text-center font-bold"
              style={{ background: style.bar, borderColor: style.border, color: "#0A0A0A" }}>
              ↗ LIVE
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="cyber-button px-4 py-2 text-xs flex-1 text-center font-bold">
            ⌥ SOURCE
          </a>
        </div>
      </div>

      {/* scan sweep on hover */}
      {hovered && (
        <motion.div
          className="absolute inset-x-0 h-16 pointer-events-none z-20"
          initial={{ top: "-20%" }}
          animate={{ top: "120%" }}
          transition={{ duration: 0.8, ease: "linear" }}
          style={{ background: `linear-gradient(180deg,transparent,${style.bar}18,transparent)` }}
        />
      )}
    </div>
  );
}

/* ── Section ──────────────────────────────────────────────────── */
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter(p =>
    activeFilter === "All" ? true : p.difficulty === activeFilter
  );

  return (
    <section ref={sectionRef} id="projects" className="py-24 border-b-2 border-border bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* heading + filters */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:"-100px" }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground"
              data-text="[02 // PROJECTS]">[02 // PROJECTS]</h2>
            <p className="font-mono text-xs text-muted-foreground mt-2">
              // {projects.length} projects — scroll to explore the stack
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map(f => {
              const active = activeFilter === f;
              const s = f !== "All" ? difficultyStyle[f] : null;
              return (
                <button key={f} onClick={() => setActiveFilter(f)} aria-pressed={active}
                  className="px-4 py-1.5 font-mono text-xs border-2 font-bold uppercase transition-all duration-200"
                  style={{
                    borderColor: active && s ? s.border : "hsl(var(--border))",
                    background: active && s ? s.bg : active ? "hsl(var(--primary)/0.15)" : "hsl(var(--card))",
                    color: active && s ? s.text : active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                    transform: active ? "translate(2px,2px)" : "",
                    boxShadow: !active && s ? `0 0 0 0 ${s.bar}` : "",
                  }}>
                  [{f.toUpperCase()}]
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="projects-stack"
          >
            <ScrollStack>
              {filtered.map((project, i) => (
                <ScrollStackItem key={project.id}>
                  <ProjectCard project={project} index={i} />
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
