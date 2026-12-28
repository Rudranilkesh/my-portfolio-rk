import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function projectMotion(root: HTMLElement, select: (index: number) => void) {
  const media = gsap.matchMedia();
  const list = root.querySelector<HTMLElement>(".work-list")!;
  const rows = Array.from(root.querySelectorAll<HTMLElement>(".work-copy"));
  const art = Array.from(root.querySelectorAll<HTMLElement>(".work-art"));
  const prints = root.querySelectorAll(".work-print");
  const washes = root.querySelectorAll(".work-wash");

  const selectProject = (index: number, stacked: boolean) => {
    art.forEach((node, i) => {
      node.querySelector<HTMLButtonElement>(".preview-control")!.disabled = stacked && i !== index;
    });
    select(index);
  };

  media.add({
    desktop: "(min-width: 801px) and (min-height: 560px)",
    motion: "(prefers-reduced-motion: no-preference)",
    all: "all",
  }, context => {
    const { desktop, motion } = context.conditions!;
    const stack = desktop && motion;
    root.toggleAttribute("data-stack", stack);
    // Put the swap halfway through the space between two descriptions.
    const halfGap = () => parseFloat(getComputedStyle(list).rowGap) / 2;
    const center = () => innerHeight / 2 + (stack ? halfGap() : 0);
    const travel = () => Math.min(165, innerHeight * .18);
    selectProject(0, stack);
    rows.forEach((row, index) => {
      if (!index) return;
      const trigger = stack ? row : art[index];
      ScrollTrigger.create({
        trigger, start: () => `top ${center()}`,
        onEnter: () => selectProject(index, stack),
        onLeaveBack: () => selectProject(index - 1, stack),
      });
      if (!stack) return;

      // Keep the covered links out of hit testing until the wash lifts.
      const previous = index - 1;
      gsap.set(art[previous], { zIndex: rows.length - previous });
      gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 1 },
        scrollTrigger: {
          trigger, start: () => `top ${center() + travel()}`,
          end: () => `top ${center() - travel()}`, scrub: .18,
        },
      })
        .fromTo(prints[index], { visibility: "hidden" }, { visibility: "visible", duration: .05 }, 0)
        .to(washes[previous], { opacity: 0, duration: .38 }, 0)
        .fromTo(prints[index], { yPercent: 26, rotation: 6, scale: .88 }, { yPercent: 0, rotation: 0, scale: 1 }, 0)
        .fromTo(prints[previous], { yPercent: 0, rotation: 0, scale: 1 },
          { yPercent: -150, rotation: -10, scale: .92, immediateRender: false }, 0);
    });

    if (!stack && motion) {
      art.forEach((trigger, index) => {
        gsap.from(prints[index], {
          yPercent: 12, rotation: -3, scale: .93, ease: "power2.out",
          scrollTrigger: { trigger, start: "top bottom", end: "center 65%", scrub: .15 },
        });
      });
    }

    // Native details and the hero transcript can change all later scroll positions.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(list);
    const hero = root.previousElementSibling;
    if (hero) observer.observe(hero);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeAttribute("data-stack");
    };
  });
  return () => media.revert();
}
