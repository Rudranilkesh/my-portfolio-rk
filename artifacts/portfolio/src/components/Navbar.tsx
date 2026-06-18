import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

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

function MeshCore({ color }: { color: string }) {
  const meshRef = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 1.2;
      meshRef.current.rotation.y += delta * 0.9;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial 
        color={color} 
        wireframe 
        emissive={color}
        emissiveIntensity={0.8}
      />
    </mesh>
  );
}

function NavbarCore({ color }: { color: string }) {
  return (
    <div className="w-8 h-8 relative shrink-0">
      <Canvas 
        camera={{ position: [0, 0, 1.8], fov: 45 }} 
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[2, 2, 2]} intensity={1.5} />
        <MeshCore color={color} />
      </Canvas>
    </div>
  );
}

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const navRef = React.useRef<HTMLElement>(null);
  const [hasWebGL, setHasWebGL] = React.useState(false);
  const [colors, setColors] = React.useState({ primary: "#F4D03F", secondary: "#4DA3FF" });

  React.useEffect(() => {
    setHasWebGL(checkWebGL());
  }, []);

  React.useEffect(() => {
    const isDark = theme === "dark";
    setColors({
      primary: isDark ? "#F4D03F" : "#D4AF37",
      secondary: isDark ? "#4DA3FF" : "#0066cc",
    });
  }, [theme]);

  // GSAP 3D hover tilt effect
  React.useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const dx = (x - rect.width / 2) / (rect.width / 2);
      const dy = (y - rect.height / 2) / (rect.height / 2);

      gsap.to(el, {
        rotationX: -dy * 10,
        rotationY: dx * 4,
        transformPerspective: 1000,
        ease: "power2.out",
        duration: 0.3,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        rotationX: 0,
        rotationY: 0,
        ease: "elastic.out(1, 0.5)",
        duration: 0.8,
      });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const navLinks = [
    { label: "[01 // ABOUT]", href: "#about" },
    { label: "[02 // PROJECTS]", href: "#projects" },
    { label: "[03 // SKILLS]", href: "#skills" },
    { label: "[04 // RESUME]", href: "#resume" },
    { label: "[05 // CONTACT]", href: "#contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 py-4 pointer-events-none" style={{ perspective: 1000 }}>
      <nav 
        ref={navRef}
        className="pointer-events-auto max-w-7xl mx-auto border-2 border-border bg-card/90 backdrop-blur-md transition-shadow duration-300 relative overflow-hidden"
        style={{
          boxShadow: `4px 4px 0px 0px ${colors.primary}`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Scanlines layer */}
        <div className="pointer-events-none absolute inset-0 scanline opacity-[0.02] z-20" />

        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {hasWebGL ? (
              <NavbarCore color={colors.primary} />
            ) : (
              <div 
                className="w-4 h-4 border-2 animate-spin shrink-0" 
                style={{ borderColor: colors.primary, borderTopColor: "transparent" }} 
              />
            )}
            <a href="#" className="font-mono font-bold text-lg text-foreground hover:text-primary transition-colors flex items-center gap-2">
              RUDRANIL_KESH
            </a>
            <div 
              className="hidden md:flex border text-[10px] px-2 py-0.5 font-mono uppercase bg-primary/10 shrink-0"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              OPERATOR PANEL
            </div>

          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="font-mono text-sm text-muted-foreground hover:text-primary relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            
            <button 
              onClick={toggle}
              className="font-mono text-xs font-bold border-2 border-border px-3 py-1 hover:text-primary hover:border-primary transition-colors uppercase shrink-0"
            >
              [ {theme === "dark" ? "LIGHT" : "DARK"} ]
            </button>
          </div>
        </div>
      </nav>

      {/* Marquee Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes navMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: navMarquee 20s linear infinite;
        }
      `}} />
    </div>
  );
}
