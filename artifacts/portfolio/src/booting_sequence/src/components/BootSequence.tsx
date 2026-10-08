import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import LetterGlitch from './LetterGlitch';

const NeoBrutalist3D = lazy(() => import('./NeoBrutalist3D'));

type BootSequenceProps = {
  onComplete: () => void;
};

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const nameFirstRef = useRef<HTMLHeadingElement>(null);
  const nameLastRef = useRef<HTMLHeadingElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef(false);

  const finishBoot = useCallback(() => {
    if (completeRef.current) return;
    completeRef.current = true;

    // The parent mounts the hero before fading this overlay out.
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    let currentProgress = 0;
    let completionTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      // Slower towards the end
      const increment = currentProgress > 80 ? Math.random() * 2 : Math.random() * 8 + 2;
      currentProgress += increment;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        completionTimer = setTimeout(finishBoot, 450);
      }
      setProgress(currentProgress);
    }, 120);

    return () => { clearInterval(interval); clearTimeout(completionTimer); };
  }, [finishBoot]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tl = gsap.timeline();

    tl.fromTo(imageContainerRef.current,
      { scale: 0, rotation: -20, opacity: 0 },
      { scale: 1, rotation: -2, opacity: 1, duration: 1, ease: "elastic.out(1, 0.5)", delay: 0.2 }
    )
    .fromTo(nameFirstRef.current,
      { x: -100, opacity: 0, rotation: -10 },
      { x: 0, opacity: 1, rotation: -2, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.6"
    )
    .fromTo(nameLastRef.current,
      { x: 100, opacity: 0, rotation: 10 },
      { x: 0, opacity: 1, rotation: 2, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.4"
    )
    .fromTo(loaderRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
      "-=0.2"
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 bg-[#050505] z-[9999] flex flex-col justify-center items-center overflow-hidden brutalist-grid">

      <LetterGlitch glitchColors={['#FF3366', '#00FF66', '#FFCC00', '#0047FF']} glitchSpeed={90} />
      <Suspense fallback={null}><NeoBrutalist3D /></Suspense>

      <div className="z-10 flex flex-col items-center justify-center w-full h-full max-w-5xl px-4 sm:px-6 gap-6 sm:gap-10 py-6">

        {/* Photo Container */}
        <div
          ref={imageContainerRef}
          className="relative transform -rotate-2 z-20 flex-shrink-0"
        >
          <div className="absolute inset-0 bg-[#FF3366] neo-border neo-shadow translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3" />
          <div className="relative neo-border bg-[#111] p-2 sm:p-4 neo-shadow flex flex-col items-center group overflow-hidden">
            <img
              src="/assets/images/portrait-768.webp"
              srcSet="/assets/images/portrait-384.webp 384w, /assets/images/portrait-768.webp 768w"
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 128px"
              width={768}
              height={768}
              decoding="async"
              fetchPriority="high"
              alt="Rudranil Kesh"
              className="w-32 h-48 sm:w-56 sm:h-72 lg:w-64 lg:h-80 object-cover grayscale hover:grayscale-0 transition-all duration-500 neo-border"
            />
            <div className="mt-2 sm:mt-4 font-mono text-base sm:text-xl font-black bg-[#FFCC00] px-3 py-1.5 sm:py-2 neo-border w-full text-center uppercase tracking-widest text-black">
              OPERATOR
            </div>
          </div>
        </div>

        {/* Name */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 overflow-visible z-30 flex-shrink-0">
            <h1
              ref={nameFirstRef}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-sans uppercase tracking-tighter text-black bg-[#FFCC00] neo-border px-4 sm:px-8 py-1 neo-shadow transform -rotate-2"
            >
              RUDRANIL
            </h1>
            <h1
              ref={nameLastRef}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-sans uppercase tracking-tighter text-white bg-[#0047FF] neo-border px-4 sm:px-8 py-1 neo-shadow transform rotate-2"
            >
              KESH
            </h1>
        </div>

        {/* Loading Bar */}
        <div ref={loaderRef} className="w-full max-w-lg sm:max-w-2xl bg-[#111] neo-border neo-shadow p-2 sm:p-3 flex flex-col gap-2 relative z-40 mt-2 sm:mt-4 flex-shrink-0">
          <div className="flex justify-between items-center font-mono font-bold text-base sm:text-xl uppercase px-2 text-white">
            <span>SYS.BOOT</span>
            <span>{Math.floor(progress)}%</span>
          </div>
          <div className="h-10 sm:h-14 w-full neo-border bg-[#222] relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#00FF66] border-r-4 border-white transition-all duration-200 ease-out flex items-center justify-end overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Striped pattern inside the progress bar */}
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 15px, #fff 15px, #fff 30px)' }} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
