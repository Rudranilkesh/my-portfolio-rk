import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LetterGlitch from "@/components/LetterGlitch";
import BootingAnimation from "@/booting_sequence/src/App";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";

import { ThemeProvider } from "@/contexts/ThemeContext";

const queryClient = new QueryClient();

function Router({ introReady }: { introReady: boolean }) {
  return (
    <Switch>
      <Route path="/"><Home introReady={introReady} /></Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleLoadingComplete = useCallback(() => {
    setLoadingComplete(true);
  }, []);

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-background text-foreground relative overflow-x-clip">
            {/* Loading Screen */}
            <AnimatePresence onExitComplete={() => setIntroReady(true)}>
              {!loadingComplete && (
                <motion.div key="boot" className="fixed inset-0 z-[9999]" initial={false}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -24 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <BootingAnimation onComplete={handleLoadingComplete} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Portfolio Content */}
            {loadingComplete && (
              <>
                <div className="letter-glitch-backdrop fixed inset-0 z-0 pointer-events-none">
                  <LetterGlitch
                    glitchSpeed={115}
                    centerVignette={false}
                    outerVignette={false}
                    smooth={false}
                    backgroundColor="transparent"
                    glitchColors={["#00e676", "#4da3ff", "#f4d03f", "#207d69"]}
                  />
                </div>
                <motion.div className="relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                    <Router introReady={introReady} />
                  </WouterRouter>
                </motion.div>
              </>
            )}

            <Toaster />
          </div>
          </MotionConfig>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
