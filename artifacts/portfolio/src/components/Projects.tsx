import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Online Voting Application",
    difficulty: "Hard",
    date: "Jan–Feb 2026",
    tech: ["Node.js", "Express.js", "REST APIs", "JavaScript", "HTML", "CSS"],
    description: "Backend-driven voting system with RESTful APIs for voter registration, candidate management, and secure vote casting. Server-side validation and clean API design.",
    github: "https://github.com/Rudranilkesh",
    live: null
  },
  {
    id: 2,
    title: "Assignment 1",
    difficulty: "Easy",
    tech: ["HTML", "CSS", "Responsive"],
    description: "Minimal responsive layout showcasing clean semantic HTML and CSS structure.",
    github: "https://github.com/Rudranilkesh/assignment1easy",
    live: "https://assignment1easy.vercel.app/"
  },
  {
    id: 3,
    title: "Assignment 2",
    difficulty: "Hard",
    tech: ["JavaScript", "CSS Grid", "Interactivity"],
    description: "Advanced frontend challenge with complex grid structures, rich interactive states, and clean design patterns.",
    github: "https://github.com/Rudranilkesh/assignment2hard",
    live: "https://rudranilkesh.github.io/assignment2hard/"
  },
  {
    id: 4,
    title: "Assignment 3",
    difficulty: "Medium",
    tech: ["JavaScript", "Flexbox", "Dashboard", "State Management"],
    description: "Interactive dashboard focusing on structured data presentation, tabbed navigation, and user state handling.",
    github: "https://github.com/Rudranilkesh/Assignment3medium",
    live: "https://rudranilkesh.github.io/Assignment3medium/"
  },
  {
    id: 5,
    title: "Assignment 4",
    difficulty: "Creative",
    tech: ["GSAP", "Typography", "Brutalism", "Interactions"],
    description: "Creative agency-styled project — elegant typography, hover animations, smooth visual flow.",
    github: "https://github.com/Rudranilkesh/assignment4shreyians",
    live: "https://rudranilkesh.github.io/assignment4shreyians/"
  },
  {
    id: 6,
    title: "Assignment 5",
    difficulty: "Hard",
    tech: ["JavaScript", "Accessibility", "Design Systems", "Web Performance"],
    description: "Complex interface with advanced layouts, dynamic filtering, keyboard-first accessibility, performance optimizations.",
    github: "https://github.com/Rudranilkesh/assignment5hard",
    live: "https://rudranilkesh.github.io/assignment5hard/"
  }
];

const filters = ["All", "Easy", "Medium", "Hard", "Creative"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(p => 
    activeFilter === "All" ? true : p.difficulty === activeFilter
  );

  return (
    <section id="projects" className="py-24 border-b-2 border-border bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground" data-text="[02 // PROJECTS]">
            [02 // PROJECTS]
          </h2>
          
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 font-mono text-sm border-2 transition-all duration-200 ${
                  activeFilter === filter 
                    ? "border-primary bg-primary text-primary-foreground font-bold translate-x-[2px] translate-y-[2px] shadow-none" 
                    : "border-border bg-card text-muted-foreground hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_hsl(var(--primary))]"
                }`}
              >
                [{filter.toUpperCase()}]
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="project-card-anim cyber-card p-6 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold font-sans leading-tight pr-4">{project.title}</h3>
                  <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase whitespace-nowrap ${
                    project.difficulty === 'Hard' ? 'bg-destructive/20 text-destructive border border-destructive/50' :
                    project.difficulty === 'Medium' ? 'bg-primary/20 text-primary border border-primary/50' :
                    project.difficulty === 'Creative' ? 'bg-secondary/20 text-secondary border border-secondary/50' :
                    'bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/50'
                  }`}>
                    {project.difficulty}
                  </span>
                </div>
                
                {project.date && (
                  <div className="text-xs font-mono text-muted-foreground mb-4">
                    {project.date}
                  </div>
                )}
                
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 text-xs font-mono bg-border/10 text-foreground border border-border/20">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-auto">
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="cyber-button px-4 py-2 text-xs flex-1 text-center bg-primary text-primary-foreground border-primary"
                    >
                      LIVE LINK
                    </a>
                  )}
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="cyber-button px-4 py-2 text-xs flex-1 text-center"
                  >
                    SOURCE CODE
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
