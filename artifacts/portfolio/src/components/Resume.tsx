import SectionIntro from "./ui/SectionIntro";
import { resumeUrl } from "@/data/portfolio";
import { Award } from "lucide-react";
import SectionHologram from "./SectionHologram";
import { useEffect, useRef } from "react";
const education = [
  {
    degree: "Bachelor of Computer Applications",
    institution: "Dr. B.C. Roy Academy of Professional Courses",
    period: "Aug 2024 – Aug 2028",
    status: "IN PROGRESS",
    score: "7.85",
    scale: "CGPA",
  },
  {
    degree: "XII · Commerce",
    institution: "Durgapur Projects Boys High School",
    period: "2022 – 2024",
    status: "COMPLETED",
    score: "89%",
    scale: "XII RESULT",
  },
  {
    degree: "Secondary education",
    institution: "Suren Chandra Modern School",
    period: "2009 – 2022",
    status: "COMPLETED",
    score: "79.71%",
    scale: "X RESULT",
  },
];

function EducationReadout({ text }: { text: string }) {
  const readout = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = readout.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !("IntersectionObserver" in window))
      return;

    let frame = 0;
    const restore = () => {
      cancelAnimationFrame(frame);
      element.textContent = text;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 850;
        const number = Number.parseFloat(text);
        const decimals = text.replace("%", "").split(".")[1]?.length ?? 0;
        const suffix = text.endsWith("%") ? "%" : "";
        const animate = (now: number) => {
          if (motion.matches || document.hidden || now - start >= duration) {
            restore();
            return;
          }
          const progress = Math.max(0, (now - start) / duration);
          element.textContent =
            (number * (1 - (1 - progress) ** 3)).toFixed(decimals) + suffix;
          frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );
    observer.observe(element.closest("article") ?? element);
    return () => {
      observer.disconnect();
      restore();
    };
  }, [text]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={readout} aria-hidden="true" className="education-readout">
        {text}
      </span>
    </>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="flow-section flow-shell">
      <SectionIntro
        number="05"
        label="EDUCATION & LEARNING"
        title="Education & certificates"
      >
        <SectionHologram kind="education" />
        <p>
          Building a foundation in computer applications, then putting it into
          practice through projects.
          <br />
          <a
            className="flow-inline-link"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View my latest résumé ↗
          </a>
        </p>
      </SectionIntro>
      <div className="flow-education education-deck">
        {education.map((item, index) => (
          <article key={item.degree}>
            <div className="flow-education-period">
              <span className="flow-eyebrow">
                {String(index + 1).padStart(2, "0")} / {item.status}
              </span>
              <p>{item.period}</p>
            </div>
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
            </div>
            <div className="flow-education-score">
              <strong>
                <EducationReadout text={item.score} />
              </strong>
              <span>{item.scale}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="flow-certificates">
        <h3>
          Additional learning<span> / CERTIFICATES</span>
        </h3>
        <a
          href="https://www.geeksforgeeks.org/certificate/318de0dbbbe4a65a9138c99a2107238d"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Award aria-hidden="true" />
          <span>
            Python Programming<small>GeeksforGeeks</small>
          </span>
          <span className="flow-credential-action">View certificate ↗</span>
        </a>
        <a
          href="https://www.udemy.com/certificate/UC-0e0496f4-974b-4a43-9d33-f7fcedcc14b7/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Award aria-hidden="true" />
          <span>
            Full-Stack Development<small>Udemy</small>
          </span>
          <span className="flow-credential-action">View certificate ↗</span>
        </a>
      </div>
    </section>
  );
}
