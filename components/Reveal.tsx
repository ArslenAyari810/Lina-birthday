import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import { cn } from "../utils/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Fait apparaître son contenu en douceur lorsqu'il entre dans la fenêtre. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", inView && "is-visible", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
