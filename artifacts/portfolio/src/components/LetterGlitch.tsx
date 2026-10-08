import { useEffect, useRef } from 'react';

interface LetterGlitchProps {
  glitchColors?: string[];
  className?: string;
  glitchSpeed?: number;
  centerVignette?: boolean;
  outerVignette?: boolean;
  smooth?: boolean;
  characters?: string;
  backgroundColor?: string;
}
type RGB = [number, number, number];
type Letter = { char: string; color: RGB; start: RGB; target: RGB; progress: number };
const DEFAULT_COLORS = ['#2b4539', '#61dca3', '#61b3dc'];

export default function LetterGlitch({
  glitchColors = DEFAULT_COLORS, className = '', glitchSpeed = 50,
  centerVignette = false, outerVignette = true, smooth = true,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789',
  backgroundColor = '#000000',
}: LetterGlitchProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paletteKey = glitchColors.join(',');
  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;
    const palette: RGB[] = (paletteKey || DEFAULT_COLORS.join(',')).split(',').map(hex => {
      const value = hex.replace('#', '');
      const full = value.length === 3 ? value.split('').map(c => c + c).join('') : value;
      return [0, 2, 4].map(offset => parseInt(full.slice(offset, offset + 2), 16) || 0) as RGB;
    });
    const symbols = Array.from(characters || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    const cellWidth = 10, cellHeight = 20;
    let columns = 0;
    let letters: Letter[] = [];
    const active = new Set<number>();
    let raf = 0, lastFrame = 0, lastGlitch = 0, scrollingUntil = 0;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    let frameInterval = coarse.matches ? 1000 / 20 : 1000 / 30;
    let averageCost = 0;
    const randomColor = () => palette[Math.floor(Math.random() * palette.length)];
    const randomChar = () => symbols[Math.floor(Math.random() * symbols.length)];
    const paint = (index: number) => {
      const letter = letters[index];
      const x = (index % columns) * cellWidth;
      const y = Math.floor(index / columns) * cellHeight;
      // Repaint only the changing tile; the rest of the canvas stays intact.
      ctx.clearRect(x, y, cellWidth, cellHeight);
      ctx.fillStyle = `rgb(${letter.color.map(Math.round).join(',')})`;
      ctx.fillText(letter.char, x, y);
    };
    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, coarse.matches ? 1 : 1.25);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = '16px monospace';
      ctx.textBaseline = 'top';
      columns = Math.ceil(rect.width / cellWidth);
      active.clear();
      letters = Array.from({ length: columns * Math.ceil(rect.height / cellHeight) }, () => {
        const color = randomColor();
        return { char: randomChar(), color, start: color, target: color, progress: 1 };
      });
      letters.forEach((_, index) => paint(index));
    };
    const animate = (now: number) => {
      raf = 0;
      if (document.hidden || reduced.matches || now < scrollingUntil) return;
      if (now - lastFrame >= frameInterval) {
        const elapsed = Math.min(100, now - lastFrame || frameInterval);
        lastFrame = now;
        const started = performance.now();
        if (now - lastGlitch >= Math.max(glitchSpeed, 80)) {
          const changes = Math.max(1, Math.floor(letters.length * 0.015));
          for (let i = 0; i < changes; i++) {
            const index = Math.floor(Math.random() * letters.length);
            const letter = letters[index];
            if (!letter) continue;
            letter.char = randomChar();
            letter.start = letter.color;
            letter.target = randomColor();
            letter.progress = smooth ? 0 : 1;
            if (!smooth) letter.color = letter.target;
            active.add(index);
          }
          lastGlitch = now;
        }
        active.forEach(index => {
          const letter = letters[index];
          if (letter.progress < 1) {
            letter.progress = Math.min(1, letter.progress + elapsed / 250);
            letter.color = letter.start.map((value, channel) => value + (letter.target[channel] - value) * letter.progress) as RGB;
          }
          paint(index);
          if (letter.progress === 1) active.delete(index);
        });
        averageCost = averageCost * 0.9 + (performance.now() - started) * 0.1;
        if (averageCost > 6) frameInterval = Math.min(100, frameInterval + 5);
      }
      raf = requestAnimationFrame(animate);
    };
    const resume = () => {
      if (!raf && !document.hidden && !reduced.matches) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(animate);
      }
    };
    const syncVisibility = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!document.hidden) resume();
    };
    const onScroll = () => {
      // Keep the backdrop visible while giving scrolling the frame budget.
      scrollingUntil = performance.now() + 120;
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(resume, 130);
    };
    resize();
    resume();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    document.addEventListener('visibilitychange', syncVisibility);
    reduced.addEventListener('change', syncVisibility);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
      reduced.removeEventListener('change', syncVisibility);
      window.removeEventListener('scroll', onScroll);
    };
  }, [paletteKey, characters, glitchSpeed, smooth]);
  return (
    <div className={className} style={{ position: 'relative', width: '100%', height: '100%', backgroundColor, overflow: 'hidden' }}>
      <canvas ref={canvasRef} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
      {outerVignette && <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,1) 100%)' }} />}
      {centerVignette && <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.6) 100%)' }} />}
    </div>
  );
}
