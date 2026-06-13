import React from "react";
import { motion } from "framer-motion";
import photoPath from "@assets/image_1781379530485.png";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
    const element = document.querySelector(targetId);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden border-b-2 border-border pt-12 lg:pt-0">
      <HeroCanvas />
      <div className="absolute inset-0 scanline opacity-3 pointer-events-none z-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative grid lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-8 flex flex-col gap-6 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 text-xs sm:text-sm font-mono text-secondary mb-2 uppercase"
          >
            <span className="border border-secondary/30 bg-secondary/10 px-2 py-1">[STATUS: ACTIVE_DEVELOPMENT]</span>
            <span className="border border-secondary/30 bg-secondary/10 px-2 py-1">[LOCATION: WB_INDIA]</span>
            <span className="border border-secondary/30 bg-secondary/10 px-2 py-1">[OPEN_TO_WORK: TRUE]</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[clamp(3rem,8vw,7.5rem)] font-bold leading-none tracking-tight text-foreground uppercase"
          >
            RUDRANIL <br/>
            KESH
          </motion.h1>

          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-mono text-lg sm:text-xl text-primary max-w-2xl"
          >
            OPERATOR REGISTER // BCA_STUDENT | BACKEND_DEVELOPER | SYSTEM_BUILDER
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-6"
          >
            <button onClick={() => handleScrollTo("#resume")} className="cyber-button px-6 py-3 text-sm font-bold bg-primary text-primary-foreground border-primary">
              [DOWNLOAD CV]
            </button>
            <button onClick={() => handleScrollTo("#projects")} className="cyber-button px-6 py-3 text-sm font-bold">
              [VIEW PROJECTS]
            </button>
            <button onClick={() => handleScrollTo("#contact")} className="cyber-button px-6 py-3 text-sm font-bold text-secondary border-secondary hover:bg-secondary/10">
              [CONTACT OPERATOR]
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-secondary/20 mix-blend-overlay z-10 pointer-events-none"></div>
            <div className="absolute inset-0 border-2 border-border cyber-card p-2 animate-[pulse-border_4s_infinite]">
              <div className="absolute top-2 left-2 w-2 h-2 bg-primary"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-primary"></div>
              <div className="absolute bottom-2 left-2 w-2 h-2 bg-primary"></div>
              <div className="absolute bottom-2 right-2 w-2 h-2 bg-primary"></div>
              <img 
                src={photoPath} 
                alt="Rudranil Kesh" 
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Pulsing blue glow behind */}
            <div className="absolute -inset-4 bg-secondary/20 blur-2xl -z-10 rounded-full animate-pulse"></div>
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse-border {
          0%, 100% { border-color: hsl(var(--border)); }
          50% { border-color: hsl(var(--secondary)); }
        }
      `}} />
    </section>
  );
}
