import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { CircuitBoard, GraduationCap } from "lucide-react";

const HologramCanvas = lazy(() => import("./HologramCanvas"));

export default function SectionHologram({
  kind,
}: {
  kind: "stack" | "education";
}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const motion = matchMedia(
      "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let intersecting = false;
    const update = () =>
      setVisible(intersecting && motion.matches && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const Icon = kind === "stack" ? CircuitBoard : GraduationCap;
  return (
    <div
      ref={host}
      className="section-hologram"
      data-kind={kind}
      aria-hidden="true"
    >
      <Icon className="section-hologram-fallback" />
      {visible && (
        <Suspense fallback={null}>
          <HologramCanvas kind={kind} />
        </Suspense>
      )}
    </div>
  );
}
