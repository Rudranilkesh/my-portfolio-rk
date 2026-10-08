import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const API = "/api/visitors";

function DigitReel({ digit }: { digit: string }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={digit}
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 28, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="inline-block tabular-nums"
        style={{ display: "inline-block", minWidth: "0.65em" }}
      >
        {digit}
      </motion.span>
    </AnimatePresence>
  );
}

export default function VisitorCounter() {
  const [count, setCount]   = useState<number | null>(null);
  const [live,  setLive]    = useState(false);
  const cardRef             = useRef<HTMLDivElement>(null);

  /* hit the counter once on mount */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res  = await fetch(API + "/hit", { method: "POST" });
        const data = await res.json() as { count: number };
        if (!cancelled) { setCount(data.count); setLive(true); }
      } catch {
        /* fallback: just read current count */
        try {
          const res  = await fetch(API);
          const data = await res.json() as { count: number };
          if (!cancelled) setCount(data.count);
        } catch { /* silent */ }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  /* 3-D mouse tilt */
  useEffect(() => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { transformPerspective: 600, willChange: "transform" });
    const setRotationY = gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power3.out" });
    const setRotationX = gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power3.out" });
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      setRotationY(dx * 7);
      setRotationX(-dy * 5);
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

  const digits = count !== null ? String(count).padStart(6, "0").split("") : "------".split("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: 1, duration: 0.7, type: "spring", stiffness: 90 }}
      className="w-fit max-w-full"
      style={{ perspective: 600 }}
    >
      <div
        ref={cardRef}
        className="relative border-2 border-border bg-card overflow-hidden cursor-default select-none"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: live ? "4px 4px 0 #00FF66" : "4px 4px 0 hsl(var(--primary))",
          transition: "box-shadow 0.5s ease",
        }}
      >
        {/* scanlines */}
        <div className="pointer-events-none absolute inset-0 z-10"
          style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.07) 3px,rgba(0,0,0,0.07) 4px)" }} />

        {/* top bar */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 border-b border-border/50 bg-muted/40">
          <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#00FF66]" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">VISITOR_COUNT.exe</span>
        </div>

        <div className="px-3 py-2">
          {/* digit display */}
          <div className="flex items-center gap-0.5 justify-center mb-1.5">
            {/* leading label */}
            <span className="font-mono text-[10px] text-muted-foreground mr-2">#</span>

            {/* digit reels */}
            <div className="flex gap-1">
              {digits.map((d, i) => (
                <div key={i}
                  className="relative flex items-center justify-center font-mono font-bold text-base overflow-hidden"
                  style={{
                    width: "1.35rem", height: "1.65rem",
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border)/0.4)",
                    color: live ? "#00FF66" : "hsl(var(--primary))",
                    boxShadow: live ? "inset 0 0 8px rgba(0,255,102,0.15)" : "inset 0 0 8px hsl(var(--primary)/0.1)",
                    transition: "color 0.5s, box-shadow 0.5s",
                  }}
                >
                  {/* inner glow top line */}
                  <div className="absolute top-0 inset-x-0 h-px opacity-40"
                    style={{ background: live ? "#00FF66" : "hsl(var(--primary))" }} />
                  <DigitReel digit={d} />
                </div>
              ))}
            </div>
          </div>

          {/* label */}
          <div className="text-center font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            {live ? (
              <motion.span key="live" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-[#00FF66]">● TOTAL VISITORS</motion.span>
            ) : (
              <span>LOADING...</span>
            )}
          </div>
        </div>

        {/* corner accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l" style={{ borderColor: "hsl(var(--primary))" }} />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r" style={{ borderColor: "hsl(var(--primary))" }} />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l" style={{ borderColor: "hsl(var(--primary))" }} />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r" style={{ borderColor: "hsl(var(--primary))" }} />
      </div>
    </motion.div>
  );
}
