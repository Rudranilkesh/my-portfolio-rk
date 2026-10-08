import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAIL = "rudranilkesh6@gmail.com";

const socialLinks = [
  { id: "GH", icon: "ri-github-fill", label: "GitHub",   url: "https://github.com/Rudranilkesh",                         handle: "@Rudranilkesh",        color: "#F4D03F" },
  { id: "LI", icon: "ri-linkedin-box-fill", label: "LinkedIn", url: "https://www.linkedin.com/in/rudranilkesh6/",    handle: "rudranilkesh6",        color: "#4DA3FF" },
  { id: "LC", icon: "ri-code-box-fill", label: "LeetCode", url: "https://leetcode.com/u/rudranilkesh/",                     handle: "@rudranilkesh",        color: "#00FF66" },
  { id: "XX", icon: "ri-twitter-x-fill", label: "X / Twitter", url: "https://x.com/kesh_rudranil",                          handle: "@kesh_rudranil",       color: "#F4D03F" },
  { id: "ML", icon: "ri-mail-fill", label: "Email",    url: `mailto:${MAIL}`,                                           handle: MAIL,                   color: "#FF4D4D" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent]       = useState(false);
  const [activeLine, setActiveLine] = useState(0);

  /* 3-D tilt on terminal panel */
  useEffect(() => {
    const el = terminalRef.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { transformPerspective: 900, transformOrigin: "center center", willChange: "transform" });
    const setRotationY = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power3.out" });
    const setRotationX = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power3.out" });
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setRotationY(dx * 6);
      setRotationX(-dy * 4);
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

  /* scroll-in 3-D */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(terminalRef.current,
        { y: 80, rotationX: 25, opacity: 0, transformPerspective: 900 },
        { y: 0,  rotationX: 0,  opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: terminalRef.current, start: "top 85%", toggleActions: "play none none none" } }
      );
      gsap.utils.toArray<HTMLElement>(".node-card").forEach((card, i) => {
        gsap.fromTo(card,
          { x: 60, opacity: 0 },
          { x: 0,  opacity: 1, duration: 0.5, delay: i * 0.08, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none none" } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub = subject || `Message from ${name || "visitor"}`;
    const body = `From: ${name}\nEmail: ${email}\n\n${message}`;
    window.open(`mailto:${MAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const fields = [
    { label: "OPERATOR_NAME",     value: name,    set: setName,    type: "text",  ph: "your name",    idx: 0 },
    { label: "COMMS_ADDR (email)",value: email,   set: setEmail,   type: "email", ph: "your@email.com", idx: 1 },
    { label: "SUBJECT",           value: subject, set: setSubject, type: "text",  ph: "subject line", idx: 2 },
  ];

  return (
    <section id="contact" className="py-24 overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* heading */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:"-100px" }} className="mb-14">
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground"
            data-text="[05 // EXTERNAL CONSOLE]">[05 // EXTERNAL CONSOLE]</h2>
          <p className="font-mono text-sm text-muted-foreground mt-3">
            // open channel — transmit your payload directly
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* ── TERMINAL PANEL ─────────────────────────────────────── */}
          <div className="lg:col-span-7" ref={terminalRef} style={{ transformStyle:"preserve-3d" }}>
            <div className="border-2 border-border bg-card relative overflow-hidden"
              style={{ boxShadow:"8px 8px 0 hsl(var(--primary))" }}>

              {/* title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b-2 border-border bg-muted/60">
                <span className="w-3 h-3 rounded-full bg-[#FF4D4D]" />
                <span className="w-3 h-3 rounded-full bg-[#F4D03F]" />
                <span className="w-3 h-3 rounded-full bg-[#00FF66]" />
                <span className="ml-3 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  rudranil@portfolio:~$ mail-client v1.0
                </span>
              </div>

              {/* scanlines */}
              <div className="pointer-events-none absolute inset-0 z-10"
                style={{ backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.08) 3px,rgba(0,0,0,0.08) 4px)", backgroundSize:"100% 4px" }} />

              {/* terminal body */}
              <div className="p-6 relative z-0">
                <p className="font-mono text-xs text-muted-foreground mb-4">
                  <span className="text-[#00FF66]">►</span> SECURE_CHANNEL_OPEN — transmitting to{" "}
                  <span className="text-primary">{MAIL}</span>
                </p>

                {sent ? (
                  <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
                    className="py-12 text-center space-y-3">
                    <p className="font-mono text-2xl text-[#00FF66]">[ TRANSMISSION_SENT ]</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      Your mail client opened. Message queued for delivery.
                    </p>
                    <div className="flex justify-center gap-1 mt-4">
                      {[...Array(3)].map((_,i) => (
                        <motion.span key={i} className="w-2 h-2 bg-[#00FF66] rounded-full"
                          animate={{ opacity:[1,0.2,1] }} transition={{ delay: i*0.2, repeat:Infinity, duration:0.8 }} />
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleTransmit} className="space-y-5">
                    {fields.map(({ label, value, set, type, ph, idx }) => (
                      <div key={label} className="group">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-[10px] text-secondary uppercase tracking-widest">
                            {String(idx + 1).padStart(2,"0")} /{label}
                          </span>
                        </div>
                        <div className="flex items-center border-b-2 transition-colors duration-200"
                          style={{ borderColor: activeLine === idx ? "hsl(var(--primary))" : "hsl(var(--border) / 0.4)" }}>
                          <span className="font-mono text-primary text-sm mr-2 select-none">$&gt;</span>
                          <input
                            type={type}
                            value={value}
                            onChange={e => set(e.target.value)}
                            onFocus={() => setActiveLine(idx)}
                            placeholder={ph}
                            className="flex-1 bg-transparent font-mono text-sm py-2 focus:outline-none text-foreground placeholder:text-muted-foreground/50"
                          />
                          {activeLine === idx && (
                            <span className="terminal-caret font-mono text-primary text-sm" aria-hidden="true">▌</span>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* message textarea */}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] text-secondary uppercase tracking-widest">04 /PAYLOAD_MESSAGE</span>
                      </div>
                      <div className="border-2 transition-colors duration-200 p-3"
                        style={{ borderColor: activeLine === 3 ? "hsl(var(--primary))" : "hsl(var(--border) / 0.4)", background:"hsl(var(--background))" }}>
                        <div className="flex gap-2">
                          <span className="font-mono text-primary text-sm select-none mt-0.5">$&gt;</span>
                          <textarea
                            rows={4}
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            onFocus={() => setActiveLine(3)}
                            placeholder="type your message here..."
                            className="flex-1 bg-transparent font-mono text-sm focus:outline-none resize-none text-foreground placeholder:text-muted-foreground/50"
                          />
                        </div>
                      </div>
                    </div>

                    <button type="submit"
                      className="cyber-button w-full py-4 text-sm font-bold bg-primary text-primary-foreground border-primary mt-2 flex items-center justify-center gap-3"
                    >
                      <span className="animate-pulse">▶</span>
                      [TRANSMIT_PAYLOAD — OPEN MAIL CLIENT]
                      <span className="animate-pulse">◀</span>
                    </button>
                    <p className="font-mono text-[10px] text-muted-foreground text-center">
                      opens your mail app pre-filled · no data stored
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ── SYSTEM NODES ───────────────────────────────────────── */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs text-muted-foreground mb-6 uppercase tracking-widest">
              &gt; SYSTEM_NODES — active channels
            </p>

            {socialLinks.map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
                className="node-card group flex items-center gap-4 p-4 border-2 border-border bg-card transition-all duration-200 relative overflow-hidden block"
                style={{ transformStyle:"preserve-3d" }}
                onMouseEnter={e => {
                  gsap.to(e.currentTarget, { x: -4, y: -4, duration: 0.2, ease:"power2.out",
                    boxShadow:`6px 6px 0 ${link.color}` });
                }}
                onMouseLeave={e => {
                  gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.3, ease:"power3.out", boxShadow:"none" });
                }}
              >
                {/* id badge */}
                <div className="w-10 h-10 flex items-center justify-center border-2 shrink-0 text-xl transition-colors duration-200"
                  style={{ borderColor: link.color, color: link.color, background:`${link.color}18` }}>
                  <i className={link.icon} aria-hidden="true" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-mono text-sm font-bold text-foreground group-hover:text-[var(--node-color)] transition-colors"
                    style={{ "--node-color": link.color } as React.CSSProperties}>
                    {link.label}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground truncate">{link.handle}</p>
                </div>

                {/* arrow */}
                <span className="font-mono text-muted-foreground group-hover:translate-x-1 transition-transform duration-200 text-sm">→</span>

                {/* corner accent */}
                <div className="absolute top-0 right-0 w-0 h-0 group-hover:w-6 group-hover:h-6 transition-all duration-300"
                  style={{ background: link.color, clipPath:"polygon(100% 0,0 0,100% 100%)" }} />
              </a>
            ))}

            {/* status block */}
            <div className="mt-8 border border-border/40 p-4 font-mono text-xs space-y-1 bg-card/50">
              <p className="text-[#00FF66]">● SYSTEM_STATUS: ONLINE</p>
              <p className="text-muted-foreground">RESPONSE_TIME: &lt;24h</p>
              <p className="text-muted-foreground">LOCATION: WB, India (IST)</p>
              <p className="text-primary mt-2">OPEN_TO: freelance · collab · fulltime</p>
            </div>
          </div>

        </div>

        {/* footer */}
        <div className="mt-16 pt-8 border-t-2 border-border text-center font-mono text-xs text-muted-foreground space-y-1">
          <p>END_OF_TRANSMISSION // RUDRANIL_KESH © {new Date().getFullYear()}</p>
          <p className="text-border/40">ALL_RIGHTS_RESERVED · BUILT_WITH: React + Vite + GSAP + Three.js</p>
        </div>
      </div>
    </section>
  );
}
