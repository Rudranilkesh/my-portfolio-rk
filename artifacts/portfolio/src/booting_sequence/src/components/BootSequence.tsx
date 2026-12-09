import { useCallback, useEffect, useRef, useState } from "react";

export default function BootSequence({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const complete = useRef(false);
  const [progress, setProgress] = useState(0);
  const finish = useCallback(() => {
    if (!complete.current) {
      complete.current = true;
      onComplete();
    }
  }, [onComplete]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const start = performance.now();
    const timer = setInterval(() => {
      const next = Math.min(100, Math.round((performance.now() - start) / 14));
      setProgress(next);
      if (next === 100) {
        clearInterval(timer);
        finish();
      }
    }, 80);
    return () => clearInterval(timer);
  }, [finish]);
  return (
    <div
      className="fixed inset-0 bg-background text-foreground z-[9999] flex flex-col justify-center items-center px-6"
      role="status"
      aria-label="Opening Rudranil Kesh portfolio"
    >
      <div
        className="w-full max-w-3xl border-2 border-primary bg-card p-6 sm:p-12"
        style={{ boxShadow: "8px 8px 0 hsl(var(--primary))" }}
      >
        <div className="flex justify-between gap-4 font-mono text-xs text-secondary">
          <span>RK / PORTFOLIO.EXE</span>
          <span>SYS.BOOT</span>
        </div>
        <p className="font-sans font-bold text-5xl sm:text-8xl leading-none tracking-tighter mt-8">
          RUDRANIL
          <br />
          <span className="text-primary">KESH_</span>
        </p>
        <div className="mt-8 border border-border h-2 overflow-hidden">
          <div
            className="h-full bg-primary origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <div className="flex justify-between gap-4 font-mono text-xs mt-4">
          <span>INITIALIZING INTERFACE</span>
          <span aria-hidden="true">{progress}%</span>
        </div>
        <button
          className="font-mono text-xs underline underline-offset-4 mt-8 min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={finish}
        >
          Skip intro ↗
        </button>
      </div>
    </div>
  );
}
