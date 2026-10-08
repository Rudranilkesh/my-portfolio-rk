import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import VisitorCounter from "./VisitorCounter";
import HeroQuickLinks from "./HeroQuickLinks";
import HeroLikeCounter from "./HeroLikeCounter";
import TechText from "./ui/TechText";
import { useTheme } from "@/contexts/ThemeContext";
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
        transition={{ duration: 3 + delay, repeat: Infinity, ease: [0.2, 0.8, 0.22, 1] }}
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
  const [displayed, setDisplayed] = useState(texts[0]);
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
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
  }, [displayed, deleting, idx, texts, reducedMotion]);

  return (
    <span>
      {reducedMotion ? texts[0] : displayed}
      <span className="inline-block w-0.5 h-5 bg-primary ml-0.5 align-middle animate-pulse" />
    </span>
  );
}

/* ── Main Hero ────────────────────────────────────────────────── */
export default function Hero() {
  const { theme } = useTheme();
  const cardRef    = useRef<HTMLDivElement>(null);
  const photoRef   = useRef<HTMLDivElement>(null);
  const heroRef    = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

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

  /* 3D tilt on photo card: quickTo reuses one tween per axis instead of queuing on every pointer event. */
  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    gsap.set(card, { transformPerspective: 900, transformOrigin: "center center", willChange: "transform" });
    const setRotationY = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" });
    const setRotationX = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setRotationY(dx * 18);
      setRotationX(-dy * 14);
    };
    const onLeave = () => {
      setRotationY(0);
      setRotationX(0);
    };
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
      gsap.set(card, { willChange: "auto" });
    };
  }, []);

  /* global mouse → parallax values */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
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
      className="hero-console relative min-h-[calc(100svh-6rem)] flex flex-col justify-center overflow-hidden border-b-2 border-border pt-24"
    >


      {/* ── Perspective grid overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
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
      <div aria-hidden="true" className="hero-scrim absolute inset-0 pointer-events-none" />
      <div className="hero-layout px-5 sm:px-8 lg:px-[4vw] w-full z-10 relative grid lg:grid-cols-12 gap-16 lg:gap-12 items-center pt-12 pb-20 lg:py-14">

        {/* LEFT: text */}
        <motion.div
          ref={textRef}
          style={{ x: textX, y: textY }}
          className="hero-copy min-w-0 lg:col-span-7 flex flex-col gap-5 order-1"
        >
          {/* status chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 text-[9px] sm:text-[10px] font-mono text-secondary mb-2 uppercase w-fit"
          >
            {["STATUS: ACTIVE_DEVELOPMENT", "LOCATION: WB_INDIA", "OPEN_TO_WORK: TRUE"].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="border border-secondary/40 bg-card px-2 py-1.5"
              >
                [{t}]
              </motion.span>
            ))}
          </motion.div>

          {/* Keep a semantic heading while the canvas draws the interactive wordmark. */}
          <motion.div className="hero-tech-name"
              initial={{ opacity: 0, x: reducedMotion ? 0 : -24, rotateY: 0 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <h1 aria-label="Rudranil Kesh" className={reducedMotion ? "hero-static-name" : "sr-only"}>RUDRANIL<br />KESH</h1>
            {!reducedMotion && <div aria-hidden="true">
              {["RUDRANIL", "KESH"].map(name => <div className="hero-tech-line" key={name}>
                <TechText text={name} fontWeight={700} fontSize={150} reveal="letter" dashLength={4} dashGap={2} specks={15}
                  color={theme === "dark" ? "#f5f5f5" : "#111111"} accentColor={theme === "dark" ? "#F4D03F" : "#0066ff"}
                  align="left" fitText="RUDRANIL" introDuration={2.8} draggable={false} reach={140} />
              </div>)}
            </div>}
          </motion.div>

          {/* typewriter role */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="font-mono text-base sm:text-lg text-primary max-w-2xl min-h-7"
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
            className="font-mono text-sm text-muted-foreground max-w-md leading-relaxed"
          >
            // building things that run fast, scale well, and look sharp
          </motion.p>

          <HeroQuickLinks onScrollTo={handleScrollTo} />
        </motion.div>

        {/* RIGHT: 3-D photo card */}
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 32, scale: reducedMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hero-visual min-w-0 lg:col-span-5 order-2 flex flex-col items-center lg:items-end lg:pr-[3vw]"
          style={{ perspective: 1000 }}
        >
          <div
            ref={cardRef}
            className="hero-portrait relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[clamp(352px,28vw,480px)] lg:h-[clamp(352px,28vw,480px)]"
            style={{ transformStyle: "preserve-3d", cursor: "pointer" }}
          >
            {/* floating chips around the card */}
            <Chip label="Node.js"    color="#00FF66" delay={0.6}  x="-12%"  y="10%" />
            <Chip label="Python"     color="#4DA3FF" delay={0.7}  x="86%"  y="15%" />
            <Chip label="Express"    color="#F4D03F" delay={0.8}  x="-10%"  y="80%" />
            <Chip label="ReactJS"    color="#4DA3FF" delay={0.9}  x="86%"  y="70%" />
            <Chip label="BCA ▸ 7.85" color="#F4D03F" delay={1.7} x="20%"   y="-14%" />

            {/* outer glow ring */}
            <motion.div
              className="absolute -inset-6 rounded-none -z-10"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: [0.2, 0.8, 0.22, 1] }}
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
                animate={{ y: [-48, 432] }}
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
              transition={{ duration: 4, repeat: Infinity, ease: [0.2, 0.8, 0.22, 1] }}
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
                src="/assets/images/portrait-768.webp"
                srcSet="/assets/images/portrait-384.webp 384w, /assets/images/portrait-768.webp 768w"
                sizes="(min-width: 1715px) 480px, (min-width: 1258px) 28vw, (min-width: 1024px) 352px, (min-width: 640px) 320px, 256px"
                width={768}
                height={768}
                decoding="async"
                fetchPriority="high"
                alt="Rudranil Kesh"
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700 transition-smooth ease-premium"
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
                transition={{ duration: 1.2, repeat: Infinity, ease: [0.2, 0.8, 0.22, 1] }}
              >● REC</motion.span>
            </div>
          </div>
          <div className="hero-social-counters mt-6">
            <VisitorCounter />
            <HeroLikeCounter />
          </div>
        </motion.div>
      </div>

      {/* ── Scroll hint ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, ease: [0.2, 0.8, 0.22, 1] }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 font-mono text-xs text-muted-foreground"
          >
        {/* scroll hint text removed */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: [0.2, 0.8, 0.22, 1] }}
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
