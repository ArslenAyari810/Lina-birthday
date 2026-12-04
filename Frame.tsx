import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Artwork } from "../content/photos";
import { cn } from "../utils/cn";
import { CroppedImage, croppedRatio } from "./CroppedImage";

interface FrameProps {
  art: Artwork;
  onClick?: () => void;
  eager?: boolean;
  /** Largeur maximale du cadre, en px. */
  maxWidth?: number;
  /** Hauteur maximale de l'image, en « vh » : le cadre se rétrécit pour rester dans l'écran. */
  maxHeightVh?: number;
}

/**
 * Cadre de galerie : penche doucement vers le curseur, reflet lumineux au survol, clic pour agrandir.
 * Centré automatiquement lorsqu'une largeur maximale est donnée.
 */
export function Frame({ art, onClick, eager = false, maxWidth, maxHeightVh }: FrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [, setTick] = useState(0);
  const ratio = croppedRatio(art);

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-5px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <div
      ref={ref}
      className={cn("frame", `frame--${art.frame}`, onClick && "cursor-zoom-in")}
      style={{
        width: maxHeightVh ? `min(100%, calc(${maxHeightVh}vh * ${ratio}))` : undefined,
        maxWidth,
        marginInline: maxWidth !== undefined || maxHeightVh ? "auto" : undefined,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `Agrandir : ${art.title}` : undefined}
    >
      <div className="frame-mat">
        <CroppedImage art={art} className="frame-photo" eager={eager} onNatural={() => setTick((n) => n + 1)} />
      </div>
    </div>
  );
}
