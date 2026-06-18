import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import photoPath from "@assets/image_1781379530485.png";
import HeroCanvas from "./HeroCanvas";
import VisitorCounter from "./VisitorCounter";
import gsap from "gsap";

/* ── Floating data chip ───────────────────────────────────────── */
function Chip({ label, color, delay, x, y }: { label: string; color: string; delay: number; x: string; y: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 12 }}
      style={{ position: "absolute", left: x, top: y, zIndex: 30 }}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotateZ: [-2, 2, -2] }}
        transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="px-2 py-1 font-mono text-[10px] font-bold uppercase border whitespace-nowrap"
        style={{ borderColor: color, color, background: `${color}18`, boxShadow: `0 0 10px ${color}44` }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

/* ── Typewriter ───────────────────────────────────────────────── */
function Typewriter({ texts }: { texts: string[] }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = texts[idx];
    let t: ReturnType<typeof setTimeout> | undefined;

    if (!deleting && displayed.length < target.length) {
      t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === target.length) {
      t = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % texts.length);
    }

    return () => { if (t !== undefined) clearTimeout(t); };
  }, [displayed, deleting, idx, texts]);

  return (
    <span>
      {displayed}
      <span className="inline-block w-0.5 h-5 bg-primary ml-0.5 align-middle animate-pulse" />
    </span>
  );
}

