import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  
  const navLinks = [
    { label: "[01 // ABOUT]", href: "#about" },
    { label: "[02 // PROJECTS]", href: "#projects" },
    { label: "[03 // SKILLS]", href: "#skills" },
    { label: "[04 // RESUME]", href: "#resume" },
    { label: "[05 // CONTACT]", href: "#contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b-2 border-border bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href="#" className="font-mono font-bold text-lg text-foreground hover:text-primary transition-colors flex items-center gap-2">
            RUDRANIL_KESH
          </a>
          <div className="hidden md:flex border border-primary text-primary px-2 py-0.5 text-xs font-mono uppercase bg-primary/10">
            OPERATOR PANEL
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="font-mono text-sm text-muted-foreground hover:text-primary relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button 
            onClick={toggle}
            className="font-mono text-sm font-bold border-2 border-border px-3 py-1 hover:text-primary hover:border-primary transition-colors uppercase ml-4"
          >
            [ {theme === "dark" ? "LIGHT" : "DARK"} ]
          </button>
        </div>
      </div>
    </nav>
  );
}
