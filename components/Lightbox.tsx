import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Artwork } from "../content/photos";
import { useLockBody } from "../hooks/useLockBody";
import { cn } from "../utils/cn";
import { CroppedImage, croppedRatio } from "./CroppedImage";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Decor";

interface LightboxProps {
  works: Artwork[];
  index: number | null;
  onClose: () => void;
  onNav: (index: number) => void;
}

/** Visionneuse plein écran : œuvre agrandie dans son cadre, légende, flèches et clavier. */
export function Lightbox({ works, index, onClose, onNav }: LightboxProps) {
  const open = index !== null;
  useLockBody(open);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onNav((index + 1) % works.length);
      else if (event.key === "ArrowLeft") onNav((index - 1 + works.length) % works.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, works.length, onClose, onNav]);

  if (index === null) return null;
  const work = works[index];
  if (!work) return null;

  const prev = () => onNav((index - 1 + works.length) % works.length);
  const next = () => onNav((index + 1) % works.length);
  const ratio = croppedRatio(work);

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(47, 32, 25, 0.88)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
    >
      <button
        type="button"
        className="ctrl-btn ctrl-cocoa absolute right-4 top-4"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="Fermer"
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      <button
        type="button"
        className="ctrl-btn ctrl-cocoa absolute left-3 top-1/2 z-10 -translate-y-1/2 sm:left-6"
        onClick={(event) => {
          event.stopPropagation();
          prev();
        }}
        aria-label="Œuvre précédente"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="ctrl-btn ctrl-cocoa absolute right-3 top-1/2 z-10 -translate-y-1/2 sm:right-6"
        onClick={(event) => {
          event.stopPropagation();
          next();
        }}
        aria-label="Œuvre suivante"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>

      <figure
        key={work.id}
        className="modal-card mx-4 flex flex-col items-center sm:mx-12"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={cn("frame", `frame--${work.frame}`)} style={{ width: `min(100%, calc(54vh * ${ratio}))` }}>
          <div className="frame-mat">
            <CroppedImage art={work} className="frame-photo" eager />
          </div>
        </div>
        <figcaption className="mt-5 max-w-xl text-center text-cream">
          <span className="label-no" style={{ color: "#e6cf8c" }}>
            N° {work.no} · {index + 1} / {works.length}
          </span>
          <h3 className="mt-1 font-serif text-2xl font-medium sm:text-3xl">{work.title}</h3>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-cream/70">{work.technique}</p>
          <p className="mt-2 font-hand text-xl leading-snug text-rose">{work.caption}</p>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}
