import { useEffect, useRef, useState } from "react";
import { surprises } from "../content/texts";
import { burstConfetti } from "../lib/confetti";
import { musicBox } from "../lib/music";
import { HeartIcon, SparkleIcon, TimerIcon } from "./Decor";

const TOTAL = 10;
const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Status = "idle" | "running" | "done";

/** Compte à rebours : dix secondes, puis une surprise (un doux message) et des confettis. */
export function Countdown() {
  const [status, setStatus] = useState<Status>("idle");
  const [remaining, setRemaining] = useState(TOTAL);
  const [index, setIndex] = useState(0);
  const interval = useRef<number | null>(null);

  const clear = () => {
    if (interval.current !== null) {
      window.clearInterval(interval.current);
      interval.current = null;
    }
  };

  useEffect(() => clear, []);

  const start = () => {
    clear();
    musicBox.unlock();
    setStatus("running");
    setRemaining(TOTAL);
    const startedAt = Date.now();
    interval.current = window.setInterval(() => {
      const left = Math.max(0, TOTAL - Math.floor((Date.now() - startedAt) / 1000));
      setRemaining(left);
      if (left <= 0) {
        clear();
        setStatus("done");
        burstConfetti({ x: 0.5, y: 0.55 });
        musicBox.chime();
      }
    }, 200);
  };

  const again = () => {
    setIndex((i) => i + 1);
    start();
  };

  const surprise = surprises[index % surprises.length] ?? "";
  const progress = status === "done" ? 1 : (TOTAL - remaining) / TOTAL;

  return (
    <div className="card flex h-full flex-col items-center p-7 text-center">
      <div className="icon-badge">
        <TimerIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-serif text-2xl font-medium text-ink">Le compte à rebours</h3>
      <p className="mt-2 font-serif text-lg leading-relaxed text-cocoa">
        Dix petites secondes… et la prochaine surprise apparaît.
      </p>

      <div className="mt-6 flex min-h-[236px] w-full flex-1 flex-col items-center justify-center">
        {status === "idle" && (
          <button type="button" className="btn btn-primary" onClick={start}>
            Lancer le compte à rebours
            <SparkleIcon className="h-4 w-4 text-gold-2" />
          </button>
        )}

        {status === "running" && (
          <div className="relative h-40 w-40" role="timer" aria-label={`${remaining} secondes`}>
            <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
              <defs>
                <linearGradient id="countdownRing" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e6cf8c" />
                  <stop offset="100%" stopColor="#c6a052" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r={RADIUS} fill="none" stroke="#e6d8c0" strokeWidth="6" />
              <circle
                cx="80"
                cy="80"
                r={RADIUS}
                fill="none"
                stroke="url(#countdownRing)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                style={{ transition: "stroke-dashoffset 0.25s linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-6xl font-medium tabular-nums leading-none text-cocoa-2">
                {String(remaining).padStart(2, "0")}
              </span>
              <span className="kicker mt-2">secondes</span>
            </div>
          </div>
        )}

        {status === "done" && (
          <div className="anim-pop-in w-full">
            <p className="label-no">Surprise n° {index + 1}</p>
            <p className="mt-3 font-hand text-2xl leading-snug text-cocoa-2">« {surprise} »</p>
            <button type="button" className="btn btn-ghost mt-6" onClick={again}>
              Encore une surprise
              <HeartIcon className="h-4 w-4 text-rose-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
