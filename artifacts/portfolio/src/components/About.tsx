import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BorderGlow from "./BorderGlow";

/* ── CountUp ─────────────────────────────────────────────────── */
function CountUp({ to, suffix = "" }: { to: number | string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    if (typeof to === "string") { el.textContent = to; return; }
    const proxy = { val: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(proxy, {
          val: to,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => { el.textContent = Math.round(proxy.val) + suffix; },
        });
      },
    });
    return () => st.kill();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

/* ── 3-D card tilt ───────────────────────────────────────────── */
function use3DTilt(ref: React.RefObject<HTMLElement | null>, strength = 14) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { transformPerspective: 900, willChange: "transform" });
    const setRotationY = gsap.quickTo(el, "rotationY", { duration: 0.3, ease: "power3.out" });
    const setRotationX = gsap.quickTo(el, "rotationX", { duration: 0.3, ease: "power3.out" });
    const onMove = (e: MouseEvent) => {
      const r  = el.getBoundingClientRect();
      const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      setRotationY(dx * strength);
      setRotationX(-dy * (strength * 0.7));
    };
    const onLeave = () => { setRotationY(0); setRotationX(0); };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { willChange: "auto" });
    };
  }, [ref, strength]);
}

const rows = [
  { label: "OPERATOR",   value: "RUDRANIL KESH",         color: "text-foreground" },
  { label: "ROLE",       value: "BACKEND_DEVELOPER",      color: "text-primary" },
  { label: "ACADEMIC",   value: "BCA ▸ CGPA 7.85",        color: "text-secondary" },
  { label: "LOCATION",   value: "DURGAPUR, WB, INDIA",   color: "text-foreground" },
  { label: "STATUS",     value: "● ACTIVE_DEVELOPMENT",   color: "text-[#00FF66]" },
];

const interests = [
  { icon: "🎸", label: "GUITARIST",    desc: "Electric & Acoustic" },
  { icon: "📷", label: "PHOTOGRAPHER", desc: "Candid & Street" },
  { icon: "🖥️", label: "BACKEND_DEV",  desc: "APIs & Systems" },
  { icon: "⚡", label: "DSA",           desc: "Algorithms & Logic" },
];

