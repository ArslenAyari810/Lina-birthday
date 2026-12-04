import { useEffect } from "react";

/** Bloque le défilement de la page tant que `locked` est vrai (couverture, visionneuse, modale). */
export function useLockBody(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
