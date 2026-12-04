/**
 * Petits carillons synthétisés (Web Audio) : ouverture de l'enveloppe, fin du compte à rebours.
 * Aucun fichier audio externe. Le son n'est déclenché qu'après un geste de l'utilisateur.
 */

const SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function freqOf(note: string): number {
  const match = /^([A-G])(#?)(\d)$/.exec(note);
  if (!match) return 440;
  const midi = SEMITONES[match[1]] + (match[2] ? 1 : 0) + (parseInt(match[3], 10) + 1) * 12;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class Chimes {
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private echo: DelayNode | null = null;

  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const w = window as unknown as {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const Ctor = w.AudioContext ?? w.webkitAudioContext;
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const bus = ctx.createGain();
      bus.gain.value = 0.7;
      bus.connect(ctx.destination);

      // Écho doux pour l'ambiance boîte à musique.
      const echo = ctx.createDelay(1);
      echo.delayTime.value = 0.26;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.3;
      const tone = ctx.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = 2600;
      const wet = ctx.createGain();
      wet.gain.value = 0.3;
      echo.connect(tone);
      tone.connect(feedback);
      feedback.connect(echo);
      tone.connect(wet);
      wet.connect(bus);

      this.ctx = ctx;
      this.bus = bus;
      this.echo = echo;
      return ctx;
    } catch {
      return null;
    }
  }

  /** À appeler lors d'un geste utilisateur pour autoriser l'audio (Safari / Chrome). */
  unlock(): void {
    const ctx = this.ensure();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => undefined);
  }

  /** Carillon ascendant, façon boîte à musique. */
  chime(): void {
    const ctx = this.ensure();
    const bus = this.bus;
    if (!ctx || !bus) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => undefined);
    const start = ctx.currentTime + 0.05;
    ["C5", "E5", "G5", "C6", "E6", "G6"].forEach((note, i) => {
      this.pluck(freqOf(note), start + i * 0.085, 0.8 - i * 0.06);
    });
  }

  private pluck(freq: number, when: number, level: number): void {
    const ctx = this.ctx;
    const bus = this.bus;
    if (!ctx || !bus) return;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(0.26 * level, when + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 1.4);

    const body = ctx.createOscillator();
    body.type = "sine";
    body.frequency.value = freq;
    const shine = ctx.createOscillator();
    shine.type = "triangle";
    shine.frequency.value = freq * 2;
    const shineGain = ctx.createGain();
    shineGain.gain.value = 0.14;

    body.connect(env);
    shine.connect(shineGain);
    shineGain.connect(env);
    env.connect(bus);
    if (this.echo) env.connect(this.echo);

    body.start(when);
    shine.start(when);
    body.stop(when + 1.5);
    shine.stop(when + 1.5);
  }
}

export const musicBox = new Chimes();
