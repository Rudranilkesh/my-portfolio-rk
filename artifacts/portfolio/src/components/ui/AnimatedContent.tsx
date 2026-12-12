import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

// Adapted from React Bits AnimatedContent for one-time, vertical reveals.
// https://reactbits.dev/animations/animated-content
export default function AnimatedContent({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animation = gsap.from(el, {
        y: 14, opacity: 0, duration: 0.55, ease: "power3.out",
        paused: true, clearProps: "opacity,transform",
      });
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        animation.play();
      }, { rootMargin: "50px" });
      observer.observe(el);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
