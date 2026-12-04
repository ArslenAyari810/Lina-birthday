import confetti from "canvas-confetti";

/** Palette du site : or, rose poudré, crème, cacao (assez contrastée pour ressortir sur fond clair). */
const PALETTE = ["#c6a052", "#e6cf8c", "#dca4aa", "#b0666f", "#fbf6ec", "#6b4b3e"];
const HEART_PALETTE = ["#ebc4c6", "#dca4aa", "#b0666f", "#fbf6ec"];

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
const STAR_PATH = "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z";

const heartShape = confetti.shapeFromPath({ path: HEART_PATH });
const starShape = confetti.shapeFromPath({ path: STAR_PATH });

const base = {
  colors: PALETTE,
  disableForReducedMotion: true,
  zIndex: 80,
};

export interface Point {
  x: number;
  y: number;
}

/** Explosion de confettis au centre (ouverture de la page, fin du compte à rebours, finale). */
export function burstConfetti(origin: Point = { x: 0.5, y: 0.55 }, big = false): void {
  void confetti({
    ...base,
    particleCount: big ? 150 : 80,
    spread: big ? 105 : 72,
    startVelocity: big ? 46 : 36,
    ticks: 280,
    scalar: 1.1,
    origin,
    shapes: ["circle", "square", starShape],
  });
  if (big) {
    window.setTimeout(() => {
      void confetti({
        ...base,
        particleCount: 50,
        spread: 120,
        startVelocity: 32,
        ticks: 300,
        scalar: 1.7,
        origin: { x: 0.5, y: 0.5 },
        colors: HEART_PALETTE,
        shapes: [heartShape, "circle"],
      });
    }, 280);
  }
}

/** Pluie de confettis : deux canons latéraux + pluie haute pendant ~2,6 s. */
export function confettiRain(): void {
  const end = Date.now() + 2600;
  const shoot = (angle: number, x: number) => {
    void confetti({
      ...base,
      particleCount: 4,
      angle,
      spread: 62,
      origin: { x, y: 0.72 },
      startVelocity: 52,
      ticks: 240,
      shapes: ["circle", "square", starShape],
    });
  };
  const frame = () => {
    shoot(60, 0);
    shoot(120, 1);
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();

  let sprinkled = 0;
  const sprinkle = window.setInterval(() => {
    void confetti({
      ...base,
      particleCount: 34,
      spread: 160,
      startVelocity: 14,
      gravity: 0.7,
      ticks: 320,
      origin: { x: 0.5, y: -0.05 },
      shapes: ["circle", starShape, heartShape],
    });
    sprinkled += 1;
    if (sprinkled >= 4) window.clearInterval(sprinkle);
  }, 450);
}

/** Pluie de cœurs qui montent du bas de l'écran. */
export function heartsRain(): void {
  const end = Date.now() + 1600;
  const frame = () => {
    void confetti({
      ...base,
      particleCount: 3,
      angle: 90,
      spread: 85,
      startVelocity: 34,
      gravity: 0.45,
      drift: 0,
      ticks: 260,
      scalar: 1.9,
      origin: { x: 0.5, y: 1.05 },
      colors: HEART_PALETTE,
      shapes: [heartShape],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
