import { ArrowUpRight } from "lucide-react";
import { resumeUrl } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <article className="internship">
        <div>
          <span className="folio">Remote · 2 months</span>
          <h3>Research &amp; Development Intern</h3>
          <p>Ramakrishna Mission Vidyamandira, Belur</p>
          <svg className="ink-wave" viewBox="0 -20 340 135" fill="none" stroke="currentColor" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <path key={i} d={`M1 ${54+i} C80 ${54-i*6} 100 ${-40+i*10} 170 44 S268 ${115-i*8} 339 ${24+i}`} />
            ))}
          </svg>
        </div>
        <div>
          <p>I worked on Velora, an Android app for families. I built 45+ screens and interaction states across two sides of the app, one for parents and the other for children and teens.</p>
          <p>I used React Native, Expo and JavaScript to build the interfaces for Focus Mode, Focus Shield, Goals, Schedules and Notifications. I connected those screens to APIs backed by a Kotlin core.</p>
          <a href={resumeUrl} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight /></a>
        </div>
      </article>
    </section>
  );
}
