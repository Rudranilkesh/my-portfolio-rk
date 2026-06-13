import React from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "LANGUAGES",
    skills: ["C", "C++", "Python", "Java", "JavaScript", "SQL"]
  },
  {
    title: "BACKEND / WEB",
    skills: ["Node.js", "Express.js", "EJS", "HTML", "CSS", "ReactJS"]
  },
  {
    title: "CORE CONCEPTS",
    skills: ["DSA", "Full-Stack Dev", "OOP", "DBMS", "Operating Systems"]
  },
  {
    title: "TOOLS",
    skills: ["Git", "GitHub", "Microsoft Office", "Postman"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-b-2 border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground" data-text="[03 // SKILLS MATRIX]">
            [03 // SKILLS MATRIX]
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="cyber-panel p-6"
            >
              <h3 className="font-mono text-secondary mb-6 text-sm border-b border-secondary/30 pb-2">
                // {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + (i * 0.05) }}
                    className="skill-badge-anim px-3 py-1.5 font-mono text-xs font-bold uppercase bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
