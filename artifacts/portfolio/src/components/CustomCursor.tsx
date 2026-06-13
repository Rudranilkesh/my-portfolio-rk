import { useEffect, useRef } from "react";

const YELLOW = "hsl(var(--primary))";
const WHITE  = "rgba(255,255,255,0.35)";

export default function CustomCursor() {
  const crossRef  = useRef<HTMLDivElement>(null);
  const squareRef = useRef<HTMLDivElement>(null);
  const labelRef  = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);

  const isTouch =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none)").matches;

  useEffect(() => {
    if (isTouch) return;

    let mx = 0, my = 0;
    let sx = 0, sy = 0;
    let rot = 0;
    let state: "default" | "pointer" | "text" = "default";
    let raf: number;

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);

    const bind = (sel: string, enter: () => void, leave: () => void) => {
      document.querySelectorAll(sel).forEach(el => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };

    bind("a, button", () => { state = "pointer"; }, () => { state = "default"; });
    bind("input, textarea", () => { state = "text"; }, () => { state = "default"; });

    const animate = () => {
      /* crosshair: snap */
      if (crossRef.current) {
        crossRef.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      }
      /* dot: snap, glow on pointer */
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
        dotRef.current.style.boxShadow = state === "pointer"
          ? `0 0 10px 3px ${YELLOW}`
          : `0 0 4px 1px ${YELLOW}`;
        dotRef.current.style.background = YELLOW;
      }
      /* square: lag + rotate */
      sx += (mx - sx) * 0.1;
      sy += (my - sy) * 0.1;
      rot += state === "pointer" ? 3 : 0.4;

      if (squareRef.current) {
        const size  = state === "pointer" ? 56 : 38;
        const color = state === "pointer" ? YELLOW : WHITE;
        squareRef.current.style.transform =
          `translate(${sx}px,${sy}px) translate(-50%,-50%) rotate(${rot}deg)`;
        squareRef.current.style.width        = `${size}px`;
        squareRef.current.style.height       = `${size}px`;
        squareRef.current.style.borderColor  = color;
        squareRef.current.style.boxShadow    =
          state === "pointer" ? `0 0 12px 1px ${YELLOW}44` : "none";
      }
      /* label */
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${mx + 18}px,${my - 14}px)`;
        labelRef.current.style.opacity   = state === "pointer" ? "1" : "0";
        labelRef.current.textContent     = state === "text" ? "[ TYPE ]" : "[ CLICK ]";
      }

      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const fixed: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, pointerEvents: "none",
  };

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* ── center dot ── */}
      <div
        ref={dotRef}
        style={{
          ...fixed, width: 6, height: 6, zIndex: 99999,
          background: YELLOW, borderRadius: "1px",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* ── crosshair lines ── */}
      <div
        ref={crossRef}
        style={{ ...fixed, width: 20, height: 20, zIndex: 99998 }}
      >
        {/* vertical */}
        <div style={{
          position: "absolute", left: "50%", top: 0, bottom: 0,
          width: 1, background: YELLOW, transform: "translateX(-50%)", opacity: 0.7,
        }} />
        {/* horizontal */}
        <div style={{
          position: "absolute", top: "50%", left: 0, right: 0,
          height: 1, background: YELLOW, transform: "translateY(-50%)", opacity: 0.7,
        }} />
        {/* corner nubs — TL */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: 4, borderTop: `1px solid ${YELLOW}`, borderLeft: `1px solid ${YELLOW}` }} />
        {/* TR */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 4, height: 4, borderTop: `1px solid ${YELLOW}`, borderRight: `1px solid ${YELLOW}` }} />
        {/* BL */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 4, height: 4, borderBottom: `1px solid ${YELLOW}`, borderLeft: `1px solid ${YELLOW}` }} />
        {/* BR */}
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 4, height: 4, borderBottom: `1px solid ${YELLOW}`, borderRight: `1px solid ${YELLOW}` }} />
      </div>

      {/* ── rotating square ring ── */}
      <div
        ref={squareRef}
        style={{
          ...fixed, width: 38, height: 38, zIndex: 99997,
          border: `1px solid ${WHITE}`,
          transition: "width 0.18s ease, height 0.18s ease, border-color 0.15s ease, box-shadow 0.15s ease",
        }}
      />

      {/* ── hover label ── */}
      <div
        ref={labelRef}
        style={{
          ...fixed, zIndex: 99999, opacity: 0,
          fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.12em",
          color: YELLOW, whiteSpace: "nowrap",
          transition: "opacity 0.12s ease",
        }}
      />
    </>
  );
}
