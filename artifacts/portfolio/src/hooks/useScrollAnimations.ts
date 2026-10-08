import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(booting: boolean) {
  useEffect(() => {
    if (booting) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let context: gsap.Context | undefined;

    const timer = setTimeout(() => {
      context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section-heading").forEach(el => {
        gsap.fromTo(el, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" }
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-card-anim").forEach((card, i) => {
        gsap.fromTo(card, { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: i * 0.08, ease: "back.out(1.4)",
          scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" }
        });
      });

      gsap.utils.toArray<HTMLElement>(".skill-badge-anim").forEach((badge, i) => {
        gsap.fromTo(badge, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: i * 0.04, ease: "power2.out",
          scrollTrigger: { trigger: badge, start: "top 90%", toggleActions: "play none none reverse" }
        });
      });

      gsap.utils.toArray<HTMLElement>(".stat-box-anim").forEach((box, i) => {
        gsap.fromTo(box, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, delay: i * 0.1, ease: "back.out(1.7)",
          scrollTrigger: { trigger: box, start: "top 85%", toggleActions: "play none none reverse" }
        });
      });

      const timelineLine = document.querySelector<HTMLElement>(".timeline-line-anim");
      if (timelineLine) {
        gsap.fromTo(timelineLine, { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: "power2.inOut", transformOrigin: "top center",
          scrollTrigger: { trigger: timelineLine, start: "top 80%", end: "bottom 20%", scrub: 0.5 }
        });
      }

      gsap.to(".scroll-progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0 }
      });

      const nav = document.querySelector<HTMLElement>("nav");
      if (nav) {
        const setNavY = gsap.quickTo(nav, "yPercent", { duration: 0.3, ease: "power2.inOut" });
        ScrollTrigger.create({
          start: "top top",
          end: 99999,
          onUpdate: (self) => {
            if (self.direction === 1 && self.scroll() > 50) {
              setNavY(-100);
            } else {
              setNavY(0);
            }
          }
        });
      }

      ScrollTrigger.refresh();
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      context?.revert();
    };
  }, [booting]);
}
