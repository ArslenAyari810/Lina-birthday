import { FlowerIcon } from "./Decor";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

export function Divider({ light = false }: { light?: boolean }) {
  return (
    <div className="mx-auto mt-5 flex w-60 items-center gap-3" aria-hidden="true">
      <span className={cn("h-px flex-1", light ? "bg-gold-2/60" : "bg-gold/60")} />
      <FlowerIcon className={cn("h-4 w-4", light ? "text-gold-2" : "text-gold")} />
      <span className={cn("h-px flex-1", light ? "bg-gold-2/60" : "bg-gold/60")} />
    </div>
  );
}

interface ChapterHeaderProps {
  chapter: string;
  title: string;
  text?: string;
  light?: boolean;
}

export function ChapterHeader({ chapter, title, text, light = false }: ChapterHeaderProps) {
  return (
    <Reveal className="text-center">
      <p className={cn("kicker", light && "kicker-light")}>{chapter}</p>
      <h2 className={cn("chapter-title mt-3", light ? "text-gold-2" : "text-cocoa-2")}>{title}</h2>
      <Divider light={light} />
      {text && (
        <p
          className={cn(
            "mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed md:text-xl",
            light ? "text-cream/85" : "text-cocoa",
          )}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
