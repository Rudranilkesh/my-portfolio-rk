import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";

const SunCanvas = lazy(() => import("./SunCanvas"));

export default function CommitSun({ heat }: { heat: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!host.current || !("IntersectionObserver" in window)) return;
    const media = matchMedia("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let intersects = false;
    const update = () => setVisible(intersects && media.matches && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      update();
    });
    observer.observe(host.current);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={host} className="flow-sun" aria-hidden="true" style={{ "--sun-heat": heat } as CSSProperties}>
      <div className="flow-sun-halo" />
      <div className="flow-sun-disc" />
      {visible && (
        <Suspense fallback={null}>
          <SunCanvas key={heat} heat={heat} />
        </Suspense>
      )}
    </div>
  );
}
