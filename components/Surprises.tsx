import { useState } from "react";
import { confettiRain, heartsRain } from "../lib/confetti";
import { ChapterHeader } from "./ChapterHeader";
import { ConfettiIcon, HeartIcon, SparkleIcon } from "./Decor";
import { Countdown } from "./Countdown";
import { Envelope } from "./Envelope";
import { Reveal } from "./Reveal";

function ConfettiCard() {
  const [count, setCount] = useState(0);

  return (
    <div className="card flex h-full flex-col items-center p-7 text-center">
      <div className="icon-badge">
        <ConfettiIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-serif text-2xl font-medium text-ink">Pluie de confettis</h3>
      <p className="mt-2 font-serif text-lg leading-relaxed text-cocoa">
        Parce qu'un anniversaire sans confettis n'est pas un vrai anniversaire.
      </p>

      <div className="mt-6 flex min-h-[236px] w-full flex-1 flex-col items-center justify-center gap-3">
        <button
          type="button"
          className="btn btn-gold w-full max-w-[260px]"
          onClick={() => {
            confettiRain();
            setCount((n) => n + 1);
          }}
        >
          <ConfettiIcon className="h-5 w-5" />
          Lancer les confettis
        </button>
        <button
          type="button"
          className="btn btn-ghost w-full max-w-[260px]"
          onClick={() => {
            heartsRain();
            setCount((n) => n + 1);
          }}
        >
          <HeartIcon className="h-4 w-4 text-rose-3" />
          Une pluie de cœurs
        </button>
        <p
          className="mt-3 flex min-h-[1.5em] items-center gap-2 font-hand text-lg text-cocoa"
          aria-live="polite"
        >
          {count === 0 ? (
            "À toi de jouer."
          ) : (
            <>
              {count > 1 ? `${count} pluies lancées` : "1 pluie lancée"}
              <SparkleIcon className="h-4 w-4 text-gold" />
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/** Chapitre III : les interactions — compte à rebours, enveloppe secrète, confettis. */
export function Surprises() {
  return (
    <section id="surprises" className="bg-surprises scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ChapterHeader chapter="Chapitre III" title="Les surprises" text="Trois petites choses à lancer, à ouvrir et à faire éclater." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal className="h-full">
            <Countdown />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <Envelope />
          </Reveal>
          <Reveal delay={240} className="h-full">
            <ConfettiCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
