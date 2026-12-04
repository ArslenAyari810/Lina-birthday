import { useEffect, useState } from "react";
import { heroLine } from "../content/texts";
import { prefersReducedMotion } from "../lib/motion";
import { cn } from "../utils/cn";
import { FlowerIcon, HeartIcon, SparkleIcon, SparklesIcon } from "./Decor";
import { Petals } from "./Petals";

interface CoverProps {
  onOpening: () => void;
  onOpened: () => void;
}

/**
 * Page d'accueil : « Hey Lina... ✨ », la phrase qui s'écrit toute seule,
 * puis le bouton qui tourne la page du journal vers la surprise.
 */
export function Cover({ onOpening, onOpened }: CoverProps) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const chars = Array.from(heroLine);
    if (prefersReducedMotion()) {
      setTyped(heroLine);
      setDone(true);
      return;
    }
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setTyped(chars.slice(0, i).join(""));
      if (i < chars.length) {
        timer = window.setTimeout(tick, 42);
      } else {
        timer = window.setTimeout(() => setDone(true), 650);
      }
    };
    timer = window.setTimeout(tick, 1300);
    return () => window.clearTimeout(timer);
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpening();
    window.setTimeout(onOpened, prefersReducedMotion() ? 450 : 1500);
  };

  return (
    <div className="fixed inset-0 z-50" style={{ perspective: "1800px" }}>
      <div className={cn("cover-page grain absolute inset-0 bg-cream", opening && "cover-page--turn")}>
        <div className="glow -right-24 -top-24 h-[420px] w-[420px] bg-gold-2/55" aria-hidden="true" />
        <div className="glow -bottom-32 -left-24 h-[460px] w-[460px] bg-rose/55" style={{ animationDelay: "-7s" }} aria-hidden="true" />
        <div className="cover-border" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <FlowerIcon className="anim-sway absolute left-7 top-7 h-11 w-11 text-rose-2 md:left-16 md:top-16 md:h-16 md:w-16" />
          <FlowerIcon
            className="anim-sway absolute bottom-7 right-7 h-9 w-9 text-rose-2 md:bottom-16 md:right-16 md:h-14 md:w-14"
            style={{ animationDelay: "-3s" }}
          />
          <SparkleIcon className="twinkle absolute right-[15%] top-[19%] h-6 w-6 text-gold" style={{ animationDuration: "3.2s" }} />
          <SparkleIcon
            className="twinkle absolute bottom-[21%] left-[12%] h-5 w-5 text-gold"
            style={{ animationDuration: "2.6s", animationDelay: "1s" }}
          />
          <SparkleIcon
            className="twinkle absolute left-[21%] top-[25%] h-4 w-4 text-rose-2"
            style={{ animationDuration: "3.8s", animationDelay: "2s" }}
          />
          <SparkleIcon
            className="twinkle absolute bottom-[27%] right-[19%] h-4 w-4 text-gold-2"
            style={{ animationDuration: "2.9s", animationDelay: "0.5s" }}
          />
        </div>

        <Petals />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p className="kicker anim-fade" style={{ animationDelay: "0.2s" }}>
            Un petit journal, rien que pour toi
          </p>
          <h1
            className="anim-pop mt-4 font-script leading-none text-cocoa-2"
            style={{ fontSize: "clamp(60px, 12vw, 128px)", animationDelay: "0.45s" }}
          >
            Hey Lina...{" "}
            <SparklesIcon className="inline-block h-[0.5em] w-[0.5em] -translate-y-[0.1em] text-gold" />
          </h1>
          <p
            className="mt-4 min-h-[2.6em] max-w-2xl font-hand text-rose-3"
            style={{ fontSize: "clamp(24px, 3.4vw, 36px)", lineHeight: 1.3 }}
          >
            {typed}
            {!done && <span className="caret" />}
          </p>

          <div
            className={cn(
              "mt-10 transition-all duration-700 ease-out",
              done ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
            )}
          >
            <button type="button" className="btn btn-primary px-9 py-4 text-base" onClick={open} tabIndex={done ? 0 : -1}>
              Découvrir ta surprise
              <HeartIcon className="h-4 w-4 text-rose" />
            </button>
          </div>

          <p className="anim-fade mt-10 font-serif text-lg italic text-cocoa/75" style={{ animationDelay: "1.6s" }}>
            Prends ton temps, cette page n'est que pour toi.
          </p>
        </div>
      </div>
    </div>
  );
}
