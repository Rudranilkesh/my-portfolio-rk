import { useEffect, useRef } from "react";
import {
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";

export default function HologramCanvas({
  kind,
}: {
  kind: "stack" | "education";
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }
    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 20);
    camera.position.z = 6;
    const model = new Group();
    const core =
      kind === "stack"
        ? new IcosahedronGeometry(1, 0)
        : new OctahedronGeometry(1);
    const edges = new EdgesGeometry(core);
    const ring = new TorusGeometry(1.42, 0.014, 5, 48);
    const color = kind === "stack" ? 0x4da3ff : 0xf4d03f;
    const faces = new MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.16,
    });
    const lines = new LineBasicMaterial({ color });
    const orbit = new MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.65,
    });
    model.add(new Mesh(core, faces), new LineSegments(edges, lines));
    const first = new Mesh(ring, orbit);
    const second = new Mesh(ring, orbit);
    first.rotation.set(1.12, 0.2, 0);
    second.rotation.set(0.35, 1, 0.4);
    model.add(first, second);
    scene.add(model);
    let frame = 0;
    let targetX = 0.35;
    let targetY = -0.45;
    model.rotation.set(-0.32, -1, 0.1);
    const draw = () => {
      frame = 0;
      const dx = targetX - model.rotation.x;
      const dy = targetY - model.rotation.y;
      model.rotation.x += dx * 0.12;
      model.rotation.y += dy * 0.12;
      renderer.render(scene, camera);
      canvas.dataset.rendered = "true";
      if (Math.abs(dx) + Math.abs(dy) > 0.003)
        frame = requestAnimationFrame(draw);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.25));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      queue();
    };
    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      targetX =
        0.35 - ((event.clientY - bounds.top) / bounds.height - 0.5) * 1.1;
      targetY =
        -0.45 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 1.7;
      queue();
    };
    const reset = () => {
      targetX = 0.35;
      targetY = -0.45;
      queue();
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      delete canvas.dataset.rendered;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", resize);
      core.dispose();
      edges.dispose();
      ring.dispose();
      faces.dispose();
      lines.dispose();
      orbit.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [kind]);
  return <canvas ref={ref} className="section-hologram-canvas" />;
}
