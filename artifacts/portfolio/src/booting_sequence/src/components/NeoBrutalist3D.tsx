import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import { memo, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type ShapeProps = {
  type: 'box' | 'cone' | 'torus' | 'octahedron';
  color: string;
  position: [number, number, number];
  speed: number;
  rotationOffset: { x: number; y: number };
};

function Shape({ type, color, position, speed, rotationOffset }: ShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5 * speed + rotationOffset.x;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed + rotationOffset.y;
    }
  });

  return (
    <Float speed={1.25} rotationIntensity={0.8} floatIntensity={1.1} position={position}>
      <mesh ref={meshRef}>
        {type === 'box' && <boxGeometry args={[1.8, 1.8, 1.8]} />}
        {type === 'cone' && <coneGeometry args={[1.2, 2.5, 4]} />}
        {type === 'torus' && <torusGeometry args={[1.2, 0.5, 8, 16]} />}
        {type === 'octahedron' && <octahedronGeometry args={[1.5, 0]} />}

        {/* Flat shading for brutalist look */}
        <meshStandardMaterial color={color} roughness={1} metalness={0} flatShading />

        {/* Thick outlines */}
        <Edges scale={1.05} threshold={15} color="white" />
      </mesh>
    </Float>
  );
}

function NeoBrutalist3D() {
  const [visible, setVisible] = useState(!document.hidden);
  const [reduced, setReduced] = useState(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onVisibility = () => setVisible(!document.hidden);
    const onMotion = () => setReduced(media.matches);
    document.addEventListener('visibilitychange', onVisibility);
    media.addEventListener('change', onMotion);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      media.removeEventListener('change', onMotion);
    };
  }, []);
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        frameloop={!visible ? 'never' : reduced ? 'demand' : 'always'}
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} />

        {/* Blue Box */}
        <Shape type="box" color="#0047FF" position={[-5, 3, -2]} speed={0.8} rotationOffset={{x: 0, y: 1}} />
        {/* Red Cone */}
        <Shape type="cone" color="#FF3366" position={[5, 2, -1]} speed={1.2} rotationOffset={{x: 1, y: 0}} />
        {/* Green Torus */}
        <Shape type="torus" color="#00FF66" position={[-4, -3, 0]} speed={1.5} rotationOffset={{x: 0.5, y: 0.5}} />
        {/* Yellow Octahedron */}
        <Shape type="octahedron" color="#FFCC00" position={[5, -3, -3]} speed={1} rotationOffset={{x: 2, y: 1}} />
      </Canvas>
    </div>
  );
}

export default memo(NeoBrutalist3D);
