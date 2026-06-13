import React from "react";
import { motion } from "framer-motion";
import photoPath from "@assets/image_1781379530485.png";

export default function About() {
  return (
    <section id="about" className="py-24 border-b-2 border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground" data-text="[01 // ABOUT]">
            [01 // ABOUT]
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-4 cyber-card p-6"
          >
            <div className="aspect-square mb-6 border-2 border-border overflow-hidden relative group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img 
                src={photoPath} 
                alt="Rudranil Kesh" 
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            
            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">NAME:</span>
                <span className="text-foreground font-bold">RUDRANIL KESH</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">ROLE:</span>
                <span className="text-primary font-bold">BACKEND_DEVELOPER</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">ACADEMIC:</span>
                <span className="text-foreground text-right">BCA STUDENT<br/><span className="text-secondary text-xs">(CGPA: 7.85)</span></span>
              </div>
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">STATUS:</span>
                <div className="flex items-center gap-2">
                  <div className="status-dot"></div>
                  <span className="text-foreground text-xs">ACTIVE_DEVELOPMENT</span>
                </div>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-muted-foreground">LOCATION:</span>
                <span className="text-foreground text-right">DURGAPUR, WB, INDIA</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-8 cyber-panel p-8 md:p-12 text-lg leading-relaxed space-y-6"
          >
            <p>
              I am a BCA student at Dr. B.C. Roy Academy of Professional Courses building backend systems, full-stack applications, and exploring the edges of software engineering. I write Node.js services, design REST APIs, and obsess over clean architecture.
            </p>
            <p>
              Beyond code, I am a guitarist and photographer — bringing the same discipline and eye for detail into everything I build.
            </p>
            
            <div className="pt-8 mt-8 border-t border-border/30 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-center">
              <div className="stat-box-anim p-4 border border-border/30 bg-card hover:border-primary transition-colors">
                <div className="text-3xl font-bold text-primary mb-2">05+</div>
                <div className="text-xs text-muted-foreground">MAJOR PROJECTS</div>
              </div>
              <div className="stat-box-anim p-4 border border-border/30 bg-card hover:border-primary transition-colors">
                <div className="text-3xl font-bold text-primary mb-2">2k+</div>
                <div className="text-xs text-muted-foreground">HOURS CODING</div>
              </div>
              <div className="stat-box-anim p-4 border border-border/30 bg-card hover:border-primary transition-colors">
                <div className="text-3xl font-bold text-primary mb-2">01</div>
                <div className="text-xs text-muted-foreground">MISSION</div>
              </div>
              <div className="stat-box-anim p-4 border border-border/30 bg-card hover:border-primary transition-colors">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <div className="text-xs text-muted-foreground">CURIOSITY</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
