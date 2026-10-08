import { useEffect, useState } from "react";
import FolderFloat from "./ui/FolderFloat";

const links = [
  { label: "GitHub", value: "https://github.com/Rudranilkesh" },
  { label: "X", value: "https://x.com/kesh_rudranil" },
  { label: "LinkedIn", value: "https://www.linkedin.com/in/rudranilkesh6/" },
  { label: "Download CV", value: "/Rudranil_resume.pdf" },
  { label: "View projects", value: "#projects" },
  { label: "Contact operator", value: "#contact" },
];

export default function HeroQuickLinks({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  const [spread, setSpread] = useState(120);

  useEffect(() => {
    const update = () => setSpread(window.innerWidth >= 640 ? 180 : 120);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="hero-actions font-mono">
      <div className="hero-action-copy">
        <span className="text-[10px] tracking-[0.18em] text-secondary">READY FOR THE NEXT BUILD</span>
        <a href="#projects" onClick={(event) => { event.preventDefault(); onScrollTo("#projects"); }}
          className="cyber-button bg-primary text-primary-foreground border-primary px-5 py-3 text-xs font-bold text-center">EXPLORE PROJECTS ↗</a>
        <a href="#contact" onClick={(event) => { event.preventDefault(); onScrollTo("#contact"); }}
          className="text-xs text-muted-foreground hover:text-primary transition-colors">LET’S BUILD SOMETHING →</a>
      </div>
      <div className="hero-folder-dock relative flex justify-center">
      <FolderFloat
        items={links}
        label="Quick links"
        sublabel="6 LINKS / HOVER OR TAP"
        className="hero-folder"
        trigger="hover"
        closeOnSelect
        physics
        drift={0.5}
        onSelect={(value) => {
          if (value.startsWith("#")) onScrollTo(value);
          else window.open(value, "_blank", "noopener,noreferrer");
        }}
        folderColor="hsl(var(--background))"
        frontColor="hsl(var(--card))"
        paperColor="hsl(var(--secondary) / 0.12)"
        itemColor="hsl(var(--card))"
        itemTextColor="hsl(var(--foreground))"
        labelColor="hsl(var(--primary))"
        width={180}
        height={132}
        radius={2}
        spread={spread}
        lift={26}
        tilt={8}
        flapAngle={34}
        restAngle={16}
        openDuration={520}
        stagger={45}
        bounce={0.3}
      />
      </div>
    </div>
  );
}
