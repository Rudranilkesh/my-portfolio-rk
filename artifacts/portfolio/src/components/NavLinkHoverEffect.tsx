import type React from 'react';

interface NavLinkHoverEffectProps {
  label: string;
  sequence: string;
  onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  primaryColor: string;
}

export default function NavLinkHoverEffect({
  label,
  sequence,
  onClick,
  primaryColor,
}: NavLinkHoverEffectProps) {
  const updatePointerPosition = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    const bounds = link.getBoundingClientRect();
    link.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
  };

  return (
    <a
      href="#"
      onClick={onClick}
      onPointerMove={updatePointerPosition}
      className="nav-command-link"
      style={{ '--nav-accent': primaryColor } as React.CSSProperties}
    >
      <span className="nav-command-index" aria-hidden="true">{sequence}</span>
      <span className="nav-command-label">{label}</span>
      <span className="nav-command-signal" aria-hidden="true">↗</span>
    </a>
  );
}
