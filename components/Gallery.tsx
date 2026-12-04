import { useState } from "react";
import { allWorks, cathedralArt, portraitArt, sailboatArt, tunisiaArt, type Artwork } from "../content/photos";
import { ChapterHeader } from "./ChapterHeader";
import { ExpandIcon, SparkleIcon } from "./Decor";
import { Frame } from "./Frame";
import { Lightbox } from "./Lightbox";
import { MuseumLabel } from "./MuseumLabel";
import { Reveal } from "./Reveal";

interface HangingWorkProps {
  art: Artwork;
  stringHeight: number;
  maxWidth: number;
  maxHeightVh: number;
  onClick: () => void;
}

/** Œuvre suspendue à la cimise du mur, avec son cartel. */
function HangingWork({ art, stringHeight, maxWidth, maxHeightVh, onClick }: HangingWorkProps) {
  return (
    <Reveal className="hanging flex flex-col items-center">
      <span className="string" style={{ height: stringHeight }} aria-hidden="true" />
      <Frame art={art} onClick={onClick} maxWidth={maxWidth} maxHeightVh={maxHeightVh} />
      <MuseumLabel art={art} className="mt-7 w-full max-w-[340px]" />
    </Reveal>
  );
}

/** Chapitre I : le portrait de Lina, puis l'exposition de ses œuvres. */
export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const show = (id: string) => setActive(Math.max(0, allWorks.findIndex((work) => work.id === id)));

  return (
    <section id="exposition" className="grain scroll-mt-20 bg-cream-2 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <ChapterHeader
          chapter="Chapitre I"
          title="L'exposition"
          text="Tes souvenirs, accrochés comme ils le méritent. Approche, survole, agrandis."
        />

        {/* Portrait */}
        <div className="mt-20 grid items-center gap-14 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-6">
            <div className="relative mx-auto max-w-[460px]">
              <div className="pointer-events-none absolute inset-x-0 -bottom-12 -top-12 rounded-full bg-gold-2/45 blur-3xl" aria-hidden="true" />
              <div className="relative -rotate-2 transition-transform duration-500 ease-out hover:rotate-0">
                <span className="tape -top-3 left-8 -rotate-6" aria-hidden="true" />
                <span className="tape -top-3 right-8 rotate-6" aria-hidden="true" />
                <Frame art={portraitArt} onClick={() => setActive(0)} eager maxWidth={420} maxHeightVh={62} />
              </div>
            </div>
            <p className="mt-7 flex items-center justify-center gap-2 text-center font-hand text-2xl text-cocoa">
              Lina, l'artiste derrière les pinceaux
              <SparkleIcon className="h-5 w-5 shrink-0 text-gold" />
            </p>
          </Reveal>

          <Reveal delay={150} className="md:col-span-6">
            <p className="kicker">Pièce maîtresse</p>
            <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
              Avant les œuvres, <em className="text-cocoa">l'artiste</em>.
            </h3>
            <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-cocoa md:text-xl">
              Tout ce qui suit est né de la même personne : celle qui observe le monde, le redessine et le fait
              revivre en couleurs. On commence donc par toi.
            </p>
            <MuseumLabel art={portraitArt} className="mt-8 max-w-[340px]" />
          </Reveal>
        </div>

        {/* Mur de galerie */}
        <div className="wall mt-24">
          <div className="wall-rail" aria-hidden="true" />
          <div className="grid items-start gap-16 md:grid-cols-2 md:gap-12">
            <HangingWork art={cathedralArt} stringHeight={30} maxWidth={340} maxHeightVh={68} onClick={() => show("cathedrale")} />
            <HangingWork art={sailboatArt} stringHeight={84} maxWidth={360} maxHeightVh={44} onClick={() => show("voilier")} />
          </div>

          <div className="mt-24 grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <HangingWork art={tunisiaArt} stringHeight={48} maxWidth={580} maxHeightVh={42} onClick={() => show("tunisie")} />
            </div>
            <Reveal delay={150} className="md:col-span-5">
              <p className="kicker">Présentation</p>
              <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-ink">Un morceau de ciel tunisien</h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-cocoa">
                Des murs blancs, des portes bleu cobalt, des fleurs qui débordent des pots en terre… et deux silhouettes à
                table, face à la mer. On entend presque les vagues et les rires.
              </p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-cocoa">
                Cette toile respire la lumière du pays : celle qui rend tout plus doux, plus vivant. Un peu comme toi.
              </p>
              <p className="mt-6 border-l-2 border-gold pl-4 font-hand text-2xl text-cocoa-2">« Le blanc, le bleu, et un peu de soleil. »</p>
            </Reveal>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center font-serif text-lg italic text-cocoa/85">
          <ExpandIcon className="h-4 w-4 shrink-0" />
          Clique sur une œuvre pour l'agrandir
        </p>
      </div>

      <Lightbox works={allWorks} index={active} onClose={() => setActive(null)} onNav={setActive} />
    </section>
  );
}
