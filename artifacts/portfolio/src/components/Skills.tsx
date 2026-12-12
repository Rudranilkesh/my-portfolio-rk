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
  SiKotlin,
  SiExpo,
  SiTypescript,
  SiMysql,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

const skillIcons = {
  Kotlin: [SiKotlin],
  "React Native": [SiReact],
  Expo: [SiExpo],
  TypeScript: [SiTypescript],
  MySQL: [SiMysql],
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
const rows = [
  ["JavaScript", "TypeScript", "Python"],
  ["HTML & CSS", "React", "Tailwind CSS", "Vite"],
  ["Node.js", "Express.js", "MongoDB", "MySQL"],
  ["React Native", "Expo", "Kotlin"],
  ["Git & GitHub", "Postman", "SQL"],
] as const;
const additional = ["Java", "C / C++", "EJS", "GSAP", "Data structures", "Object-oriented programming", "Database management", "Operating systems"] as const;

function SkillRow({ tools }: { tools: readonly (keyof typeof skillIcons)[] }) {
  return (
    <ul className="skill-row">
      {tools.map(tool => (
        <li key={tool}>
          <span aria-hidden="true">{skillIcons[tool].map((Icon, i) => <Icon key={i} />)}</span>
          {tool}
        </li>
      ))}
    </ul>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <h2>Tools <em>&amp; languages</em></h2>
      {rows.map(tools => <SkillRow key={tools[0]} tools={tools} />)}
      <details>
        <summary>More skills</summary>
        <SkillRow tools={additional} />
      </details>
    </section>
  );
}
