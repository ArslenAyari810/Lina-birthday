import type { Artwork } from "../content/photos";
import { cn } from "../utils/cn";

/** Cartel de musée : numéro, titre, technique et un mot doux. */
export function MuseumLabel({ art, className }: { art: Artwork; className?: string }) {
  return (
    <figure className={cn("museum-label", className)}>
      <span className="label-no">N° {art.no}</span>
      <h3 className="mt-1 font-serif text-2xl font-medium leading-tight text-ink">{art.title}</h3>
      <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-cocoa/75">{art.technique}</p>
      <p className="mt-3 font-hand text-xl leading-snug text-cocoa">{art.caption}</p>
    </figure>
  );
}
