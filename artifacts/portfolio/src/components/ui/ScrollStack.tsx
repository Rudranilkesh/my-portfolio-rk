import { Children, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./ScrollStack.css";

export function ScrollStackItem({ children, itemClassName = "" }: { children: ReactNode; itemClassName?: string }) {
  return <div className={`scroll-stack-card ${itemClassName}`}><div className="scroll-stack-surface">{children}</div></div>;
}

// Adapted from the supplied React Bits ScrollStack. Native sticky positioning
// shares the existing page Lenis instance; only scale needs a scroll update.
export default function ScrollStack({ children, className = "", itemDistance = 100, itemStackDistance = 24, baseScale = 0.9 }: {
  children: ReactNode; className?: string; itemDistance?: number; itemStackDistance?: number; baseScale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".scroll-stack-card"));
    const media = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px), (max-height: 650px)");
    let frame = 0;
    let starts: number[] = [];
    let distance = 1;
    const update = () => {
      frame = 0;
      if (media.matches) return;
      cards.forEach((card, i) => {
        const progress = Math.max(0, Math.min(1, (window.scrollY - starts[i]) / distance));
        const target = baseScale + (1 - baseScale) * i / Math.max(1, count - 1);
        const scale = 1 - progress * (1 - target);
        card.firstElementChild?.setAttribute("style", `transform: scale(${scale.toFixed(4)})`);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      const top = root.getBoundingClientRect().top + window.scrollY;
      const pinTop = Math.max(88, window.innerHeight * 0.12);
      root.style.setProperty("--stack-top", `${pinTop}px`);
      let naturalTop = top;
      starts = cards.map((card, i) => {
        const start = naturalTop - pinTop - i * itemStackDistance;
        naturalTop += card.offsetHeight + itemDistance;
        return start;
      });
      distance = Math.max(180, window.innerHeight * 0.3);
      if (media.matches) cards.forEach(card => card.firstElementChild?.removeAttribute("style"));
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    cards.forEach((card, i) => {
      card.style.setProperty("--stack-index", String(i));
      observer.observe(card);
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    media.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", measure);
    };
  }, [count, itemDistance, itemStackDistance, baseScale]);
  return <div ref={ref} className={`scroll-stack ${className}`} style={{ "--stack-gap": `${itemDistance}px`, "--stack-step": `${itemStackDistance}px` } as CSSProperties}>{children}</div>;
}
