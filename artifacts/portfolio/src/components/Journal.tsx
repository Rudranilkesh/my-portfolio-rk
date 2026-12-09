import SectionIntro from "./ui/SectionIntro";
import { socials } from "@/data/portfolio";
const notes = [
  {
    tag: "INTERFACE ENGINEERING",
    title: "Keeping a visual portfolio lightweight",
    intro:
      "The visual details should help the work stand out, while the page remains easy to use.",
    body: "This portfolio uses responsive WebP portraits, native scrolling, and grouped skill lists. The wordmark effect is an optional enhancement for fine pointers; mobile visitors receive ordinary text. Extra interactions, including the folder directory, load only when needed. Reduced-motion preferences remove nonessential movement.",
  },
  {
    tag: "BACKEND NOTES",
    title: "Putting the counters behind an API",
    intro:
      "A small feature becomes a useful exercise in separating interface and persistence.",
    body: "The visitor and appreciation counters call Express endpoints. MongoDB stores the shared values, while the frontend handles loading and errors. The database connection stays in the backend environment. Likes use a browser identifier and an explicit liked state; they are a casual appreciation feature, not verified unique-person analytics.",
  },
  {
    tag: "LEARNING BY BUILDING",
    title: "Starting with the browser's own tools",
    intro:
      "Small JavaScript projects make the relationship between events, state, and the DOM easier to see.",
    body: "Taskflow and Karcha began with HTML, CSS, and JavaScript. Their value as exercises is in working through interactions directly: responding to an input, keeping the displayed state consistent, and arranging information clearly. The linked repositories show the implementations behind those exercises.",
  },
];
export default function Journal() {
  return (
    <section id="journal" className="flow-section flow-shell">
      <SectionIntro
        number="06"
        label="BUILD NOTES"
        title="Build notes"
      >
        <p>
          Notes on this portfolio and the projects around it. No publishing
          schedule; just things worth explaining.
        </p>
      </SectionIntro>
      <aside className="flow-news" aria-labelledby="tech-news-title">
        <div>
          <h3 id="tech-news-title">Tech news & updates</h3>
          <p>I share tech news and developer updates on X and LinkedIn.</p>
        </div>
        <div className="flow-socials">
          {socials.filter(({ label }) => label === "X" || label === "LinkedIn").map(({ label, href }) => (
            <a className="flow-button" key={label} href={href} target="_blank" rel="noopener noreferrer">Follow on {label} ↗</a>
          ))}
        </div>
      </aside>
      <div className="flow-journal-grid">
        {notes.map((note, index) => (
          <article className="flow-note" key={note.title}>
            <div className="flow-note-art" aria-hidden="true">
              <span>
                {
                  ["{ performance }", "db.connect()", "document.create()"][
                    index
                  ]
                }
              </span>
              <b>{String(index + 1).padStart(2, "0")}</b>
            </div>
            <p className="flow-eyebrow">{note.tag}</p>
            <h3>{note.title}</h3>
            <p>{note.intro}</p>
            <details>
              <summary>
                Read build note <span>+</span>
              </summary>
              <p>{note.body}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
