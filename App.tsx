import { useEffect, useState } from "react";
import { Accueil } from "./components/Accueil";
import { ConfettiButton, MusicPlayer } from "./components/Controls";
import { Cover } from "./components/Cover";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Finale, Footer } from "./components/Finale";
import { Gallery } from "./components/Gallery";
import { Letter } from "./components/Letter";
import { Navbar } from "./components/Navbar";
import { Petals } from "./components/Petals";
import { Surprises } from "./components/Surprises";
import { useLockBody } from "./hooks/useLockBody";
import { burstConfetti } from "./lib/confetti";

type Phase = "cover" | "opening" | "open";

/**
 * Le journal de Lina.
 * 1. Couverture (« Hey Lina... ✨ »)  2. On tourne la page  3. Les chapitres du journal.
 */
export default function App() {
  const [phase, setPhase] = useState<Phase>("cover");
  const isOpen = phase === "open";

  useLockBody(!isOpen);

  useEffect(() => {
    if (!isOpen) return;
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => burstConfetti(), 300);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <ErrorBoundary>
      {phase !== "cover" && (
        <>
          <Petals />
          <main>
            <Accueil />
            <Gallery />
            <Letter />
            <Surprises />
            <Finale />
          </main>
          <Footer />
        </>
      )}

      <Navbar visible={isOpen} />
      <MusicPlayer visible={isOpen} />
      <ConfettiButton visible={isOpen} />

      {phase !== "open" && <Cover onOpening={() => setPhase("opening")} onOpened={() => setPhase("open")} />}
    </ErrorBoundary>
  );
}
