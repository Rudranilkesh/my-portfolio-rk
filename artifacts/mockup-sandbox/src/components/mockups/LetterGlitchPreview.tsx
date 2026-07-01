import React from "react";
import LetterGlitch from "../../../../portfolio/src/components/LetterGlitch";

export default function LetterGlitchPreview() {
  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center p-8">
      <div className="w-full max-w-2xl h-[400px] border border-emerald-500/30 rounded-lg overflow-hidden shadow-2xl shadow-emerald-500/10">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={false}
          smooth={true}
        />
      </div>
    </div>
  );
}
