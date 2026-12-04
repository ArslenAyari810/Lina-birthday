import { useEffect, useState } from "react";
import { finalPhrase, finaleWords } from "../content/texts";
import { useReveal } from "../hooks/useReveal";
import { burstConfetti, confettiRain } from "../lib/confetti";
import { scrollToId } from "../lib/scroll";
import { cn } from "../utils/cn";
import { ConfettiIcon, HeartIcon, SparkleIcon } from "./Decor";

const SPARKLES = [
  { left: "8%", top: "30%", size: 26, duration: 3.2, delay: 0 },
  { left: "16%", top: "62%", size: 16, duration: 2.6, delay: 1.1 },
  { left: "86%", top: "26%", size: 22, duration: 3.6, delay: 0.6 },
  { left: "91%", top: "58%", size: 15, duration: 2.8, delay: 1.8 },
  { left: "72%", top: "78%", size: 18, duration: 3, delay: 0.3 },
  { left: "27%", top: "84%", size: 14, duration: 3.4, delay: 2.2 },
];

/** Chapitre IV : « Happy Birthday Lina! » en lettres dorées, puis la phrase de la fin. */
export function Finale() {
  const { ref, inView } = useReveal<HTMLDivElement>(0.2);
  const [run, setRun] = useState(0);
  const [phrase, setPhrase] = useState(false);

  useEffect(() => {
    if (!inView) return;
    setPhrase(false);
    const timer = window.setTimeout(() => {
      setPhrase(true);
      burstConfetti({ x: 0.5, y: 0.42 }, true);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [inView, run]);

  return (
    <section id="finale" ref={ref} className="relative scroll-mt-20 overflow-hidden bg-cocoa-2 text-cream">
      <svg
        className="absolute inset-x-0 top-0 h-8 w-full md:h-14"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0h1440v30c-200 46-420 50-720 16S220-6 0 34z" fill="#f1e3d3" />
      </svg>

      <div className="glow top-0 h-[420px] w-[520px] bg-gold/25" style={{ left: "calc(50% - 260px)", filter: "blur(90px)" }} aria-hidden="true" />
      <div className="glow -left-24 top-1/3 h-72 w-72 bg-rose/20" style={{ animationDelay: "-6s" }} aria-hidden="true" />
      <div className="glow -right-24 bottom-10 h-72 w-72 bg-rose/20" style={{ animationDelay: "-3s" }} aria-hidden="true" />

      {SPARKLES.map((sparkle, i) => (
        <SparkleIcon
          key={i}
          className="twinkle absolute text-gold-2"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
            animationDuration: `${sparkle.duration}s`,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-4xl px-6 pb-24 pt-28 text-center md:pb-32 md:pt-40">
        <p className="kicker kicker-light">Chapitre IV · La finale</p>

        <h2
          key={run}
          className={cn("finale-title mt-6 font-script", inView && "is-visible")}
          style={{ fontSize: "clamp(60px, 11vw, 136px)", lineHeight: 1.15 }}
        >
          {finaleWords.map((word, i) => (
            <span key={word} className="finale-word" style={{ animationDelay: `${0.25 + i * 0.4}s` }}>
              {word}
            </span>
          ))}
        </h2>

        <div className={cn("transition-all duration-1000 ease-out", phrase ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}>
          <div className="mx-auto mt-10 flex w-64 items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gold-2/60" />
            <HeartIcon className="anim-pulse-soft h-5 w-5 text-rose" />
            <span className="h-px flex-1 bg-gold-2/60" />
          </div>

          <p className="mx-auto mt-8 max-w-3xl font-hand text-cream" style={{ fontSize: "clamp(28px, 4.4vw, 48px)", lineHeight: 1.35 }}>
            {finalPhrase} <span className="text-rose">♡</span>
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button type="button" className="btn btn-gold" onClick={() => setRun((n) => n + 1)}>
              Rejouer l'animation
            </button>
            <button type="button" className="btn btn-light" onClick={() => confettiRain()}>
              <ConfettiIcon className="h-4 w-4" />
              Pluie de confettis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-cocoa-3 px-6 pb-28 pt-10 text-center md:pb-12">
      <p className="font-hand text-2xl text-cream/90">Fait avec soin, rien que pour toi.</p>
      <button type="button" className="btn btn-light mt-6" onClick={() => scrollToId("accueil")}>
        Revenir à la première page
      </button>
    </footer>
  );
}
