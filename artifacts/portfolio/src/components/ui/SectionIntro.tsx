import type { ReactNode } from "react";
export default function SectionIntro({
  number,
  label,
  title,
  accent,
  children,
}: {
  number: string;
  label: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <header className="flow-section-intro">
      <div>
        <p className="flow-eyebrow">
          <span>({number})</span> {label}
        </p>
        <h2>
          {title}
          {accent && <> <br /><span>{accent}</span></>}
        </h2>
      </div>
      {children && <div className="flow-section-description">{children}</div>}
    </header>
  );
}
