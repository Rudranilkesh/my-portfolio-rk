import { Award } from "lucide-react";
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

export default function Resume() {
  return (
    <details id="resume"><summary>Education and certificates</summary>
      <div className="flow-education education-deck">
        {education.map((item) => (
          <article key={item.degree}>
            <div className="flow-education-period">
              <p>{item.period}</p>
            </div>
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
            </div>
            <div className="flow-education-score">
              <strong>
                {item.score}
              </strong>
              <span>{item.scale}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="flow-certificates">
        <h3>
          Certificates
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
    </details>
  );
}
