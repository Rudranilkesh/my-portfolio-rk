import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  useEffect(() => {
    if (isTouch) return;
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let raf: number;
    let isHovering = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    const onEnter = () => { isHovering = true; };
    const onLeave = () => { isHovering = false; };

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      }
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        const size = isHovering ? 60 : 40;
        ringRef.current.style.transform = `translate(${ringX - size/2}px, ${ringY - size/2}px)`;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.borderColor = isHovering ? "hsl(var(--primary))" : "rgba(255,255,255,0.5)";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.querySelectorAll("a, button").forEach(el => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, background: "hsl(var(--primary))", borderRadius: "50%", zIndex: 99999, pointerEvents: "none", transition: "none" }} />
      <div ref={ringRef} style={{ position: "fixed", top: 0, left: 0, width: 40, height: 40, border: "1.5px solid rgba(255,255,255,0.5)", borderRadius: "50%", zIndex: 99998, pointerEvents: "none", transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease" }} />
    </>
  );
}