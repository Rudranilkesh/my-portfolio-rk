import { useEffect, useRef } from "react";
import { Mesh, PerspectiveCamera, Scene, ShaderMaterial, SphereGeometry, WebGLRenderer } from "three";

export default function SunCanvas({ heat }: { heat: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 20);
    camera.position.z = 4.8;
    const geometry = new SphereGeometry(1, 32, 20);
    const material = new ShaderMaterial({
      uniforms: { heat: { value: heat } },
      vertexShader: `
        varying vec3 surface;
        varying vec3 viewNormal;
        void main() {
          surface = position;
          viewNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float heat;
        varying vec3 surface;
        varying vec3 viewNormal;
        void main() {
          vec3 p = surface;
          float twist = sin(p.y * 13.0 + p.z * 6.0);
          float plasma = sin(19.0 * p.x + 11.0 * p.z + 3.4 * twist);
          plasma += 0.42 * sin(51.0 * p.z + 23.0 * p.y + plasma * 2.0);
          float filaments = smoothstep(-0.8, 1.1, plasma);
          float rim = pow(1.0 - clamp(normalize(viewNormal).z, 0.0, 1.0), 2.3);
          vec3 dark = vec3(0.57, 0.11, 0.035);
          vec3 light = vec3(1.0, 0.62 + heat * 0.22, 0.12 + heat * 0.19);
          vec3 color = mix(dark, light, 0.25 + filaments * 0.53 + rim * 0.22);
          gl_FragColor = vec4(color * (0.66 + heat * 0.34), 1.0);
        }
      `,
    });
    const sun = new Mesh(geometry, material);
    sun.rotation.set(0.29, -0.45, -0.18);
    scene.add(sun);

    let frame = 0;
    function queue() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (renderer.getContext().isContextLost()) return;
        renderer.render(scene, camera);
        canvas!.dataset.rendered = "true";
      });
    }

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.25));
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      queue();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = canvas.getBoundingClientRect();
      sun.rotation.y = -0.45 + (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
      sun.rotation.x = 0.29 - (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
      queue();
    };
    const loss = (event: Event) => {
      event.preventDefault();
      delete canvas.dataset.rendered;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("webglcontextlost", loss);
    canvas.addEventListener("webglcontextrestored", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("webglcontextlost", loss);
      canvas.removeEventListener("webglcontextrestored", resize);
      delete canvas.dataset.rendered;
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [heat]);

  return <canvas ref={ref} className="flow-sun-canvas" />;
}
