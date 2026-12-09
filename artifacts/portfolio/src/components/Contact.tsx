import { useEffect, useState } from "react";
import { email, projects, resumeUrl, socials } from "@/data/portfolio";
import SectionIntro from "./ui/SectionIntro";
export default function Contact() {
  const [name, setName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);
  const [clock, setClock] = useState("");
  useEffect(() => {
    const update = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <section id="contact" className="flow-section flow-shell flow-contact">
        <SectionIntro
          number="07"
          label="LET'S CONNECT"
          title="Have something"
          accent="worth building?"
        >
          <p>
            I'm open to opportunities, collaborations, and conversations about
            code. Tell me what you have in mind.
          </p>
        </SectionIntro>
        <div className="flow-contact-grid">
          <div>
            <p className="flow-bio">
              A useful product starts with a good problem. I'd love to hear
              about yours.
            </p>
            <p className="flow-muted">
              Backend services, web applications, or a thoughtful interface —
              let's talk about the next step.
            </p>
            <a
              className="flow-button"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé ↗
            </a>
          </div>
          <div>
            <p className="flow-eyebrow">WRITE TO ME</p>
            <a className="flow-email" href={`mailto:${email}`}>
              {email}
              <span>↗</span>
            </a>
            <div className="flow-socials">
              {socials.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
        <details className="flow-composer">
          <summary>
            Prefer to draft a message here? <span>+</span>
          </summary>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const subject = `Portfolio enquiry from ${name}`;
              const body = `From: ${name}\nReply to: ${replyEmail}\n\n${message}`;
              window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              setPrepared(true);
            }}
          >
            <div className="flow-form-grid">
              <label>
                Your name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                Your email
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={replyEmail}
                  onChange={(event) => setReplyEmail(event.target.value)}
                />
              </label>
            </div>
            <label>
              Your message
              <textarea
                required
                name="message"
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            <button className="flow-button is-primary" type="submit">
              Open email draft ↗
            </button>
            <p className="flow-form-help" role="status">
              {prepared
                ? "Email draft requested. Send it from your email app. If nothing opened, use the email address above."
                : "Opens your email app with a draft. Nothing is submitted or stored by this website."}
            </p>
          </form>
        </details>
        <div className="flow-end-stats">
          <div>
            <strong>
              {projects.length}
              <span>+</span>
            </strong>
            <p>PROJECTS TO EXPLORE</p>
          </div>
          <div>
            <strong>3</strong>
            <p>AREAS / FRONTEND · BACKEND · TOOLS</p>
          </div>
          <div>
            <strong>∞</strong>
            <p>THINGS LEFT TO LEARN</p>
          </div>
        </div>
      </section>
      <footer className="flow-footer flow-shell">
        <div className="flow-footer-top">
          <div>
            <p className="flow-eyebrow">ELSEWHERE</p>
            <div className="flow-footer-socials">
              {socials.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="flow-eyebrow">LOCAL TIME / INDIA</p>
            <p className="flow-local-time">
              {clock || "India"} <span>IST</span>
            </p>
          </div>
          <a className="flow-back-top" href="#hero" aria-label="Back to top">
            ↑
          </a>
        </div>
        <a
          className="flow-footer-word"
          href="#hero"
          aria-label="Rudranil Kesh, back to top"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const link = event.currentTarget;
            const bounds = link.getBoundingClientRect();
            link.style.setProperty("--footer-glow-x", `${event.clientX - bounds.left}px`);
            link.style.setProperty("--footer-glow-y", `${event.clientY - bounds.top}px`);
            link.dataset.spotlight = "true";
          }}
          onPointerLeave={(event) => delete event.currentTarget.dataset.spotlight}
        >
          <span aria-hidden="true">RUDRANIL_</span>
          <span className="flow-footer-lit" aria-hidden="true">RUDRANIL_</span>
        </a>
        <div className="flow-footer-bottom">
          <span>© {new Date().getFullYear()} RUDRANIL KESH</span>
          <span>DESIGNED WITH INTENT. BUILT TO KEEP LEARNING.</span>
        </div>
      </footer>
    </>
  );
}
