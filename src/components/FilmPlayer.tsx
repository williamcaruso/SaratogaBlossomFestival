"use client";

import { useRef, useState } from "react";

/** A film that waits to be started. Nothing plays, loads or moves until then. */
export function FilmPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="film-frame film">
      <video ref={ref} src={src} poster={poster} preload="none" playsInline controls={started} aria-label={title} />
      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
        >
          <svg viewBox="0 0 44 44" aria-hidden>
            <rect x="0.5" y="0.5" width="43" height="43" fill="none" stroke="currentColor" />
            <path d="M17 13v18l15-9z" fill="currentColor" />
          </svg>
          <span>Play. {title}</span>
        </button>
      )}
    </div>
  );
}
