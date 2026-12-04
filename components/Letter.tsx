import { useEffect, useMemo, useState } from "react";
import { letterParagraphs, letterSignature } from "../content/texts";
import { useReveal } from "../hooks/useReveal";
import { prefersReducedMotion } from "../lib/motion";
import { ChapterHeader } from "./ChapterHeader";
import { Reveal } from "./Reveal";

/** Chapitre II : la lettre d'anniversaire, qui s'écrit ligne après ligne. */
export function Letter() {
  const chars = useMemo(() => Array.from(letterParagraphs.join("\n")), []);
  const [count, setCount] = useState(0);
  const [skip, setSkip] = useState(false);
  const { ref, inView } = useReveal<HTMLDivElement>(0.2);

  useEffect(() => {
    if (!inView) return;
    if (skip || prefersReducedMotion()) {
      setCount(chars.length);
      return;
    }
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i >= chars.length) return;
      const ch = chars[i - 1] ?? "";
      const pause = ch === "\n" ? 420 : /[.!?…]/.test(ch) ? 240 : ch === "," ? 110 : 24;
      timer = window.setTimeout(tick, pause);
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [inView, skip, chars]);

  const typing = count < chars.length;
  const paragraphs = chars.slice(0, count).join("").split("\n");

  return (
    <section id="lettre" ref={ref} className="bg-lettre scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <ChapterHeader chapter="Chapitre II" title="La lettre" text="Quelques mots écrits pour toi. Laisse-les venir à leur rythme." />

        <Reveal delay={150} className="mt-14">
          <div className="paper-letter -rotate-1 px-5 pb-10 pt-10 sm:pl-24 sm:pr-12">
            <span className="tape -top-3 left-[10%] -rotate-3" aria-hidden="true" />
            <span className="tape -top-3 right-[10%] rotate-2" aria-hidden="true" />

            <div className="mb-9 flex h-9 items-center justify-between">
              <span className="font-hand text-2xl text-cocoa">Pour Lina,</span>
              <span className="kicker">À lire au calme</span>
            </div>

            <div className="paper-lines">
              {paragraphs.map((text, i) => {
                const cursor = typing && i === paragraphs.length - 1 ? <span className="caret" /> : null;
                if (i === 0) {
                  return (
                    <h3
                      key={i}
                      className="font-script text-cocoa-2"
                      style={{
                        fontSize: "clamp(28px, 7.8vw, 44px)",
                        lineHeight: "36px",
                        paddingTop: "12px",
                        marginBottom: "24px",
                        minHeight: "72px",
                      }}
                    >
                      {text}
                      {cursor}
                    </h3>
                  );
                }
                return (
                  <p key={i} className="font-hand text-[23px] text-ink sm:text-[26px]" style={{ textIndent: "1.5em" }}>
                    {text}
                    {cursor}
                  </p>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
              {typing ? (
                <button type="button" className="btn btn-ghost" onClick={() => setSkip(true)}>
                  Afficher toute la lettre
                </button>
              ) : (
                <p className="font-hand text-xl text-cocoa sm:text-2xl">— {letterSignature}</p>
              )}
              <span className="wax-seal" aria-hidden="true">
                L
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
