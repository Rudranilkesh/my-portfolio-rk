import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    category: "LANGUAGES",
    color: "primary",
    skills: [
      { name: "Python",     level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "C / C++",    level: 75 },
      { name: "Java",       level: 68 },
      { name: "SQL",        level: 73 },
    ],
  },
  {
    category: "BACKEND / WEB",
    color: "secondary",
    skills: [
      { name: "Node.js",    level: 80 },
      { name: "Express.js", level: 77 },
      { name: "ReactJS",    level: 70 },
      { name: "HTML / CSS", level: 88 },
      { name: "EJS",        level: 62 },
    ],
  },
  {
    category: "CORE CONCEPTS",
    color: "success",
    skills: [
      { name: "DSA",            level: 72 },
      { name: "OOP",            level: 80 },
      { name: "Full-Stack Dev", level: 74 },
      { name: "DBMS",           level: 70 },
      { name: "OS",             level: 65 },
    ],
  },
  {
    category: "TOOLS",
    color: "primary",
    skills: [
      { name: "Git / GitHub",     level: 85 },
      { name: "Postman",          level: 75 },
      { name: "Microsoft Office", level: 72 },
    ],
  },
];

const colorMap: Record<string, string> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  success: "#00FF66",
};

const bgMap: Record<string, string> = {
  primary: "hsl(var(--primary) / 0.18)",
  secondary: "hsl(var(--secondary) / 0.18)",
  success: "rgba(0,255,102,0.13)",
};

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const rows = sectionRef.current!.querySelectorAll<HTMLElement>(".skill-bar-row");

      rows.forEach((row, i) => {
        const fromLeft = i % 2 === 0;
        const fill = row.querySelector<HTMLElement>(".skill-bar-fill");
        const targetW = fill?.dataset.level ?? "0";

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });

        tl.fromTo(
          row,
          {
            x: fromLeft ? -180 : 180,
            rotationY: fromLeft ? 30 : -30,
            opacity: 0,
            transformPerspective: 900,
          },
          {
            x: 0,
            rotationY: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
          }
        );

        if (fill) {
          tl.fromTo(
            fill,
            { width: "0%" },
            { width: `${targetW}%`, duration: 0.8, ease: "power2.out" },
            "-=0.3"
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="py-24 border-b-2 border-border" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-14"
        >
          <h2
            className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground"
            data-text="[03 // SKILLS MATRIX]"
          >
            [03 // SKILLS MATRIX]
          </h2>
          <p className="font-mono text-sm text-muted-foreground mt-3">
            // proficiency levels — scroll to load
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="inline-block w-2 h-5"
                  style={{ background: colorMap[group.color] }}
                />
                <h3
                  className="font-mono text-sm font-bold uppercase tracking-widest"
                  style={{ color: colorMap[group.color] }}
                >
                  // {group.category}
                </h3>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-bar-row"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="font-mono text-sm font-bold text-foreground uppercase tracking-wide">
                        {skill.name}
                      </span>
                      <span
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: colorMap[group.color] }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Track */}
                    <div
                      className="relative h-3 w-full border border-border overflow-hidden"
                      style={{ background: "hsl(var(--muted))" }}
                    >
                      {/* 3-D depth line */}
                      <div
                        className="absolute inset-x-0 top-0 h-px opacity-40"
                        style={{ background: "hsl(var(--foreground))" }}
                      />
                      {/* Fill bar */}
                      <div
                        className="skill-bar-fill absolute left-0 top-0 h-full"
                        data-level={skill.level}
                        style={{
                          width: "0%",
                          background: `linear-gradient(90deg, ${colorMap[group.color]}, ${bgMap[group.color]})`,
                          boxShadow: `0 0 10px 1px ${colorMap[group.color]}88`,
                        }}
                      >
                        {/* Shine */}
                        <div
                          className="absolute inset-0 opacity-30"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, transparent 60%)",
                          }}
                        />
                      </div>
                      {/* Tick marks */}
                      {[25, 50, 75].map((tick) => (
                        <div
                          key={tick}
                          className="absolute top-0 bottom-0 w-px opacity-20"
                          style={{
                            left: `${tick}%`,
                            background: "hsl(var(--foreground))",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
