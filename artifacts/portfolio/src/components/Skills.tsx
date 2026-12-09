import SectionIntro from "./ui/SectionIntro";
import SectionHologram from "./SectionHologram";
import { Boxes, Cpu, Database, ListTree } from "lucide-react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiGsap,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiEjs,
  SiOpenjdk,
  SiC,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

const skillIcons = {
  "HTML & CSS": [SiHtml5, SiCss],
  JavaScript: [SiJavascript],
  React: [SiReact],
  "Tailwind CSS": [SiTailwindcss],
  Vite: [SiVite],
  GSAP: [SiGsap],
  "Node.js": [SiNodedotjs],
  "Express.js": [SiExpress],
  Python: [SiPython],
  SQL: [TbSql],
  MongoDB: [SiMongodb],
  EJS: [SiEjs],
  Java: [SiOpenjdk],
  "C / C++": [SiC, SiCplusplus],
  "Git & GitHub": [SiGit, SiGithub],
  Postman: [SiPostman],
  "Data structures": [ListTree],
  "Object-oriented programming": [Boxes],
  "Database management": [Database],
  "Operating systems": [Cpu],
};
export const groups = [
  {
    name: "Frontend",
    code: "A",
    tools: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Vite",
      "GSAP",
    ],
  },
  {
    name: "Backend & languages",
    code: "B",
    tools: [
      "Node.js",
      "Express.js",
      "Python",
      "SQL",
      "MongoDB",
      "EJS",
      "Java",
      "C / C++",
    ],
  },
  {
    name: "Tools & foundations",
    code: "C",
    tools: [
      "Git & GitHub",
      "Postman",
      "Data structures",
      "Object-oriented programming",
      "Database management",
      "Operating systems",
    ],
  },
] as const;
export default function Skills() {
  return (
    <section id="skills" className="flow-section flow-shell">
      <SectionIntro
        number="03"
        label="TECH STACK"
        title="Tools & languages"
      >
        <SectionHologram kind="stack" />
        <p>
          A growing toolkit for building interfaces, services, and the
          connections between them.
        </p>
      </SectionIntro>
      <div className="flow-skills-grid">
        {groups.map((group) => (
          <div key={group.code} className="flow-skill-group">
            <div className="flow-skill-heading">
              <span>{group.code}</span>
              <h3>{group.name}</h3>
              <span>{String(group.tools.length).padStart(2, "0")}</span>
            </div>
            <ul>
              {group.tools.map((tool) => (
                <li key={tool}>
                  <span className="flow-skill-icon" aria-hidden="true">
                    {skillIcons[tool].map((Icon, index) => (
                      <Icon key={index} />
                    ))}
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
