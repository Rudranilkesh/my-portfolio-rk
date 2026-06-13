import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, Component, ReactNode } from "react";
import * as THREE from "three";

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function FloatingShape({ position, color, speed, rotSpeed }: {
  position: [number, number, number];
  color: string;
  speed: number;
  rotSpeed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const t = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    t.current += delta * speed;
    meshRef.current.position.y = position[1] + Math.sin(t.current) * 0.8;
    meshRef.current.rotation.x += delta * rotSpeed;
    meshRef.current.rotation.y += delta * rotSpeed * 0.7;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function MouseCamera() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mouse.current.y * 0.3 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

class R3FErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}

function CSSFallback() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
      <style>{`
        @keyframes hc-orb1{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(30px,-40px) scale(1.1);}}
        @keyframes hc-orb2{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(-20px,30px) scale(0.9);}}
        @keyframes hc-orb3{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(40px,20px) scale(1.05);}}
        @keyframes hc-grid{0%,100%{opacity:0.04;}50%{opacity:0.09;}}
      `}</style>
      <div style={{ position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)",backgroundSize:"60px 60px",animation:"hc-grid 5s ease-in-out infinite" }} />
      <div style={{ position:"absolute",width:350,height:350,borderRadius:"50%",background:"radial-gradient(circle,rgba(244,208,63,0.14) 0%,transparent 70%)",top:"5%",left:"5%",animation:"hc-orb1 9s ease-in-out infinite" }} />
      <div style={{ position:"absolute",width:450,height:450,borderRadius:"50%",background:"radial-gradient(circle,rgba(77,163,255,0.11) 0%,transparent 70%)",top:"35%",right:"3%",animation:"hc-orb2 11s ease-in-out infinite" }} />
      <div style={{ position:"absolute",width:250,height:250,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,255,102,0.09) 0%,transparent 70%)",bottom:"15%",left:"35%",animation:"hc-orb3 7s ease-in-out infinite" }} />
    </div>
  );
}

const shapes: Array<{ position: [number, number, number]; color: string; speed: number; rotSpeed: number }> = [
  { position: [-3, 0, -2], color: "#F4D03F", speed: 0.6, rotSpeed: 0.4 },
  { position: [3, 1, -3], color: "#4DA3FF", speed: 0.4, rotSpeed: 0.3 },
  { position: [0, -1, -4], color: "#F4D03F", speed: 0.8, rotSpeed: 0.6 },
  { position: [-4, 1, -5], color: "#4DA3FF", speed: 0.5, rotSpeed: 0.5 },
  { position: [4, -1, -3], color: "#00FF66", speed: 0.7, rotSpeed: 0.3 },
];

export default function HeroCanvas() {
  const [ready, setReady] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(false);

  useEffect(() => {
    setHasWebGL(checkWebGL());
    setReady(true);
  }, []);

  if (!ready) return null;
  if (!hasWebGL) return <CSSFallback />;

  return (
    <R3FErrorBoundary fallback={<CSSFallback />}>
      <Canvas
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <MouseCamera />
        {shapes.map((s, i) => <FloatingShape key={i} {...s} />)}
      </Canvas>
    </R3FErrorBoundary>
  );
}
