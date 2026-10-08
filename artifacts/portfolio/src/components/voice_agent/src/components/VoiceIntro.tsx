import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useMotionValue, useSpring } from 'framer-motion';

export default function VoiceIntro() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [statusText, setStatusText] = useState('SYS_READY');
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sensitivity, setSensitivity] = useState(1);
  const sensitivityRef = useRef(1);
  const isBusy = useRef(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 15, mass: 1 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 15, mass: 1 });

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(prev => !prev);
  };

  const toggleSensitivity = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSensitivity(prev => {
      const next = prev >= 2 ? 0.5 : prev + 0.5;
      sensitivityRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Three.js Orb logic
  useEffect(() => {
    if (!stageRef.current || !canvasRef.current) return;
    const stage = stageRef.current;
    const canvas = canvasRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
    camera.position.z = 3;
    camera.position.y = 0;
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight);

    const blueColor = new THREE.Color(0x0047ff);
    const yellowColor = new THREE.Color(0xffcc00);

    // Audio reactive Torus Knot
    const geo = new THREE.TorusKnotGeometry(0.7, 0.25, 200, 32);
    const basePositions = geo.attributes.position.array.slice();
    const baseNormals = geo.attributes.normal.array.slice();

    const material = new THREE.PointsMaterial({
      size: 0.02,
      color: blueColor,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const mesh = new THREE.Points(geo, material);
    scene.add(mesh);

    // Removed core abstract star

    let audioLevel = 0;
    let startTime = performance.now();
    let animationFrameId: number;
    let lastMouseMoveTime = performance.now();

    const handleMouseMove = (event: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY.set(-((event.clientY - rect.top) / rect.height) * 2 + 1);
      lastMouseMoveTime = performance.now();
    };

    // Reset mouse when leaving the stage
    const handleMouseLeave = () => {
      lastMouseMoveTime = 0;
    };

    stage.addEventListener('mousemove', handleMouseMove);
    stage.addEventListener('mouseleave', handleMouseLeave);

    const animate3D = () => {
      animationFrameId = requestAnimationFrame(animate3D);
      const t = (performance.now() - startTime) / 1000;

      // Read audio state directly to determine target level
      let targetLevel = 0;
      if (audioRef.current && !audioRef.current.paused) {
        targetLevel = (0.4 + Math.sin(t * 8) * 0.2 + Math.sin(t * 15) * 0.1) * sensitivityRef.current;
      } else {
        targetLevel = (0.06 + Math.sin(t * 2) * 0.04) * sensitivityRef.current;
      }

      audioLevel += (targetLevel - audioLevel) * 0.15;

      const posAttr = geo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix], by = basePositions[ix+1], bz = basePositions[ix+2];
        const nx = baseNormals[ix], ny = baseNormals[ix+1], nz = baseNormals[ix+2];

        const noise = Math.sin(bx * 4 + t * 3) * Math.cos(by * 4 + t * 3) * Math.sin(bz * 4 + t * 3);
        const displacement = (noise * 0.15 + 0.05) * (audioLevel * 2);

        posAttr.array[ix] = bx + nx * displacement;
        posAttr.array[ix+1] = by + ny * displacement;
        posAttr.array[ix+2] = bz + nz * displacement;
      }
      posAttr.needsUpdate = true;

      const now = performance.now();

      // Magnetic snap effect when mouse stops moving for 800ms
      if (now - lastMouseMoveTime > 800) {
        mouseX.set(0);
        mouseY.set(0);
      }

      const currentX = springX.get();
      const currentY = springY.get();

      mesh.rotation.y = t * 0.2 + currentX * 1.5;
      mesh.rotation.x = t * 0.1 - currentY * 1.5;

      const targetScale = 1 + audioLevel * 0.3;
      mesh.scale.set(targetScale, targetScale, targetScale);

      material.color.lerpColors(blueColor, yellowColor, Math.min(audioLevel * 1.5, 1));
      material.size = 0.02 + audioLevel * 0.03;

      renderer.render(scene, camera);
    };
    animate3D();

    const handleResize = () => {
      camera.aspect = stage.clientWidth / stage.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(stage.clientWidth, stage.clientHeight);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(stage);

    return () => {
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      renderer.dispose();
      geo.dispose();
      material.dispose();
    };
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.voice-card', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0)
        .to('.title-element', { opacity: 1, x: 0, duration: 0.4, stagger: 0.1 }, 0.2)
        .fromTo('.play-btn', { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.5)' }, 0.4)
        .to('.name', { opacity: 1, y: 0, duration: 0.4 }, 0.7)
        .to('.meta-row', { opacity: 1, duration: 0.4 }, 0.8);
    });

    return () => ctx.revert();
  }, []);

  // Audio & Ripple Logic
  useEffect(() => {
    let rippleTicker: ReturnType<typeof setInterval>;

    const fireRipple = (target: string, delay = 0) => {
      gsap.fromTo(target,
        { opacity: 0.8, scale: 1, borderWidth: '3px' },
        { opacity: 0, scale: 2.2, borderWidth: '0px', duration: 1.2, delay, ease: 'power1.out' }
      );
    };

    if (isPlaying) {
      fireRipple('.ring1', 0);
      fireRipple('.ring2', 0.4);
      rippleTicker = setInterval(() => {
        fireRipple('.ring1');
        fireRipple('.ring2', 0.4);
      }, 1200);

      gsap.to('.play-btn', { scale: 1.05, duration: 0.2, ease: 'steps(2)' });
    } else {
      gsap.to('.play-btn', { scale: 1, duration: 0.2, ease: 'power2.out' });
    }

    return () => {
      if (rippleTicker) clearInterval(rippleTicker);
    };
  }, [isPlaying]);

  // Transcript Toggle Animation
  useEffect(() => {
    if (!transcriptRef.current) return;
    gsap.to(transcriptRef.current, {
      maxHeight: isTranscriptOpen ? 350 : 0,
      opacity: isTranscriptOpen ? 1 : 0,
      marginTop: isTranscriptOpen ? 16 : 0,
      duration: 0.4,
      ease: 'power2.inOut'
    });
  }, [isTranscriptOpen]);

  const togglePlay = () => {
    if (isBusy.current) return;
    isBusy.current = true;

    const unstickTimer = setTimeout(() => {
      isBusy.current = false;
    }, 4000);

    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play()
        .catch(() => setStatusText('SYS_ERR: BLOCKED'))
        .finally(() => { clearTimeout(unstickTimer); isBusy.current = false; });
    } else if (audioRef.current) {
      audioRef.current.pause();
      clearTimeout(unstickTimer);
      isBusy.current = false;
    }
  };

  return (
    <div className="voice-card relative w-full max-w-[320px] bg-[#0a0a0a] border-2 border-[#ffffff] shadow-[4px_4px_0px_0px_#ffffff] opacity-0 font-display transition-shadow text-[#f5f5f5]">
      <div className="flex items-center justify-between px-3 py-2 bg-[#0047ff] border-b-2 border-[#ffffff] relative z-10 text-[#f5f5f5]">
        <div className="flex items-center gap-2">
          <div className="title-element w-2 h-2 bg-[#ffcc00] border border-[#ffffff] opacity-0 -translate-x-2" />
          <div className="title-element w-2 h-2 bg-[#0a0a0a] border border-[#ffffff] opacity-0 -translate-x-2" />
          <div className="title-element text-[10px] font-bold tracking-widest opacity-0 -translate-x-2 uppercase">Audio_Briefing</div>
        </div>
        <div className="title-element text-[10px] font-bold bg-[#ffffff] text-[#000000] px-1 py-0.5 opacity-0 border border-[#000000]">v1.0</div>
      </div>

      <div ref={stageRef} className="relative h-[140px] border-b-2 border-[#ffffff] overflow-hidden bg-[#0a0a0a]">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(#ffffff33_1px,transparent_1px),linear-gradient(90deg,#ffffff33_1px,transparent_1px)] bg-[size:16px_16px] opacity-20" />

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        <div className="absolute top-2 right-2 flex flex-col gap-1 z-40">
          <button
            className={`w-7 h-7 flex items-center justify-center border-2 border-[#ffffff] text-[8px] font-bold cursor-pointer transition-colors ${isMuted ? 'bg-[#ff0000] text-[#ffffff]' : 'bg-[#0047ff] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#000000]'}`}
            onClick={toggleMute}
            aria-label="Toggle Mute"
            title="Toggle Mute"
          >
            {isMuted ? 'MUTE' : 'VOL'}
          </button>
          <button
            className="w-7 h-7 flex items-center justify-center border-2 border-[#ffffff] text-[8px] font-bold cursor-pointer bg-[#ffcc00] text-[#000000] hover:bg-[#ffffff] transition-colors"
            onClick={toggleSensitivity}
            aria-label="Adjust Sensitivity"
            title="Microphone Sensitivity"
          >
            {sensitivity}x
          </button>
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="ring1 absolute w-14 h-14 rounded-none border-2 border-[#ffcc00] opacity-0" />
          <div className="ring2 absolute w-14 h-14 rounded-none border-2 border-[#0047ff] opacity-0" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
          <button
            className="play-btn pointer-events-auto w-10 h-10 border-2 border-[#ffffff] bg-[#ffcc00] text-[#000000] cursor-pointer flex items-center justify-center shadow-[2px_2px_0px_0px_#ffffff] hover:bg-[#ffffff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047ff] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0a0a0a]"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause introduction" : "Play introduction"}
          >
          <svg className="w-5 h-5 ml-0.5" style={{ display: isPlaying ? 'none' : 'block' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg className="w-5 h-5" style={{ display: isPlaying ? 'block' : 'none' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          </svg>
        </button>
        </div>
      </div>

      <div className="p-5 relative z-10 bg-[#0a0a0a]">
        <h2 className="name text-xl font-black text-[#f5f5f5] m-0 mb-4 tracking-tighter uppercase opacity-0 translate-y-2 leading-[1.2]">
          Hey, I'm <span className="text-[#000000] bg-[#ffcc00] px-1.5 py-0.5 inline-block border-2 border-[#ffffff] shadow-[2px_2px_0px_0px_#ffffff] -rotate-2">Rudranil</span><br/><span className="inline-block mt-2">Call me Raj.</span>
        </h2>

        <div className="meta-row flex justify-between items-center text-[10px] font-bold text-[#f5f5f5] opacity-0 border-t-2 border-solid border-[#ffffff] pt-4">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 border-2 border-[#ffffff] transition-colors ${isPlaying ? 'bg-[#ffcc00]' : 'bg-[#0a0a0a]'}`} />
            <span className="uppercase tracking-widest">[{statusText}]</span>
          </div>
          <button
            className="bg-[#0047ff] text-[#ffffff] px-2 py-1 font-bold text-[10px] uppercase tracking-widest cursor-pointer hover:bg-[#ffffff] hover:text-[#000000] transition-all border-2 border-[#ffffff] shadow-[2px_2px_0px_0px_#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffcc00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0a0a0a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
            aria-expanded={isTranscriptOpen}
            aria-controls="transcript-region"
          >
            {isTranscriptOpen ? 'Hide_Log' : 'View_Log'}
          </button>
        </div>

        <div
          id="transcript-region"
          ref={transcriptRef}
          className="overflow-hidden opacity-0"
          role="region"
          aria-hidden={!isTranscriptOpen}
        >
          <div className="bg-[#0a0a0a] border-2 border-[#ffffff] p-4 text-xs leading-[18px] text-[#f5f5f5] shadow-[inset_0_0_0_2px_#0047ff]">
            <p className="mb-2 text-[#ffcc00] font-bold uppercase tracking-widest border-b-2 border-[#ffffff] pb-1 inline-block text-[10px]">&gt; PROFILE_DATA</p>
            <br/>
            I'm a backend developer and a BCA student at Dr. B.C. Roy Academy of Professional Courses, currently holding a 7.85 CGPA.
            <br/><br/>
            I build with <span className="text-[#000000] bg-[#ffcc00] px-1 font-bold border border-[#ffffff]">Node.js</span>, <span className="text-[#000000] bg-[#ffcc00] px-1 font-bold border border-[#ffffff]">Express</span>, and <span className="text-[#000000] bg-[#ffcc00] px-1 font-bold border border-[#ffffff]">React</span> — writing clean REST APIs and thinking in systems, not just code.
            <br/><br/>
            Beyond the terminal, I'm a guitarist and a street photographer. Welcome to my world. Let's build something great.
            <span className="inline-block w-2 h-3 bg-[#ffcc00] ml-1.5 animate-pulse align-middle border border-[#ffffff]" />
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src="/voice-intro.mp3"
        preload="metadata"
        onPlay={() => { setIsPlaying(true); setStatusText('SYS_PLAYING'); }}
        onPause={() => { setIsPlaying(false); setStatusText('SYS_READY'); }}
        onEnded={() => { setIsPlaying(false); setStatusText('SYS_READY'); }}
        onError={() => setStatusText('ERR_NOT_FOUND')}
      />
    </div>
  );
}