const stats = [
  { val: 5,    suffix: "+",  label: "MAJOR PROJECTS" },
  { val: 2000, suffix: "+",  label: "HOURS CODING" },
  { val: "01", suffix: "",   label: "MISSION" },
  { val: "∞",  suffix: "",   label: "CURIOSITY" },
];

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null);
  const cardRef     = useRef<HTMLDivElement>(null);
  const [scanDone, setScanDone] = useState(false);

  use3DTilt(cardRef as React.RefObject<HTMLElement | null>);

  /* ScrollTrigger animations */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* profile rows: stagger in from left */
      gsap.fromTo(".about-row",
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.12, duration: 0.55, ease: "power3.out",
          scrollTrigger: { trigger: ".about-rows", start: "top 80%", toggleActions: "play none none none",
            onEnter: () => setTimeout(() => setScanDone(true), rows.length * 120 + 300) } }
      );

      /* interest cards: flip in from Y */
      gsap.fromTo(".interest-card",
        { rotationX: 90, opacity: 0, transformPerspective: 600 },
        { rotationX: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".interest-grid", start: "top 85%", toggleActions: "play none none none" } }
      );

      /* stat boxes: scale + rotate from 3D */
      gsap.fromTo(".stat-3d",
        { scale: 0.5, rotationY: 45, opacity: 0, transformPerspective: 600 },
        { scale: 1, rotationY: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".stats-row", start: "top 88%", toggleActions: "play none none none" } }
      );

      /* bio text: paragraph fade-slide */
      gsap.fromTo(".bio-para",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: ".bio-block", start: "top 82%", toggleActions: "play none none none" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 border-b-2 border-border overflow-hidden bg-transparent transition-smooth ease-premium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* heading */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.22, 1] }}
          viewport={{ once:true, margin:"-100px" }} className="mb-14">
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground"
            data-text="[01 // ABOUT]">[01 // ABOUT]</h2>
          <p className="font-mono text-sm text-muted-foreground mt-3">// system profile — operator information</p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* ── LEFT: 3-D profile card ── */}
          <div className="lg:col-span-4" ref={cardRef} style={{ transformStyle:"preserve-3d" }}>
            <BorderGlow className="p-0" backgroundColor="transparent" borderRadius={8} glowRadius={36} glowIntensity={0.9}>
              <div className="border-2 border-border bg-card relative overflow-hidden"
                style={{ boxShadow:"6px 6px 0 hsl(var(--primary))" }}>

              {/* title bar */}
              <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/50">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D4D]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F4D03F]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00FF66]" />
                <span className="ml-2 font-mono text-[10px] text-muted-foreground">SYSTEM_PROFILE.exe</span>
              </div>

              {/* photo */}
              <div className="relative overflow-hidden group" style={{ aspectRatio:"1" }}>
                <motion.div className="absolute inset-0 pointer-events-none z-10"
                  animate={{ opacity:[0,1,0] }} transition={{ duration:3, repeat:Infinity, ease: [0.2, 0.8, 0.22, 1] }}
                  style={{ background:"linear-gradient(180deg,transparent 0%,hsl(var(--secondary)/0.15) 50%,transparent 100%)",
                    animation:"none" }}>
                  <motion.div className="absolute inset-x-0 h-10"
                    animate={{ y:[-40,400] }}
                    transition={{ duration:2.5, repeat:Infinity, ease:"linear", repeatDelay:1.5 }}
                    style={{ background:"linear-gradient(180deg,transparent,hsl(var(--secondary)/0.25),transparent)" }} />
                </motion.div>
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transition-smooth ease-premium" />
                <img src="/assets/images/portrait-384.webp" alt="Rudranil Kesh" width={384} height={384} loading="lazy" decoding="async"
                  className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 transition-all duration-600 transition-smooth ease-premium" />
                <div className="absolute bottom-0 inset-x-0 font-mono text-[9px] text-primary px-2 py-1 flex justify-between"
                  style={{ background:"hsl(var(--background)/0.8)" }}>
                  <span>ID: RK-2024</span>
                  <motion.span animate={{ opacity:[1,0.2,1] }} transition={{ duration:1.2, repeat:Infinity }}>● LIVE</motion.span>
                </div>
              </div>

              {/* data rows */}
              <div className="about-rows p-4 space-y-0">
                {rows.map((row) => (
                  <div key={row.label} className="about-row flex justify-between border-b border-border/30 py-2 font-mono text-xs transition-smooth ease-premium">
                    <span className="text-muted-foreground">{row.label}:</span>
                    <span className={`font-bold text-right ${row.color}`}>{row.value}</span>
                  </div>
                ))}
                {scanDone && (
                  <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
                    className="pt-2 font-mono text-[10px] text-[#00FF66]">
                    ✓ IDENTITY_VERIFIED — ACCESS GRANTED
                  </motion.div>
                )}
              </div>
            </div>
          </BorderGlow>
          </div>

          {/* ── RIGHT: bio + interests + stats ── */}
          <div className="lg:col-span-8 space-y-10">

            {/* bio */}
            <div className="bio-block cyber-panel p-8 space-y-4 text-base leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none"
                style={{ background:"linear-gradient(225deg,hsl(var(--primary)/0.15) 0%,transparent 60%)" }} />
              <p className="bio-para">
                I am a <span className="text-primary font-semibold">BCA student</span> at Dr. B.C. Roy Academy building backend systems, full-stack applications, and exploring the edges of software engineering.
              </p>
              <p className="bio-para">
                I write <span className="text-secondary font-semibold">Node.js services</span>, design REST APIs, and obsess over clean architecture. I think in systems, debug with patience, and ship with confidence.
              </p>
              <p className="bio-para text-muted-foreground font-mono text-sm">
                // Beyond code — guitarist &amp; photographer — same discipline, different canvas.
              </p>
            </div>

            {/* interests */}
            <div>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">
                &gt; INTERESTS_&amp;_HOBBIES
              </p>
              <div className="interest-grid grid grid-cols-2 sm:grid-cols-4 gap-3">
                {interests.map((item) => (
                  <div key={item.label}
                    className="interest-card cyber-panel p-4 text-center group cursor-default hover:-translate-y-2 transition-transform duration-300 transition-smooth ease-premium shimmer"
                    style={{ transformStyle:"preserve-3d" }}>
                    <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                    <div className="font-mono text-xs font-bold text-primary">{item.label}</div>
                    <div className="font-mono text-[10px] text-muted-foreground mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* stats */}
            <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map(({ val, suffix, label }) => (
                <div key={label}
                  className="stat-3d cyber-panel p-5 text-center border-border hover:border-primary transition-colors duration-300 relative overflow-hidden group"
                  style={{ transformStyle:"preserve-3d" }}>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                  <div className="text-3xl font-bold text-primary mb-1 font-mono">
                    <CountUp to={val} suffix={suffix} />
                  </div>
                  <div className="text-[10px] text-muted-foreground font-mono uppercase">{label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
