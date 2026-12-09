import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import SectionIntro from "./ui/SectionIntro";

function Preview({ project }: { project: Project }) {
  return (
    <div className="flow-project-art flow-project-screenshot">
      <img
        src={`/assets/projects/${project.id}.jpg`}
        alt={`${project.title} homepage`}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!selected || !dialog.current) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const activeDialog = dialog.current;
    activeDialog.showModal();
    return () => {
      if (activeDialog.open) activeDialog.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [selected]);
  const filtered = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );
  return (
    <section id="projects" className="flow-section flow-shell">
      <SectionIntro
        number="01"
        label="PROJECTS"
        title="Selected work"
      >
        <p>
          Three live builds for publishing content, sharing links, and organizing tasks.
        </p>
      </SectionIntro>
      <div className="flow-filters" aria-label="Filter projects">
        {["All", ...new Set(projects.map(({ category }) => category))].map(
          (item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
              <span>
                {item === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === item)
                      .length}
              </span>
            </button>
          ),
        )}
      </div>
      <p className="sr-only" role="status">
        Showing {filtered.length} projects
      </p>
      <div className="flow-project-grid">
        {filtered.map((project) => (
          <article className="flow-project" key={project.id}>
            <div className="flow-card-meta">
              <span>{project.kind}</span>
              <span aria-hidden="true">
                {project.number} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>
            <button
              className="flow-project-open"
              aria-label={`Open ${project.title} project details`}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(project);
              }}
            >
              <span className="flow-capture-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{new URL(project.live).hostname}</span>
              </span>
              <Preview project={project} />
            </button>
            <div className="flow-card-content">
              <div className="flow-project-title">
                <h3>
                  <button
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setSelected(project);
                    }}
                  >
                    {project.title}
                    <span>↗</span>
                  </button>
                </h3>
              </div>
              <p>{project.description}</p>
              <div className="flow-project-links">
                {project.live && (
                  <a
                    className="flow-button is-primary"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live`}
                  >
                    Live project ↗
                  </a>
                )}
                <a
                  className="flow-button"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code`}
                >
                  Source code ↗
                </a>
              </div>
              <ul className="flow-card-features" aria-label="Key features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <ul className="flow-tags" aria-label="Technologies">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <dialog
          ref={dialog}
          className="flow-project-dialog"
          aria-labelledby="project-dialog-title"
          onCancel={() => setSelected(null)}
          onClose={() => setSelected(null)}
        >
          <div className="flow-dialog-top">
            <span className="flow-eyebrow">
              PROJECT {selected.number} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <button
              className="flow-button"
              autoFocus
              onClick={() => setSelected(null)}
            >
              Close ×
            </button>
          </div>
          <p className="flow-eyebrow">{selected.kind}</p>
          <h2 id="project-dialog-title">{selected.title}</h2>
          <Preview project={selected} />
          <div className="flow-dialog-overview">
            <h3>Overview</h3>
            <div>
              <p>{selected.description}</p>
              <p>{selected.note}</p>
              <h4>Focus: {selected.focus}</h4>
              <ul className="flow-card-features" aria-label="Key features">
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <ul className="flow-tags">
                {selected.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="flow-socials">
                {selected.live && (
                  <a
                    className="flow-button is-primary"
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open live project ↗
                  </a>
                )}
                <a
                  className="flow-button"
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code ↗
                </a>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
