import { memo, useMemo } from "react";
import { FlowerIcon, HeartIcon, PetalIcon, SparkleIcon } from "./Decor";

const PETAL_COLORS = ["#e8b4b8", "#dca4aa", "#f1cfd0", "#ebc4c6", "#f3d9b1"];
const HEART_COLORS = ["#e8b4b8", "#dca4aa", "#ebc4c6"];

const rnd = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)] as T;

/** Moins d'éléments sur petit écran : l'ambiance reste légère. */
const compact = typeof window !== "undefined" && window.innerWidth < 640;

interface Bit {
  left: number;
  size: number;
  dur: number;
  delay: number;
  sway: number;
  kind: number;
  color: string;
}
interface Dot {
  left: number;
  size: number;
  dur: number;
  delay: number;
  color: string;
}
interface Star {
  left: number;
  top: number;
  size: number;
  dur: number;
  delay: number;
}

const makeBits = (n: number): Bit[] =>
  Array.from({ length: n }, () => ({
    left: rnd(2, 96),
    size: rnd(compact ? 11 : 13, compact ? 19 : 24),
    dur: rnd(12, 21),
    delay: rnd(0, 20),
    sway: rnd(2.4, 4.4),
    kind: Math.floor(rnd(0, 3)),
    color: pick(PETAL_COLORS),
  }));

const makeHearts = (n: number): Dot[] =>
  Array.from({ length: n }, () => ({
    left: rnd(4, 94),
    size: rnd(compact ? 10 : 12, compact ? 16 : 22),
    dur: rnd(13, 22),
    delay: rnd(0, 20),
    color: pick(HEART_COLORS),
  }));

const makeStars = (n: number): Star[] =>
  Array.from({ length: n }, () => ({
    left: rnd(2, 96),
    top: rnd(4, 92),
    size: rnd(compact ? 7 : 8, compact ? 13 : 18),
    dur: rnd(1.8, 4.2),
    delay: rnd(0, 4),
  }));

/**
 * Ambiance du journal : pétales et fleurs qui tombent, cœurs qui montent, étoiles qui scintillent.
 * Calque fixe, non interactif, animé uniquement en CSS.
 */
export const Petals = memo(function Petals() {
  const bits = useMemo(() => makeBits(compact ? 9 : 14), []);
  const hearts = useMemo(() => makeHearts(compact ? 4 : 6), []);
  const stars = useMemo(() => makeStars(compact ? 8 : 12), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="twinkle text-gold-2"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <SparkleIcon className="h-full w-full" />
        </span>
      ))}

      {bits.map((b, i) => (
        <span
          key={`b${i}`}
          className="petal"
          style={{ left: `${b.left}%`, animationDuration: `${b.dur}s`, animationDelay: `-${b.delay}s` }}
        >
          <span className="petal-inner" style={{ width: b.size, height: b.size, animationDuration: `${b.sway}s` }}>
            {b.kind === 0 ? (
              <PetalIcon className="h-full w-full" style={{ color: b.color }} />
            ) : b.kind === 1 ? (
              <FlowerIcon className="h-full w-full" style={{ color: b.color }} />
            ) : (
              <SparkleIcon className="h-full w-full" style={{ color: "#c6a052" }} />
            )}
          </span>
        </span>
      ))}

      {hearts.map((h, i) => (
        <span
          key={`h${i}`}
          className="heart-float"
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            color: h.color,
            animationDuration: `${h.dur}s`,
            animationDelay: `-${h.delay}s`,
          }}
        >
          <HeartIcon className="h-full w-full" />
        </span>
      ))}
    </div>
  );
});
