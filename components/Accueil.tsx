import { scrollToId } from "../lib/scroll";
import { ArrowDownIcon, FlowerIcon, SparkleIcon } from "./Decor";
import { Reveal } from "./Reveal";
import { Divider } from "./ChapterHeader";

const CHAPTERS = [
  { id: "exposition", num: "I", title: "L'exposition", text: "Tes souvenirs, accrochés comme des œuvres." },
  { id: "lettre", num: "II", title: "La lettre", text: "Quelques mots écrits rien que pour toi." },
  { id: "surprises", num: "III", title: "Les surprises", text: "Un compte à rebours, une enveloppe, des confettis." },
  { id: "finale", num: "IV", title: "La finale", text: "Le mot de la fin, en lettres dorées." },
];

/** Première page du journal : titre et sommaire des chapitres. */
export function Accueil() {
  return (
    <section id="accueil" className="bg-accueil grain flex min-h-[100svh] scroll-mt-20 items-center">
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-24 pt-32 text-center md:px-8">
        <Reveal>
          <p className="kicker">Le journal de</p>
          <div className="relative mx-auto inline-block">
            <h1 className="anim-pop font-script leading-none text-cocoa-2" style={{ fontSize: "clamp(80px, 15vw, 168px)" }}>
              Lina
            </h1>
            <FlowerIcon className="anim-sway absolute -left-9 top-1 h-10 w-10 text-rose-2 md:-left-16 md:h-14 md:w-14" aria-hidden="true" />
            <FlowerIcon
              className="anim-sway absolute -right-7 bottom-5 h-7 w-7 text-rose md:-right-14 md:bottom-8 md:h-10 md:w-10"
              style={{ animationDelay: "-3s" }}
              aria-hidden="true"
            />
            <SparkleIcon
              className="twinkle absolute -right-1 top-0 h-5 w-5 text-gold md:-right-6"
              style={{ animationDuration: "2.8s" }}
              aria-hidden="true"
            />
            <SparkleIcon
              className="twinkle absolute -left-5 bottom-1 h-4 w-4 text-gold md:-left-9"
              style={{ animationDuration: "3.4s", animationDelay: "1s" }}
              aria-hidden="true"
            />
          </div>
          <Divider />
          <p className="mx-auto mt-6 max-w-xl font-serif text-xl leading-relaxed text-cocoa md:text-2xl">
            Quelques pages écrites rien que pour toi. Tourne-les à ton rythme : ici, il n'y a rien à presser.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className="chapter-card card flex flex-col items-center px-4 py-6 text-center sm:px-5 sm:py-7"
                onClick={() => scrollToId(chapter.id)}
              >
                <span className="font-script text-5xl leading-none text-gold">{chapter.num}</span>
                <span className="mt-3 font-serif text-lg font-medium text-ink sm:text-xl">{chapter.title}</span>
                <span className="mt-2 font-serif text-sm leading-snug text-cocoa/85 sm:text-base">{chapter.text}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={350}>
          <p className="mt-10 font-hand text-xl leading-snug text-rose-3 sm:text-2xl">
            La musique t'attend en bas à droite, les confettis en bas à gauche.
          </p>
          <button
            type="button"
            className="anim-bob mt-8 inline-flex flex-col items-center font-sans text-xs font-medium uppercase tracking-[0.3em] text-cocoa/75 transition-colors duration-200 hover:text-cocoa-2"
            onClick={() => scrollToId("exposition")}
          >
            Tourner la page
            <ArrowDownIcon className="mt-2 h-5 w-5" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
