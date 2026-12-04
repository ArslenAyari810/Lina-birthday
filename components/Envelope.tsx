import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { secretParagraphs } from "../content/texts";
import { useLockBody } from "../hooks/useLockBody";
import { musicBox } from "../lib/music";
import { cn } from "../utils/cn";
import { CloseIcon, EnvelopeIcon } from "./Decor";

function SecretLetter({ onClose }: { onClose: () => void }) {
  useLockBody(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(47, 32, 25, 0.82)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Message secret"
    >
      <div
        className="modal-card paper-letter relative max-h-[88vh] w-full max-w-lg overflow-y-auto px-7 pb-10 pt-10 sm:pl-20 sm:pr-12"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="ctrl-btn ctrl-cocoa absolute right-3 top-3"
          onClick={onClose}
          aria-label="Fermer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        <p className="kicker">Message secret</p>
        <div className="paper-lines mt-9">
          {secretParagraphs.map((text, i) => (
            <p key={i} className="font-hand text-[23px] text-ink sm:text-[26px]" style={{ textIndent: i === 0 ? 0 : "1.5em" }}>
              {text}
            </p>
          ))}
        </div>
        <div className="mt-9 flex items-center justify-between gap-4">
          <span className="font-hand text-xl text-cocoa sm:text-2xl">À garder précieusement</span>
          <span className="wax-seal" aria-hidden="true">
            L
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Enveloppe virtuelle : le rabat s'ouvre, la lettre sort, et le message secret se lit en plein écran. */
export function Envelope() {
  const [open, setOpen] = useState(false);
  const [reading, setReading] = useState(false);

  const interact = () => {
    if (!open) {
      setOpen(true);
      musicBox.unlock();
      window.setTimeout(() => musicBox.chime(), 380);
      return;
    }
    setReading(true);
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      interact();
    }
  };

  return (
    <div className="card flex h-full flex-col items-center p-7 text-center">
      <div className="icon-badge">
        <EnvelopeIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-serif text-2xl font-medium text-ink">L'enveloppe secrète</h3>
      <p className="mt-2 font-serif text-lg leading-relaxed text-cocoa">Un message que personne d'autre que toi ne doit lire.</p>

      <div className="mt-4 flex min-h-[264px] w-full flex-1 items-end justify-center">
        <div className="pb-12 pt-16">
          <div
            className={cn("envelope", open && "open")}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={open ? "Lire le message secret" : "Ouvrir l'enveloppe"}
            onClick={interact}
            onKeyDown={onKeyDown}
          >
            <div className="envelope-back" />
            <div className="envelope-letter">
              <span className="font-script text-3xl leading-none text-cocoa-2">Pour Lina</span>
              <span className="font-hand text-base text-rose-3">{open ? "Clique pour lire" : "un petit secret"}</span>
            </div>
            <div className="envelope-front" />
            <div className="envelope-flap" />
            <div className="envelope-seal">L</div>
          </div>
        </div>
      </div>

      {open ? (
        <button
          type="button"
          className="mt-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-cocoa/80 underline-offset-4 transition-colors duration-200 hover:text-cocoa-2 hover:underline"
          onClick={() => setOpen(false)}
        >
          Refermer l'enveloppe
        </button>
      ) : (
        <p className="mt-3 font-hand text-lg text-cocoa/85">Clique sur l'enveloppe pour l'ouvrir.</p>
      )}

      {reading && <SecretLetter onClose={() => setReading(false)} />}
    </div>
  );
}
