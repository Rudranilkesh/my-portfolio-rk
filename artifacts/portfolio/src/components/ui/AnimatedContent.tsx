import { useLayoutEffect, useRef, type ReactNode } from "react";

// Adapted from React Bits AnimatedContent for one-time, vertical reveals.
// https://reactbits.dev/animations/animated-content
export default function AnimatedContent({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add("reveal-in");
      observer.disconnect();
    }, { rootMargin: "32px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
