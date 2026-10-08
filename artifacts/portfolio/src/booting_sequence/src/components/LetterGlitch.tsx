import { useEffect, useRef } from 'react';

type Letter = {
  char: string;
  color: string;
};

type LetterGlitchProps = {
  glitchColors?: string[];
  glitchSpeed?: number;
  centerVignette?: boolean;
  outerVignette?: boolean;
  smooth?: boolean;
  characters?: string;
};

const TARGET_FPS = 30;
const FONT_SIZE = 14;
const CHAR_WIDTH = 14;
const CHAR_HEIGHT = 22;

export default function LetterGlitch({
  glitchColors = ['#2b4539', '#61dca3', '#61b3dc'],
  glitchSpeed = 80,
  centerVignette = false,
  outerVignette = true,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789',
}: LetterGlitchProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const lettersRef = useRef<Letter[]>([]);
  const gridRef = useRef({ columns: 0, rows: 0 });
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;
    contextRef.current = context;

    const symbols = Array.from(characters);
    const randomChar = () => symbols[Math.floor(Math.random() * symbols.length)];
    const randomColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)];

    const draw = () => {
      const ctx = contextRef.current;
      if (!ctx) return;

      const { columns } = gridRef.current;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${FONT_SIZE}px monospace`;
      ctx.textBaseline = 'top';

      lettersRef.current.forEach((letter, index) => {
        ctx.fillStyle = letter.color;
        ctx.fillText(letter.char, (index % columns) * CHAR_WIDTH, Math.floor(index / columns) * CHAR_HEIGHT);
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(rect.width * pixelRatio);
      canvas.height = Math.floor(rect.height * pixelRatio);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const columns = Math.ceil(rect.width / CHAR_WIDTH);
      const rows = Math.ceil(rect.height / CHAR_HEIGHT);
      gridRef.current = { columns, rows };
      lettersRef.current = Array.from({ length: columns * rows }, () => ({
        char: randomChar(),
        color: randomColor(),
      }));
      draw();
    };

    let lastFrame = 0;
    let lastGlitch = 0;
    const frameInterval = 1000 / TARGET_FPS;

    const animate = (now: number) => {
      if (document.hidden) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      if (now - lastFrame >= frameInterval) {
        if (now - lastGlitch >= glitchSpeed) {
          const letters = lettersRef.current;
          const updateCount = Math.max(1, Math.floor(letters.length * 0.015));
          for (let index = 0; index < updateCount; index += 1) {
            const letter = letters[Math.floor(Math.random() * letters.length)];
            if (letter) {
              letter.char = randomChar();
              letter.color = randomColor();
            }
          }
          lastGlitch = now;
        }

        draw();
        lastFrame = now;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    animationRef.current = requestAnimationFrame(animate);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(animationRef.current);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [characters, glitchColors, glitchSpeed]);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#050505] opacity-50 mix-blend-screen pointer-events-none">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {outerVignette ? <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(5,5,5,0)_60%,_rgba(5,5,5,1)_100%)]" /> : null}
      {centerVignette ? <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(5,5,5,0.8)_0%,_rgba(5,5,5,0)_60%)]" /> : null}
    </div>
  );
}
