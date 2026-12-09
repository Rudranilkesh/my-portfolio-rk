import SectionIntro from "./ui/SectionIntro";
const steps = [
  [
    "Understand",
    "Start with the problem.",
    "Work out who needs the feature, what it should do, and what can go wrong.",
  ],
  [
    "Sketch",
    "Make the structure clear.",
    "Map the interface, the data, and how the pieces will communicate.",
  ],
  [
    "Build",
    "One useful piece at a time.",
    "Keep the code focused and the feedback loop short.",
  ],
  [
    "Check",
    "Try the awkward cases.",
    "Test the interactions, smaller screens, empty inputs, and failure states.",
  ],
  [
    "Ship",
    "Put the work into the world.",
    "Connect the pieces, check the live experience, and share the source.",
  ],
  [
    "Improve",
    "Keep asking better questions.",
    "Use what the project teaches me to make the next iteration clearer.",
  ],
];
export default function Process() {
  return (
    <section id="process" className="flow-section flow-shell">
      <SectionIntro
        number="02"
        label="HOW I WORK"
        title="Think it through."
        accent="Then build it well."
      >
        <p>
          A simple approach to learning through projects: understand the
          problem, work in small steps, and keep improving.
        </p>
      </SectionIntro>
      <ol className="flow-process-grid">
        {steps.map(([name, subtitle, text], index) => (
          <li key={name}>
            <span className="flow-process-number">
              {String(index + 1).padStart(2, "0")}
              <span aria-hidden="true">↗</span>
            </span>
            <h3>{name}</h3>
            <p className="flow-process-subtitle">{subtitle}</p>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
