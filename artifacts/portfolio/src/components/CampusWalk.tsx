import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const rows = [
  { scale: .66, speed: .28, direction: 1, opacity: .24, spacing: .34 },
  { scale: .77, speed: .39, direction: -1, opacity: .44, spacing: .45 },
  { scale: .94, speed: .56, direction: 1, opacity: .96, spacing: .77 },
  { scale: 1.16, speed: 1.48, direction: -1, opacity: .77, spacing: 6 },
];

function loadIllustration(name: string) {
  const image = new Image();
  image.src = "/assets/images/" + name + ".webp";
  return image.decode().then(() => image);
}

// Cache the directional blur once, outside the animation loop.
function foreground(atlas: HTMLImageElement) {
  const layer = document.createElement("canvas");
  layer.width = 380;
  layer.height = 416;
  const ctx = layer.getContext("2d")!;
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 1 / (i + 1);
    ctx.drawImage(atlas, 0, 416, 312, 416, 4 * i, 0, 312, 416);
  }
  return layer;
}

export default function CampusWalk() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const slow = useRef(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const pause = useRef(false);
  const refresh = useRef<() => void>(() => {});

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) {
      setFailed(true);
      return;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, disposed = false, loaded = false;
    let width = 0, height = 0, frame = 0, last = 0, distance = 0, rate = 1;
    let portrait: HTMLImageElement, atlas: HTMLImageElement, near: HTMLCanvasElement;

    function paint(c: CanvasRenderingContext2D) {
      const size = height * .9;
      c.clearRect(0, 0, width, height);
      for (const [index, row] of rows.entries()) {
        const front = index === rows.length - 1;
        if (front) {
          c.drawImage(portrait, width / 2 - size / 4, height - size, size / 2, size);
          if (reduced.matches || pause.current) break;
        }
        const h = size * row.scale;
        const spacing = row.spacing * size;
        const travel = distance * row.speed;
        const offset = travel / row.spacing + index * .31;
        const start = Math.floor(offset);
        const count = Math.ceil(width / spacing);
        c.globalAlpha = row.opacity;
        for (let i = -1; i <= count + 1; i++) {
          const x = (i + offset - start) * spacing;
          if (x < -h / 2 || x > width + h / 2) continue;
          const id = ((i - start + index * 3) % 8 + 8) % 8;
          const phase = travel / row.scale * 4.8 + id * 1.82;
          c.save();
          c.translate(row.direction > 0 ? x : width - x, height * .56 - h * .53 + Math.sin(phase * 2) * h * .009);
          c.scale(row.direction, 1);
          if (front) {
            // Keep the portrait clear even if the viewer slows a passerby mid-crossing.
            const clearance = Math.min(1, Math.abs(x - width / 2) / h / .6);
            c.globalAlpha *= clearance + (1 - clearance) * rate * .72;
            c.drawImage(near, -.46 * h, 0, .92 * h, h);
          } else {
            const sx = id % 4 * 312, sy = Math.floor(id / 4) * 416;
            const w = h * .75;
            c.drawImage(atlas, sx, sy, 312, 240, -w / 2, 0, w, h * 240 / 416);
            // Narrow the stride toward the ankles, keeping the torso rigid.
            const stride = .58 * Math.sin(phase) ** 2;
            for (let y = 240; y < 416; y += 16) {
              const band = w * (1 - stride * (y - 240) / 160);
              c.drawImage(atlas, sx, sy + y, 312, 16, -band / 2, y * h / 416, band, h / 26 + .55);
            }
          }
          c.restore();
        }
        c.globalAlpha = 1;
      }
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      rate += ((slow.current ? .07 : 1) - rate) * (1 - Math.exp(-7 * dt));
      distance += dt * rate;
      paint(ctx!);
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (!visible || !loaded || document.hidden || !width || !height) return;
      paint(ctx!);
      last = performance.now();
      if (!pause.current && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    refresh.current = update;
    const resize = new ResizeObserver(() => {
      width = el.clientWidth;
      height = el.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.75, 2000 / width);
      el.width = Math.round(width * scale);
      el.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      update();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      Promise.all([loadIllustration("rudranil-ink"), loadIllustration("campus-walk")])
        .then(images => {
          if (disposed) return;
          [portrait, atlas] = images;
          near = foreground(atlas);
          loaded = true;
          update();
        }).catch(() => { if (!disposed) setFailed(true); });
    }, { rootMargin: "500px" });
    resize.observe(el);
    view.observe(el);
    preload.observe(el);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      preload.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  if (failed) return null;
  return (
    <figure className="campus">
      <canvas ref={canvas} role="img" aria-label="Rudranil standing still as students, photographers and musicians walk past." />
      <div className="campus-portrait" aria-hidden="true"
        onPointerEnter={() => { slow.current = true; }}
        onPointerDown={() => { slow.current = true; }}
        onPointerLeave={() => { slow.current = false; }}
        onPointerCancel={() => { slow.current = false; }}
        onPointerUp={event => { if (event.pointerType !== "mouse") slow.current = false; }} />
      <figcaption>
        <span>Thanks for slowing down.</span>
        <button type="button" aria-label={paused ? "Play crowd animation" : "Pause crowd animation"}
          onClick={() => {
            pause.current = !paused;
            setPaused(!paused);
            refresh.current();
          }}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </figcaption>
    </figure>
  );
}
