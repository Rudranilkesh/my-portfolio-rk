import type { ReactNode } from "react";

// Lightweight local adaptation of React Bits SpotlightCard.
// https://reactbits.dev/components/spotlight-card
export default function SpotlightCard({ children }: { children: ReactNode }) {
  return (
    <span className="spotlight" onPointerMove={event => {
      if (event.pointerType === "touch") return;
      const card = event.currentTarget;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    }}>
      {children}
    </span>
  );
}
