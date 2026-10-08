import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    degree: "BCA",
    institution: "Dr. B.C. Roy Academy of Professional Courses",
    period: "Aug 2024–Aug 2028",
    score: "CGPA: 7.85",
    color: "#F4D03F",
  },
  {
    degree: "XII Commerce",
    institution: "Durgapur Projects Boys High School",
    period: "2022–2024",
    score: "89%",
    color: "#4DA3FF",
  },
  {
    degree: "X",
    institution: "Suren Chandra Modern School",
    period: "2009–2022",
    score: "79.71%",
    color: "#00FF66",
  },
];

const certifications = [
  {
    label: "Python Programming",
    issuer: "GeeksforGeeks",
    color: "#F4D03F",
    url: "https://www.geeksforgeeks.org/certificate/318de0dbbbe4a65a9138c99a2107238d",
  },
  {
    label: "Full-Stack Development",
    issuer: "Udemy",
    color: "#4DA3FF",
    url: "https://www.udemy.com/certificate/UC-0e0496f4-974b-4a43-9d33-f7fcedcc14b7/",
  },
];

/* individual card with wave + 3-D tilt */
function EduCard({
  item,
  index,
  fromLeft,
}: {
  item: (typeof education)[0];
  index: number;
  fromLeft: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  /* 3-D tilt on hover */
  useEffect(() => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { transformPerspective: 700, willChange: "transform" });
    const setRotationY = gsap.quickTo(el, "rotationY", { duration: 0.25, ease: "power3.out" });
    const setRotationX = gsap.quickTo(el, "rotationX", { duration: 0.25, ease: "power3.out" });
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      setRotationY(dx * 14);
      setRotationX(-dy * 10);
    };
    const onLeave = () => { setRotationY(0); setRotationX(0); };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { willChange: "auto" });
    };
  }, []);

  return (
    /* outer: scroll entrance */
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -80 : 80, rotateY: fromLeft ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.15, type: "spring", stiffness: 80 }}
      className="relative py-6"
      style={{ perspective: 800 }}
    >
      {/* connector dot — absolutely centered on the timeline line */}
      <div
        className="hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-border bg-card z-10"
        style={{ boxShadow: `2px 2px 0 ${item.color}` }}
      >
        <motion.span
          className="w-2.5 h-2.5"
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
          style={{ background: item.color, display: "block" }}
        />
      </div>

      {/* inner: continuous wave float, positioned to alternating side */}
      <motion.div
        ref={cardRef}
        animate={{ y: [0, -12, 0, -6, 0] }}
        transition={{
          duration: 4 + index * 0.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.6,
        }}
        className={`w-full md:w-[calc(50%-2.5rem)] relative cursor-default ${
          fromLeft ? "md:ml-auto" : "md:mr-auto"
        }`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="border-2 border-border bg-card p-6 relative overflow-hidden"
          style={{ boxShadow: `4px 4px 0 ${item.color}` }}
        >
          {/* top accent */}
          <div className="absolute top-0 inset-x-0 h-0.5" style={{ background: item.color }} />

          {/* scan sweep */}
          <motion.div
            className="absolute inset-x-0 h-8 pointer-events-none"
            animate={{ y: [-32, 320] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 2 + index,
            }}
            style={{
              background: `linear-gradient(180deg,transparent,${item.color}22,transparent)`,
            }}
          />

          {/* corner bracket */}
          <div
            className="absolute top-0 right-0 w-5 h-5 pointer-events-none"
            style={{
              borderTop: `2px solid ${item.color}`,
              borderRight: `2px solid ${item.color}`,
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-5 h-5 pointer-events-none"
            style={{
              borderBottom: `2px solid ${item.color}`,
              borderLeft: `2px solid ${item.color}`,
            }}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
            <h4 className="font-bold text-xl font-sans">{item.degree}</h4>
            <span
              className="font-mono text-xs px-2 py-1 border w-fit"
              style={{
                color: item.color,
                borderColor: `${item.color}60`,
                background: `${item.color}12`,
              }}
            >
              {item.period}
            </span>
          </div>
          <div className="text-muted-foreground text-sm font-mono mb-4">
            {item.institution}
          </div>
          <div
            className="font-mono text-sm pt-3 border-t"
            style={{ borderColor: "hsl(var(--border)/0.3)" }}
          >
            &gt; SCORE:{" "}
            <span style={{ color: item.color }} className="font-bold">
              {item.score}
            </span>
          </div>

          {/* node id */}
          <div
            className="absolute bottom-2 right-3 font-mono text-[9px]"
            style={{ color: item.color, opacity: 0.5 }}
          >
            NODE_{String(index + 1).padStart(2, "0")}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);

  /* GSAP: draw timeline line + cert cards slide in */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const line = sectionRef.current?.querySelector<HTMLElement>(".timeline-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.4,
            ease: "power2.inOut",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: line,
              start: "top 75%",
              end: "bottom 25%",
              scrub: 0.8,
            },
          }
        );
      }

      gsap.fromTo(
        ".cert-card",
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cert-list",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="resume" className="py-24 border-b-2 border-border bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex justify-between items-end"
        >
          <div>
            <h2
              className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground"
              data-text="[04 // RESUME]"
            >
              [04 // RESUME]
            </h2>
            <p className="font-mono text-xs text-muted-foreground mt-2">
              // cards float in wave · hover for 3D tilt
            </p>
          </div>
          <a
            href="/Rudranil_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block cyber-button px-6 py-3 text-sm font-bold bg-primary text-primary-foreground border-primary text-center"
          >
            [DOWNLOAD CV]
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">

          {/* ── education timeline ── */}
          <div className="lg:col-span-8">
            <h3 className="font-mono text-secondary mb-8 text-lg">
              &gt; EDUCATION_TIMELINE
            </h3>

            <div className="relative">
              {/* vertical line */}
              <div
                className="timeline-line hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5"
                style={{
                  background:
                    "linear-gradient(to bottom,transparent,hsl(var(--border)) 20%,hsl(var(--border)) 80%,transparent)",
                  transformOrigin: "top center",
                }}
              />

              {education.map((item, index) => (
                <EduCard
                  key={index}
                  item={item}
                  index={index}
                  fromLeft={index % 2 === 0}
                />
              ))}
            </div>
          </div>

          {/* ── certifications ── */}
          <div className="lg:col-span-4 space-y-10">
            <div>
              <h3 className="font-mono text-secondary mb-8 text-lg">
                &gt; CERTIFICATIONS
              </h3>
              <div className="cert-list space-y-4">
                {certifications.map((cert, index) => (
                  <a
                    key={index}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-card block border-2 border-border bg-card p-5 relative overflow-hidden group cursor-pointer hover:border-primary transition-colors duration-200"
                    style={{ boxShadow: `4px 4px 0 ${cert.color}` }}
                  >
                    {/* wave float */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      animate={{ opacity: [0, 0.06, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 1,
                      }}
                      style={{ background: cert.color }}
                    />

                    <div className="flex items-start gap-4">
                      <div
                        className="w-7 h-7 border flex items-center justify-center shrink-0"
                        style={{
                          borderColor: cert.color,
                          background: `${cert.color}15`,
                          color: cert.color,
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-mono text-sm font-bold text-foreground">
                          {cert.label}
                        </div>
                        <div
                          className="font-mono text-xs mt-1"
                          style={{ color: cert.color }}
                        >
                          — {cert.issuer}
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* mobile download */}
            <a
              href="/Rudranil_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden block w-full cyber-button px-6 py-4 text-center text-sm font-bold bg-primary text-primary-foreground border-primary"
            >
              [DOWNLOAD CV]
            </a>

            {/* active status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-border/40 bg-card/50 p-5 font-mono text-xs space-y-2"
            >
              <p className="text-[#00FF66]">● CURRENTLY ENROLLED</p>
              <p className="text-muted-foreground">
                Pursuing BCA at Dr. B.C. Roy Academy
              </p>
              <p className="text-muted-foreground">
                Expected graduation: <span className="text-primary">Aug 2028</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
