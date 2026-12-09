import { useEffect, useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { resumeUrl } from "@/data/portfolio";
const links = [
  ["Work", "projects"],
  ["Process", "process"],
  ["Stack", "skills"],
  ["Activity", "activity"],
  ["Education", "resume"],
  ["Journal", "journal"],
  ["Views", "views"],
  ["Connect", "contact"],
];
export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("navigation-toggle")?.focus();
      }
    };
    if (open) document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="flow-nav-wrap">
      <nav className="flow-nav flow-shell" aria-label="Primary">
        <a className="flow-logo" href="#hero" aria-label="Rudranil Kesh — home">
          <span>
            RK<span className="flow-logo-dot">_</span>
          </span>
          <b>Rudranil Kesh</b>
        </a>
        <div className="flow-desktop-links">
          {links.map(([name, id], i) => (
            <a key={id} href={`#${id}`}>
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {name}
            </a>
          ))}
        </div>
        <div className="flow-nav-actions">
          <button
            className="flow-theme"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☼" : "☾"}
          </button>
          <a
            className="flow-nav-resume"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé ↗
          </a>
          <button
            id="navigation-toggle"
            className="flow-menu-button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close −" : "Menu +"}
          </button>
        </div>
        {open && (
          <div id="mobile-navigation" className="flow-mobile-links">
            {links.map(([name, id], i) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {name}
                <span>↗</span>
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
