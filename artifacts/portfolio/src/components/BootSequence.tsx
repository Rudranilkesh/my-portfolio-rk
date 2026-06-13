import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "> INITIALIZING RUDRANIL_OS v2.0...",
  "> LOADING MODULES: [████████████] 100%",
  "> VERIFYING OPERATOR...",
  "> IDENTITY: RUDRANIL KESH // CONFIRMED",
  "> ACCESS GRANTED. WELCOME, OPERATOR."
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [linesShown, setLinesShown] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    if (linesShown < bootLines.length) {
      timeoutId = setTimeout(() => {
        setLinesShown(prev => prev + 1);
      }, linesShown === 0 ? 500 : 200); // initial delay, then 200ms stagger
    } else {
      timeoutId = setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 800); // time for the exit animation
      }, 800);
    }
    
    return () => clearTimeout(timeoutId);
  }, [linesShown, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div 
          className="fixed inset-0 z-50 bg-[#0A0A0A] flex flex-col items-start justify-start p-8 font-mono text-primary sm:p-12 md:p-24"
          exit={{ y: "-100%", opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex flex-col gap-2 text-sm sm:text-base md:text-xl">
            {bootLines.slice(0, linesShown).map((line, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.1 }}
              >
                {line}
              </motion.div>
            ))}
            {linesShown < bootLines.length && (
              <motion.div 
                animate={{ opacity: [1, 0, 1] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-3 h-5 bg-primary mt-1"
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
