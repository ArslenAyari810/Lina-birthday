/**
 * Les photos de Lina — emplacements à remplacer par ses vraies photos.
 *
 * ── Comment mettre les vraies photos ─────────────────────────────────────────
 * 1. Déposer les photos dans `src/assets/photos/` avec exactement ces noms :
 *      portrait.jpg    →  la photo portrait de Lina (le gros plan envoyé)
 *      cathedrale.jpg  →  l'illustration de la cathédrale
 *      voilier.jpg     →  le tableau du voilier
 *      tunisie.jpg     →  le tableau du paysage tunisien
 *    (remplacer les fichiers existants, puis relancer `npm run build`)
 * 2. Les titres, techniques et phrases d'accompagnement se modifient ci-dessous.
 *
 * ── Recadrer une image ───────────────────────────────────────────────────────
 * `crop` indique la part de l'image à MASQUER, en fraction (0 à 0.9) de chaque bord.
 * Exemples :
 *   • cacher la barre Instagram en haut d'une capture d'écran : { top: 0.1, right: 0, bottom: 0, left: 0 }
 *   • ne garder que le panneau du milieu du triptyque (portrait en 3 bandes) :
 *         { top: 0.33, right: 0, bottom: 0.31, left: 0 }
 * Toutes les valeurs à 0 = photo affichée en entier.
 */
import portrait from "../assets/photos/portrait.jpg";
import cathedrale from "../assets/photos/cathedrale.jpg";
import voilier from "../assets/photos/voilier.jpg";
import tunisie from "../assets/photos/tunisie.jpg";

export type FrameStyle = "ornate" | "dark" | "gold" | "mat";

export interface Crop {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Artwork {
  id: string;
  src: string;
  alt: string;
  no: string;
  title: string;
  technique: string;
  caption: string;
  frame: FrameStyle;
  /** Ratio largeur / hauteur, utilisé le temps que l'image se charge. */
  ratio: number;
  crop: Crop;
}

const ENTIRE: Crop = { top: 0, right: 0, bottom: 0, left: 0 };

/** N° 01 — le portrait (gros plan), pièce maîtresse du journal. */
export const portraitArt: Artwork = {
  id: "portrait",
  src: portrait,
  alt: "Portrait de Lina",
  no: "01",
  title: "Lina",
  technique: "Portrait · gros plan",
  caption: "Celle qui fait naître toutes ces œuvres. Un instant de pause, tout simplement.",
  frame: "ornate",
  ratio: 1.05,
  crop: ENTIRE,
};

/** N° 02 — la cathédrale et son cadre élégant. */
export const cathedralArt: Artwork = {
  id: "cathedrale",
  src: cathedrale,
  alt: "Dessin de cathédrale gothique",
  no: "02",
  title: "La Cathédrale",
  technique: "Dessin à la plume · encre sur papier",
  caption: "Une façade gothique tracée ligne après ligne. Chaque trait respire la patience — comme toi quand tu crées.",
  frame: "dark",
  ratio: 0.666,
  crop: ENTIRE,
};

/** N° 03 — le voilier, présenté comme une œuvre d'art. */
export const sailboatArt: Artwork = {
  id: "voilier",
  src: voilier,
  alt: "Peinture d'un voilier aux voiles roses",
  no: "03",
  title: "Le Voilier rose",
  technique: "Acrylique sur toile",
  caption: "Des voiles couleur d'aube sur une mer profonde. L'élan, le vent, et cette envie d'aller loin.",
  frame: "gold",
  ratio: 1,
  crop: ENTIRE,
};

/** N° 04 — le paysage tunisien et sa présentation. */
export const tunisiaArt: Artwork = {
  id: "tunisie",
  src: tunisie,
  alt: "Peinture d'un village tunisien blanc et bleu face à la mer",
  no: "04",
  title: "Sous le soleil de Tunisie",
  technique: "Acrylique sur toile",
  caption: "Un village blanc et bleu, des fleurs en pot, deux silhouettes à table face à la mer. Toute la lumière de la Tunisie, peinte de mémoire.",
  frame: "mat",
  ratio: 1.5,
  crop: ENTIRE,
};

export const allWorks: Artwork[] = [portraitArt, cathedralArt, sailboatArt, tunisiaArt];
