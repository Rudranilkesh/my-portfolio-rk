import { useState, useEffect, useRef } from "react";

const bootLines = [
  "> INITIALIZING RUDRANIL_OS v2.0...",
  "> LOADING MODULES: [████████████] 100%",
  "> VERIFYING OPERATOR...",
  "> IDENTITY: RUDRANIL KESH // CONFIRMED",
  "> ACCESS GRANTED. WELCOME, OPERATOR.",
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [linesShown, setLinesShown] = useState(0);
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (linesShown < bootLines.length) {
      const delay = linesShown === 0 ? 300 : 280;
      const id = setTimeout(() => setLinesShown((n) => n + 1), delay);
      return () => clearTimeout(id);
    }
    // all lines shown — wait then dismiss
    const id = setTimeout(() => {
      setHiding(true);
      setTimeout(() => {
        setGone(true);
        onCompleteRef.current();
      }, 700);
    }, 600);
    return () => clearTimeout(id);
  }, [linesShown]);

  if (gone) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0A0A0A",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        padding: "clamp(32px, 8vw, 96px)",
        transition: "opacity 0.6s ease, transform 0.7s cubic-bezier(0.76,0,0.24,1)",
        opacity: hiding ? 0 : 1,
        transform: hiding ? "translateY(-40px)" : "translateY(0)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {bootLines.slice(0, linesShown).map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(14px, 2vw, 20px)",
              color: "#F4D03F",
              opacity: 1,
              animation: "bootFadeIn 0.15s ease forwards",
            }}
          >
            {line}
          </div>
        ))}
        {linesShown < bootLines.length && (
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 20,
              background: "#F4D03F",
              animation: "blink 0.8s step-end infinite",
            }}
          />
        )}
      </div>
      <style>{`
        @keyframes bootFadeIn { from { opacity:0; transform:translateX(-6px); } to { opacity:1; transform:none; } }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}
