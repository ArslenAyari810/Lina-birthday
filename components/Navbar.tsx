import { useEffect, useState } from "react";
import { scrollToId } from "../lib/scroll";
import { cn } from "../utils/cn";

export const NAV = [
  { id: "accueil", label: "Accueil" },
  { id: "exposition", label: "Exposition" },
  { id: "lettre", label: "Lettre" },
  { id: "surprises", label: "Surprises" },
  { id: "finale", label: "Finale" },
];

/** Barre de chapitres, fixe en haut, discrète ; le chapitre actif est surligné pendant le défilement. */
export function Navbar({ visible }: { visible: boolean }) {
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const marker = window.innerHeight * 0.4;
      let current = NAV[0].id;
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-4 z-40 flex justify-center px-3 transition-all duration-700 ease-out",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0",
      )}
      aria-label="Chapitres"
    >
      <ul className="nav-pill flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-gold/40 bg-cream/85 px-2 py-1.5 shadow-paper backdrop-blur-md">
        {NAV.map((item) => (
          <li key={item.id} className="shrink-0">
            <button
              type="button"
              className={cn("nav-link", active === item.id && "is-active")}
              onClick={() => scrollToId(item.id)}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
