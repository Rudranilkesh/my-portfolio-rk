import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import NavLinkHoverEffect from "./NavLinkHoverEffect";



export default function Navbar() {
  const { theme, toggle } = useTheme();
  const colors = React.useMemo(() => {
    const isDark = theme === "dark";
    return {
      primary: isDark ? "#F4D03F" : "#D49A00",
      secondary: isDark ? "#4DA3FF" : "#005BD8",
    };
  }, [theme]);

  const navLinks = [
    { label: "ABOUT", sequence: "01", href: "#about" },
    { label: "PROJECTS", sequence: "02", href: "#projects" },
    { label: "SKILLS", sequence: "03", href: "#skills" },
    { label: "RESUME", sequence: "04", href: "#resume" },
    { label: "CONTACT", sequence: "05", href: "#contact" },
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
    <div className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 py-4 pointer-events-none" style={{ perspective: 1000 }}>
      <nav
        className="pointer-events-auto max-w-7xl mx-auto border-2 border-border bg-card/90 backdrop-blur-md transition-shadow duration-300 relative overflow-hidden"
        style={{
          boxShadow: `4px 4px 0px 0px ${colors.primary}`,
        }}
      >
        {/* Scanlines layer */}
        <div className="pointer-events-none absolute inset-0 scanline opacity-[0.02] z-20" />

        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative z-30">
          <div className="flex items-center gap-4">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 shrink-0"
              style={{ color: colors.primary }}
            >
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <a href="#" className="font-mono font-bold text-lg text-foreground hover:text-primary transition-colors flex items-center gap-2">
              RUDRANIL_KESH
            </a>
            <div
              className="hidden md:flex border text-[10px] px-2 py-0.5 font-mono uppercase bg-primary/10 shrink-0"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              OPERATOR PANEL
            </div>

          </div>

          <div className="flex items-center gap-6">
            <div
              className="hidden lg:flex items-center gap-4 relative"
            >
              {navLinks.map((link) => (
                <NavLinkHoverEffect
                  key={link.href}
                  label={link.label}
                  sequence={link.sequence}
                  onClick={(e) => handleScroll(e, link.href)}
                  primaryColor={colors.primary}
                />
              ))}
            </div>

            <button
              onClick={toggle}
              className="font-mono text-xs font-bold border-2 border-border px-3 py-1 hover:text-primary hover:border-primary transition-colors uppercase shrink-0"
            >
              [ {theme === "dark" ? "LIGHT" : "DARK"} ]
            </button>
          </div>
        </div>
      </nav>

      {/* Marquee Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes navMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: navMarquee 20s linear infinite;
        }
      `}} />
    </div>
  );
}
