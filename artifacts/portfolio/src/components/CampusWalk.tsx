import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cycleLength, drawWalker, makeWalkers } from "./campusGait";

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
    let portrait: HTMLImageElement, walkers: ReturnType<typeof makeWalkers>;
    // Pre-render the distant rows before the scene comes into view. The closer
    // row can reuse these poses under load without quantizing its movement.
    const poses: HTMLCanvasElement[] = [];
    const columns = 8, phases = 48, poseWidth = 96, poseHeight = 128;
    let nextPose = 0, warmFrame = 0;
    let pen: CanvasRenderingContext2D | undefined;
    function warmPoses() {
      if (disposed || !loaded || reduced.matches || pause.current || poses.length >= walkers.length) return;
      const end = performance.now() + (visible ? 1 : 2);
      if (!pen) {
        const sheet = document.createElement("canvas");
        sheet.width = columns * poseWidth;
        sheet.height = phases / columns * poseHeight;
        pen = sheet.getContext("2d", { willReadFrequently: true })!;
      }
      do {
        const i = nextPose++;
        pen.setTransform(poseHeight / 416, 0, 0, poseHeight / 416,
          i % columns * poseWidth, Math.floor(i / columns) * poseHeight);
        drawWalker(pen, walkers[poses.length], i * cycleLength / phases);
      } while (nextPose < phases && performance.now() < end);
      if (nextPose === phases) {
        poses.push(pen.canvas);
        pen = undefined;
        nextPose = 0;
      }
      if (poses.length < walkers.length) warmFrame = requestAnimationFrame(warmPoses);
    }
    // Fade the whole passerby as a unit so their legs stay behind their coat.
    const passerby = document.createElement("canvas");
    passerby.width = 312;
    passerby.height = 416;
    const foreground = passerby.getContext("2d", { willReadFrequently: true })!;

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
          const id = ((i - start + index * 3) % walkers.length + walkers.length) % walkers.length;
          const y = height * .56 - h * .53;
          const progress = travel * 416 / row.scale + id * 73;
          const walker = walkers[front ? 4 : id];
          c.save();
          c.translate(row.direction > 0 ? x : width - x, y);
          c.scale(row.direction * h / 416, h / 416);
          c.translate(-156, 0);
          if (front) {
            const clearance = Math.min(1, Math.abs(x - width / 2) / h / .6);
            c.globalAlpha *= clearance + (1 - clearance) * rate * .55;
            foreground.clearRect(0, 0, 312, 416);
            drawWalker(foreground, walker, progress);
            c.drawImage(passerby, 0, 0);
          } else if ((index < 2 || economical) && poses[id]) {
            const phase = Math.round(progress * phases / cycleLength) % phases;
            c.drawImage(poses[id], phase % columns * poseWidth, Math.floor(phase / columns) * poseHeight,
              poseWidth, poseHeight, 0, 0, 312, 416);
          } else {
            drawWalker(c, walker, progress);
          }
          c.restore();
        }
        c.globalAlpha = 1;
      }
    }

    let slowFrames = 0, economical = false;
    function tick(now: number) {
      if (disposed || !visible || document.hidden || pause.current || reduced.matches) return;
      // A sustained frame-budget miss lowers raster cost without changing the gait.
      if (!economical) {
        slowFrames = now - last > 1000 / 30 ? slowFrames + 3 : Math.max(0, slowFrames - 1);
        if (slowFrames >= 8) {
          economical = true;
          if (el!.width > width) sizeCanvas();
        }
      }
      const dt = Math.max(0, Math.min((now - last) / 1000, .05));
      last = now;
      rate += ((slow.current ? .07 : 1) - rate) * (1 - Math.exp(-16 * dt));
      distance += dt * rate;
      paint(ctx!);
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(warmFrame);
      if (loaded && !document.hidden && !pause.current && !reduced.matches && poses.length < walkers.length)
        warmFrame = requestAnimationFrame(warmPoses);
      if (!visible || !loaded || document.hidden || !width || !height) return;
      paint(ctx!);
      last = performance.now();
      if (!pause.current && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    refresh.current = update;
    function sizeCanvas() {
      const scale = Math.min(devicePixelRatio, economical ? 1 : 1.75, 2000 / width);
      el!.width = Math.round(width * scale);
      el!.height = Math.round(height * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    }
    const resize = new ResizeObserver(() => {
      width = el.clientWidth;
      height = el.clientHeight;
      sizeCanvas();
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
          portrait = images[0];
          walkers = makeWalkers(images[1]);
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
      cancelAnimationFrame(warmFrame);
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
