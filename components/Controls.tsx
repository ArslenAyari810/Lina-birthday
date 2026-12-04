import { useEffect, useRef, useState } from "react";
import { music } from "../content/music";
import { confettiRain } from "../lib/confetti";
import { cn } from "../utils/cn";
import { ConfettiIcon, PauseIcon, PlayIcon } from "./Decor";

const shell = (visible: boolean) =>
  cn(
    "fixed z-40 transition-all duration-700 ease-out",
    visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
  );

/** Vrai si un fichier audio personnel a été déposé dans `public/music/` (sinon : lecteur YouTube embarqué). */
function useLocalTrack(): boolean {
  const [found, setFound] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch(music.localFile, { method: "HEAD", signal: controller.signal })
      .then((response) => {
        const type = response.headers.get("content-type") ?? "";
        setFound(response.ok && (type.startsWith("audio") || type.includes("octet-stream")));
      })
      .catch(() => undefined)
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, []);
  return found;
}

/**
 * Lecteur musical discret (en bas à droite) : « Joyeux anniversaire » de Dorothée.
 * La lecture ne démarre qu'au clic. Sans fichier local, la chanson officielle est lue
 * par le lecteur YouTube embarqué (auquel on peut aussi ajouter un fichier MP3 personnel).
 */
export function MusicPlayer({ visible }: { visible: boolean }) {
  const hasLocal = useLocalTrack();
  const [playing, setPlaying] = useState(false);
  const [session, setSession] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
    },
    [],
  );

  const toggle = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    if (hasLocal) {
      if (!audioRef.current) {
        const audio = new Audio(music.localFile);
        audio.loop = true;
        audio.volume = 0.9;
        audioRef.current = audio;
      }
      void audioRef.current?.play().catch(() => undefined);
    }
    setSession((n) => n + 1);
    setPlaying(true);
  };

  const embedUrl = `https://www.youtube-nocookie.com/embed/${music.youtubeId}?autoplay=1&rel=0&playsinline=1&loop=1&playlist=${music.youtubeId}`;

  return (
    <>
      {playing && (
        <div
          className="anim-pop-in fixed right-5 z-40 w-[min(252px,calc(100vw-40px))]"
          style={{ bottom: 76 }}
          aria-live="polite"
        >
          <div className="card p-3">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-lg font-medium leading-tight text-ink">{music.title}</p>
                <p className="truncate font-sans text-xs uppercase tracking-[0.14em] text-cocoa/80">{music.artist}</p>
              </div>
              <span className="eq text-gold-3" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>

            {hasLocal ? null : (
              <>
                <div className="mt-2 overflow-hidden rounded-lg bg-cocoa-3">
                  <iframe
                    key={session}
                    className="block aspect-video w-full"
                    src={embedUrl}
                    title={`${music.title} — ${music.artist}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <a
                  href={music.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-center font-sans text-xs font-medium tracking-[0.08em] text-cocoa/80 underline-offset-4 transition-colors duration-200 hover:text-cocoa-2 hover:underline"
                >
                  Ouvrir sur YouTube
                </a>
              </>
            )}
          </div>
        </div>
      )}

      <div className={cn(shell(visible), "bottom-5 right-5")}>
        <button
          type="button"
          className="ctrl-btn ctrl-cocoa"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "Arrêter la musique" : `Jouer la musique : ${music.title}, ${music.artist}`}
          title={`${music.title} — ${music.artist}`}
        >
          {playing ? (
            <>
              <span className="eq hidden sm:inline-flex" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <PauseIcon className="h-4 w-4 sm:hidden" />
            </>
          ) : (
            <PlayIcon className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">{playing ? "Pause" : "Musique"}</span>
        </button>
      </div>
    </>
  );
}

/** Bouton « pluie de confettis » toujours accessible (en bas à gauche). */
export function ConfettiButton({ visible }: { visible: boolean }) {
  return (
    <div className={cn(shell(visible), "bottom-5 left-5")}>
      <button type="button" className="ctrl-btn ctrl-gold" onClick={() => confettiRain()} aria-label="Lancer une pluie de confettis">
        <ConfettiIcon className="h-5 w-5" />
        <span className="hidden sm:inline">Confettis</span>
      </button>
    </div>
  );
}
