import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Icônes pleines : la couleur suit `currentColor` (classes `text-*` ou style `color`). */
const fill = (props: IconProps): IconProps => ({
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
  fill: "currentColor",
  ...props,
});

/** Icônes au trait : épaisseur et bouts arrondis unifiés. */
const stroke = (props: IconProps): IconProps => ({
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  ...props,
});

export function HeartIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

/** Étoile à quatre branches. */
export function SparkleIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <path d="M12 0c.6 6.6 4.2 10.3 12 12-7.8 1.7-11.4 5.4-12 12-.6-6.6-4.2-10.3-12-12C7.8 10.3 11.4 6.6 12 0z" />
    </svg>
  );
}

/** Groupe d'étoiles scintillantes (équivalent dessiné de « ✨ »). */
export function SparklesIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <path d="M14.5 2c.5 5.2 3.3 8.1 8.5 8.7-5.2.7-8 3.6-8.5 9.3-.5-5.7-3.3-8.6-8.5-9.3C11.7 10.1 14 7.2 14.5 2z" />
      <path d="M5 14c.3 2.6 1.6 4 4.3 4.4-2.7.4-4 1.8-4.3 4.6-.3-2.8-1.6-4.2-4.3-4.6C3.4 18 4.7 16.6 5 14z" />
    </svg>
  );
}

/** Petite fleur à cinq pétales. */
export function FlowerIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <circle cx="12" cy="5.4" r="3.5" />
      <circle cx="18.4" cy="10" r="3.5" />
      <circle cx="16" cy="17.4" r="3.5" />
      <circle cx="8" cy="17.4" r="3.5" />
      <circle cx="5.6" cy="10" r="3.5" />
      <circle cx="12" cy="12.4" r="2.5" fill="#e6cf8c" />
    </svg>
  );
}

/** Pétale unique. */
export function PetalIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <path d="M12 2c4.2 3.6 7 8.4 7 13.2A7 7 0 0 1 5 15.2C5 10.4 7.8 5.6 12 2z" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg {...fill(props)}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
    </svg>
  );
}

export function ConfettiIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M3.5 20.5l5-14L18 16l-14.5 4.5z" fill="currentColor" fillOpacity="0.25" />
      <circle cx="15" cy="4" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="20.5" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
      <path d="M11 3.5l.6 1.6M13.3 8.6l1.6-.6" />
    </svg>
  );
}

export function TimerIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.6 1.6M9.5 2.5h5" />
    </svg>
  );
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <svg {...stroke(props)}>
      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
    </svg>
  );
}
