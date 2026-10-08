import { useEffect, useRef } from "react";
import { useTheme } from "@/contexts/ThemeContext";

export default function CustomCursor() {
  const { theme } = useTheme();

  // Theme-aware colors for maximum contrast and visual appeal
  const colors = theme === "dark"
    ? {
        primary: "#FFE81F",      // Vibrant bright yellow
        secondary: "#00D9FF",    // Cyan accent
        accent: "#FF1493",       // Hot pink for extra pop
        glow: "#FFE81F"
      }
    : {
        primary: "#D97706",      // Deep amber/gold
        secondary: "#2563EB",    // Vibrant blue
        accent: "#DC2626",       // Vibrant red
        glow: "#D97706"
      };

  const crossRef  = useRef<HTMLDivElement>(null);
  const squareRef = useRef<HTMLDivElement>(null);
  const labelRef  = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);

  const isTouch =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (isTouch) return;
    let mx = 0, my = 0, sx = 0, sy = 0, rot = 0, last = 0;
    let state: "default" | "pointer" | "text" = "default";
    let paintedState: "default" | "pointer" | "text" | undefined;
    let raf = 0;
    const animate = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      const dt = Math.min(50, last ? now - last : 16.67);
      last = now;
      const follow = 1 - Math.pow(0.9, dt / 16.67);
      sx += (mx - sx) * follow;
      sy += (my - sy) * follow;
      rot += (state === "pointer" ? 0.18 : 0.024) * dt;
      if (paintedState !== state) {
        if (dotRef.current) dotRef.current.style.boxShadow = state === "pointer"
          ? `0 0 16px 4px ${colors.primary}, 0 0 8px 2px ${colors.secondary}`
          : `0 0 6px 2px ${colors.primary}`;
        if (squareRef.current) {
          const size = state === "pointer" ? 56 : 38;
          const color = state === "pointer" ? colors.secondary : colors.primary;
          squareRef.current.style.width = `${size}px`;
          squareRef.current.style.height = `${size}px`;
          squareRef.current.style.borderColor = color;
          squareRef.current.style.boxShadow = state === "pointer"
            ? `0 0 16px 1px ${color}88, inset 0 0 8px ${color}44` : `0 0 8px 0.5px ${color}66`;
        }
        if (labelRef.current) {
          labelRef.current.style.opacity = state === "default" ? "0" : "1";
          labelRef.current.textContent = state === "text" ? "[ TYPE ]" : "[ CLICK ]";
          labelRef.current.style.color = state === "pointer" ? colors.secondary : colors.primary;
        }
        paintedState = state;
      }
      const position = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
      if (crossRef.current) crossRef.current.style.transform = position;
      if (dotRef.current) dotRef.current.style.transform = position;
      if (squareRef.current) squareRef.current.style.transform = `translate3d(${sx}px,${sy}px,0) translate(-50%,-50%) rotate(${rot}deg)`;
      if (labelRef.current) labelRef.current.style.transform = `translate3d(${mx + 18}px,${my - 14}px,0)`;
      if (Math.abs(mx - sx) + Math.abs(my - sy) > 0.2) raf = requestAnimationFrame(animate);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      const target = e.target instanceof Element ? e.target : null;
      state = target?.closest("input, textarea") ? "text" : target?.closest("a, button") ? "pointer" : "default";
      if (!raf) { last = 0; raf = requestAnimationFrame(animate); }
    };
    const onVisibility = () => { cancelAnimationFrame(raf); raf = 0; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme, isTouch]);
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
          ...fixed, width: 8, height: 8, zIndex: 99999,
          background: colors.primary, borderRadius: "50%",
          transform: "translate(-50%,-50%)",
          boxShadow: `0 0 6px 2px ${colors.primary}`,
        }}
      />

      {/* ── crosshair lines ── */}
      <div
        ref={crossRef}
        style={{ ...fixed, width: 24, height: 24, zIndex: 99998 }}
      >
        {/* vertical */}
        <div style={{
          position: "absolute", left: "50%", top: 0, bottom: 0,
          width: 1.5, background: `linear-gradient(to bottom, ${colors.primary}, ${colors.secondary})`,
          transform: "translateX(-50%)", opacity: 0.8,
        }} />
        {/* horizontal */}
        <div style={{
          position: "absolute", top: "50%", left: 0, right: 0,
          height: 1.5, background: `linear-gradient(to right, ${colors.secondary}, ${colors.primary})`,
          transform: "translateY(-50%)", opacity: 0.8,
        }} />
        {/* corner nubs — TL */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 5, height: 5, borderTop: `1.5px solid ${colors.primary}`, borderLeft: `1.5px solid ${colors.primary}` }} />
        {/* TR */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 5, height: 5, borderTop: `1.5px solid ${colors.secondary}`, borderRight: `1.5px solid ${colors.secondary}` }} />
        {/* BL */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 5, height: 5, borderBottom: `1.5px solid ${colors.secondary}`, borderLeft: `1.5px solid ${colors.secondary}` }} />
        {/* BR */}
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 5, height: 5, borderBottom: `1.5px solid ${colors.primary}`, borderRight: `1.5px solid ${colors.primary}` }} />
      </div>

      {/* ── rotating square ring ── */}
      <div
        ref={squareRef}
        style={{
          ...fixed, width: 38, height: 38, zIndex: 99997,
          border: `1.5px solid ${colors.primary}`,
          boxShadow: `0 0 8px 0.5px ${colors.primary}66`,
          transition: "width 0.18s ease, height 0.18s ease, border-color 0.15s ease, box-shadow 0.15s ease",
        }}
      />

      {/* ── hover label ── */}
      <div
        ref={labelRef}
        style={{
          ...fixed, zIndex: 99999, opacity: 0,
          fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em",
          fontWeight: "bold",
          color: colors.primary, whiteSpace: "nowrap",
          textShadow: `0 0 8px ${colors.primary}`,
          transition: "opacity 0.12s ease",
        }}
      />
    </>
  );
}
