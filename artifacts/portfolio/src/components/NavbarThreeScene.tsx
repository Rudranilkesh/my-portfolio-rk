import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface NavbarThreeSceneProps {
  primaryColor: string;
  mousePos: { x: number; y: number };
}

export default function NavbarThreeScene({ primaryColor, mousePos }: NavbarThreeSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 100, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, 100);
    renderer.setPixelRatio(window.devicePixelRatio);
    rendererRef.current = renderer;

    // Create particles
    const geometry = new THREE.BufferGeometry();
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 4;
      positions[i + 2] = (Math.random() - 0.5) * 10;

      velocities[i] = (Math.random() - 0.5) * 0.02;
      velocities[i + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i + 2] = (Math.random() - 0.5) * 0.01;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geometryRef.current = geometry;

    const material = new THREE.PointsMaterial({
      color: primaryColor || '#F4D03F',
      size: 0.06,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
    });

    const particles = new THREE.Points(geometry, material);
    particlesRef.current = particles;
    scene.add(particles);

    // Add lighting for enhanced visibility
    const pointLight = new THREE.PointLight(primaryColor || '#F4D03F', 0.8, 100);
    pointLight.position.set(5, 2, 5);
    scene.add(pointLight);

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.005;

      // Update particles
      if (particlesRef.current && geometryRef.current) {
        const positions = geometryRef.current.attributes.position.array as Float32Array;
        const velocities = geometryRef.current.attributes.velocity.array as Float32Array;

        for (let i = 0; i < positions.length; i += 3) {
          positions[i] += velocities[i];
          positions[i + 1] += velocities[i + 1];
          positions[i + 2] += velocities[i + 2];

          // Wrap around
          if (positions[i] > 10) positions[i] = -10;
          if (positions[i] < -10) positions[i] = 10;
          if (positions[i + 1] > 2) positions[i + 1] = -2;
          if (positions[i + 1] < -2) positions[i + 1] = 2;
        }

        geometryRef.current.attributes.position.needsUpdate = true;

        // Gentle rotation based on mouse
        particlesRef.current.rotation.x += mousePos.y * 0.00005;
        particlesRef.current.rotation.y += mousePos.x * 0.00005;
      }

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (rendererRef.current && cameraRef.current) {
        rendererRef.current.setSize(window.innerWidth, 100);
        cameraRef.current.aspect = window.innerWidth / 100;
        cameraRef.current.updateProjectionMatrix();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      geometry.dispose();
      material.dispose();
      pointLight.dispose();
      renderer.dispose();
    };
  }, [primaryColor]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-60 pointer-events-none"
      style={{ filter: 'blur(0.8px)' }}
    />
  );
}