/* ── Main Hero ────────────────────────────────────────────────── */
export default function Hero() {
  const cardRef    = useRef<HTMLDivElement>(null);
  const photoRef   = useRef<HTMLDivElement>(null);
  const heroRef    = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  /* spring mouse values for parallax */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 80, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 80, damping: 20 });

  /* parallax transforms for text layer */
  const textX = useTransform(springX, [-1, 1], [-12, 12]);
  const textY = useTransform(springY, [-1, 1], [-8,   8]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 400);
    return () => clearTimeout(timer);
  }, []);

  /* 3D tilt on photo card */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      gsap.to(card, {
        rotationY:  dx * 18,
        rotationX: -dy * 14,
        duration: 0.35,
        ease: "power2.out",
        transformPerspective: 900,
        transformOrigin: "center center",
      });
    };
    const onLeave = () => {
      gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
    };
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => { card.removeEventListener("mousemove", onMove); card.removeEventListener("mouseleave", onLeave); };
  }, []);

  /* global mouse → parallax values */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      rawX.set((e.clientX - rect.left) / rect.width  * 2 - 1);
      rawY.set((e.clientY - rect.top)  / rect.height * 2 - 1);
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden border-b-2 border-border pt-12 lg:pt-0"
    >
      {/* ── Background canvas ── */}
      <HeroCanvas />

      {/* ── Perspective grid overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "linear-gradient(hsl(var(--foreground)/0.04) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--foreground)/0.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(800px) rotateX(8deg)",
          transformOrigin: "top center",
        }}
      />

      {/* ── Scanlines ── */}
      <div className="pointer-events-none absolute inset-0 scanline opacity-[0.03] z-20" />

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative grid lg:grid-cols-12 gap-12 items-center py-16">

        {/* LEFT: text */}
        <motion.div
          ref={textRef}
          style={{ x: textX, y: textY }}
          className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1"
        >
          {/* status chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 text-xs sm:text-sm font-mono text-secondary mb-2 uppercase"
          >
            {["STATUS: ACTIVE_DEVELOPMENT", "LOCATION: WB_INDIA", "OPEN_TO_WORK: TRUE"].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="border border-secondary/30 bg-secondary/10 px-2 py-1"
              >
                [{t}]
              </motion.span>
            ))}
          </motion.div>

          {/* 3-D stacked name */}
          <div className="relative">
            {/* shadow layers for 3D depth */}
            {[4, 3, 2, 1].map((n) => (
              <div
                key={n}
                className="absolute select-none pointer-events-none font-bold leading-none tracking-tight uppercase"
                style={{
                  fontSize: "clamp(3rem,8vw,7.5rem)",
                  top: n * 3,
                  left: n * 3,
                  color: n === 4 ? "hsl(var(--primary)/0.15)" : n === 3 ? "hsl(var(--primary)/0.2)" : n === 2 ? "hsl(var(--primary)/0.3)" : "hsl(var(--primary)/0.5)",
                }}
              >
                RUDRANIL<br />KESH
              </div>
            ))}
            <motion.h1
              initial={{ opacity: 0, x: -40, rotateY: -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 100 }}
              className="relative text-foreground font-bold leading-none tracking-tight uppercase"
              style={{
                fontSize: "clamp(3rem,8vw,7.5rem)",
                textShadow: "0 0 40px hsl(var(--primary)/0.2)",
              }}
            >
              RUDRANIL<br />KESH
            </motion.h1>
          </div>

          {/* typewriter role */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="font-mono text-lg sm:text-xl text-primary max-w-2xl"
          >
            &gt;&gt; {loaded && (
              <Typewriter texts={[
                "BACKEND_DEVELOPER",
                "BCA_STUDENT",
                "SYSTEM_BUILDER",
                "GUITARIST + PHOTOGRAPHER",
              ]} />
            )}
          </motion.p>

          {/* sub line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="font-mono text-sm text-muted-foreground"
          >
            // building things that run fast, scale well, and look sharp
          </motion.p>

          {/* animated stat row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-6 font-mono text-xs uppercase"
          >
            {[
              { val: "5+", label: "Projects" },
              { val: "3+", label: "Languages" },
              { val: "7.85", label: "CGPA" },
            ].map(({ val, label }) => (
              <div key={label} className="flex flex-col items-start">
                <span className="text-2xl font-bold text-primary">{val}</span>
                <span className="text-muted-foreground">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* visitor counter */}
          <div className="inline-block mt-2">
            <VisitorCounter />
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <a
              href="/Rudranil_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-button px-6 py-3 text-sm font-bold bg-primary text-primary-foreground border-primary text-center"
            >
              [DOWNLOAD CV]
            </a>
            <button onClick={() => handleScrollTo("#projects")} className="cyber-button px-6 py-3 text-sm font-bold">
              [VIEW PROJECTS]
            </button>
            <button onClick={() => handleScrollTo("#contact")} className="cyber-button px-6 py-3 text-sm font-bold text-secondary border-secondary hover:bg-secondary/10">
              [CONTACT OPERATOR]
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT: 3-D photo card */}
        <motion.div
          initial={{ opacity: 0, x: 60, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 80 }}
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          style={{ perspective: 1000 }}
        >
          <div
            ref={cardRef}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
            style={{ transformStyle: "preserve-3d", cursor: "pointer" }}
          >
            {/* floating chips around the card */}
            <Chip label="Node.js"    color="#00FF66" delay={0.9}  x="-30%"  y="10%" />
            <Chip label="Python"     color="#4DA3FF" delay={1.1}  x="105%"  y="15%" />
            <Chip label="Express"    color="#F4D03F" delay={1.3}  x="-20%"  y="80%" />
            <Chip label="ReactJS"    color="#4DA3FF" delay={1.5}  x="100%"  y="70%" />
            <Chip label="BCA ▸ 7.85" color="#F4D03F" delay={1.7} x="20%"   y="-14%" />

            {/* outer glow ring */}
            <motion.div
              className="absolute -inset-6 rounded-none -z-10"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: "radial-gradient(ellipse,hsl(var(--secondary)/0.35) 0%,transparent 70%)" }}
            />

            {/* corner brackets — top-left */}
            <motion.div
              className="absolute top-0 left-0 pointer-events-none z-30"
              initial={{ width: 0, height: 0 }}
              animate={{ width: 28, height: 28 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              style={{ borderTop: "3px solid hsl(var(--primary))", borderLeft: "3px solid hsl(var(--primary))" }}
            />
            {/* corner brackets — top-right */}
            <motion.div
              className="absolute top-0 right-0 pointer-events-none z-30"
              initial={{ width: 0, height: 0 }}
              animate={{ width: 28, height: 28 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              style={{ borderTop: "3px solid hsl(var(--primary))", borderRight: "3px solid hsl(var(--primary))" }}
            />
            {/* corner brackets — bottom-left */}
            <motion.div
              className="absolute bottom-0 left-0 pointer-events-none z-30"
              initial={{ width: 0, height: 0 }}
              animate={{ width: 28, height: 28 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              style={{ borderBottom: "3px solid hsl(var(--primary))", borderLeft: "3px solid hsl(var(--primary))" }}
            />
            {/* corner brackets — bottom-right */}
            <motion.div
              className="absolute bottom-0 right-0 pointer-events-none z-30"
              initial={{ width: 0, height: 0 }}
              animate={{ width: 28, height: 28 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              style={{ borderBottom: "3px solid hsl(var(--primary))", borderRight: "3px solid hsl(var(--primary))" }}
            />

            {/* scan-line sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
              style={{ background: "transparent" }}
            >
              <motion.div
                className="absolute inset-x-0 h-12"
                animate={{ top: ["-10%", "110%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
                style={{
                  background: "linear-gradient(180deg, transparent 0%, hsl(var(--secondary)/0.15) 50%, transparent 100%)",
                }}
              />
            </motion.div>

            {/* holographic color overlay */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none mix-blend-color-dodge"
              animate={{ opacity: [0.08, 0.18, 0.08] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: "linear-gradient(135deg, hsl(var(--primary)/0.4) 0%, hsl(var(--secondary)/0.4) 100%)" }}
            />

            {/* border */}
            <motion.div
              className="absolute inset-0 border-2 border-border z-20 pointer-events-none"
              animate={{ borderColor: ["hsl(var(--border))", "hsl(var(--secondary))", "hsl(var(--primary))", "hsl(var(--border))"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            {/* photo */}
            <div ref={photoRef} className="absolute inset-0 overflow-hidden">
              <img
                src={photoPath}
                alt="Rudranil Kesh"
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700"
                style={{ display: "block" }}
              />
            </div>

            {/* bottom HUD bar */}
            <div
              className="absolute bottom-0 inset-x-0 z-20 px-3 py-2 font-mono text-[10px] text-primary flex justify-between items-center"
              style={{ background: "hsl(var(--background)/0.85)", backdropFilter: "blur(4px)" }}
            >
              <span>RUDRANIL_KESH.jpg</span>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >● REC</motion.span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 font-mono text-xs text-muted-foreground"
      >
        <span>SCROLL_DOWN</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-border {
          0%,100% { border-color:hsl(var(--border)); }
          50%      { border-color:hsl(var(--secondary)); }
        }
      `}} />
    </section>
  );
}
