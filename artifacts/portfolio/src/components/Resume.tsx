import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  const education = [
    {
      degree: "BCA",
      institution: "Dr. B.C. Roy Academy",
      period: "Aug 2024–Aug 2028",
      score: "CGPA: 7.85"
    },
    {
      degree: "XII Commerce",
      institution: "Durgapur Projects Boys High School",
      period: "2022–2024",
      score: "89%"
    },
    {
      degree: "X",
      institution: "Suren Chandra Modern School",
      period: "2009–2022",
      score: "79.71%"
    }
  ];

  const certifications = [
    "Python Programming — GeeksforGeeks",
    "Full-Stack Development — Udemy"
  ];

  return (
    <section id="resume" className="py-24 border-b-2 border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex justify-between items-end"
        >
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground" data-text="[04 // RESUME]">
            [04 // RESUME]
          </h2>
          <a href="#" className="hidden md:inline-block cyber-button px-6 py-3 text-sm font-bold bg-primary text-primary-foreground border-primary">
            [DOWNLOAD CV]
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <h3 className="font-mono text-secondary mb-8 text-lg">
              &gt; EDUCATION_TIMELINE
            </h3>
            
            <div className="space-y-0 relative before:hidden">
              <div className="timeline-line-anim absolute top-0 bottom-0 ml-5 -translate-x-px md:mx-auto md:left-1/2 md:translate-x-[-50%] w-0.5 bg-gradient-to-b from-transparent via-border to-transparent scale-y-0 origin-top"></div>
              {education.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active py-6"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-none border-2 border-border bg-card shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[2px_2px_0px_0px_hsl(var(--primary))] z-10 group-hover:bg-primary transition-colors duration-300">
                    <span className="w-3 h-3 bg-secondary rounded-none group-hover:bg-primary-foreground"></span>
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] cyber-panel p-6 group-hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                      <h4 className="font-bold text-lg font-sans">{item.degree}</h4>
                      <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-1 border border-primary/30 w-fit">{item.period}</span>
                    </div>
                    <div className="text-muted-foreground mb-4 text-sm font-mono">{item.institution}</div>
                    <div className="text-foreground font-mono text-sm border-t border-border/30 pt-4 mt-2">
                      &gt; SCORE: <span className="text-[#00FF66]">{item.score}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="font-mono text-secondary mb-8 text-lg">
                &gt; CERTIFICATIONS
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="cyber-panel p-4 flex items-start gap-4"
                  >
                    <div className="w-6 h-6 border border-primary flex items-center justify-center shrink-0 mt-0.5 bg-primary/10 text-primary">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <div className="font-mono text-sm leading-relaxed text-foreground">
                      {cert}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <a href="#" className="md:hidden block w-full cyber-button px-6 py-4 text-center text-sm font-bold bg-primary text-primary-foreground border-primary">
              [DOWNLOAD CV]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
