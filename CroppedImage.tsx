import { useState } from "react";
import type { Artwork } from "../content/photos";
import { cn } from "../utils/cn";

/** Ratio (largeur / hauteur) des images déjà chargées, par `src`. */
const aspectCache = new Map<string, number>();

function visibleFractions(art: Artwork) {
  const fx = Math.max(0.05, 1 - art.crop.left - art.crop.right);
  const fy = Math.max(0.05, 1 - art.crop.top - art.crop.bottom);
  return { fx, fy };
}

/** Ratio de la zone visible de l'œuvre (après recadrage éventuel). */
export function croppedRatio(art: Artwork): number {
  const { fx, fy } = visibleFractions(art);
  return ((aspectCache.get(art.src) ?? art.ratio) * fx) / fy;
}

interface CroppedImageProps {
  art: Artwork;
  className?: string;
  eager?: boolean;
  /** Appelée dès que le ratio naturel de l'image est connu. */
  onNatural?: () => void;
}

/** Image qui respecte son ratio naturel et n'affiche que la zone non recadrée. */
export function CroppedImage({ art, className, eager = false, onNatural }: CroppedImageProps) {
  const [, setTick] = useState(0);
  const { fx, fy } = visibleFractions(art);
  const ratio = croppedRatio(art);

  return (
    <div className={cn("relative w-full overflow-hidden bg-[#efe6d6]", className)} style={{ aspectRatio: String(ratio) }}>
      <img
        src={art.src}
        alt={art.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={(event) => {
          const img = event.currentTarget;
          if (!img.naturalWidth || !img.naturalHeight) return;
          const next = img.naturalWidth / img.naturalHeight;
          if (aspectCache.get(art.src) !== next) {
            aspectCache.set(art.src, next);
            setTick((n) => n + 1);
          }
          onNatural?.();
        }}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: `${100 / fx}%`,
          height: `${100 / fy}%`,
          left: `-${(art.crop.left / fx) * 100}%`,
          top: `-${(art.crop.top / fy) * 100}%`,
          objectFit: "cover",
        }}
      />
    </div>
  );
}
