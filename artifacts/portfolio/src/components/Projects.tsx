import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import AnimatedContent from "./ui/AnimatedContent";
import SpotlightCard from "./ui/SpotlightCard";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Selected work</h2>
      <div className="work-grid">
        {projects.map(project => (
          <AnimatedContent key={project.id}>
            <article>
              <a href={project.live} target="_blank" rel="noreferrer">
                <SpotlightCard>
                  <img src={`/assets/projects/${project.id}.jpg`} alt="" loading="lazy" />
                </SpotlightCard>
                <h3>{project.title} <ArrowUpRight /></h3>
              </a>
              <p>{project.description}</p>
              <details>
                <summary>How I built it</summary>
                <p>{project.note}</p>
                <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              </details>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
                <a href={project.github} target="_blank" rel="noreferrer"><Github /> Code</a>
              </div>
            </article>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
