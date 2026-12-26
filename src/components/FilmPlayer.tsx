"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

export function FilmPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={title}
        className="h-full w-full object-contain"
      />
      <AnimatePresence>
        {!started && (
          <motion.button
            type="button"
            aria-label={`Play film: ${title}`}
            onClick={() => {
              setStarted(true);
              void ref.current?.play();
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="group absolute inset-0 flex items-center justify-center bg-night/30 transition-colors duration-500 hover:bg-night/10"
          >
            <span className="relative flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full border border-paper/40 [animation-duration:2.8s]" />
              <span className="absolute inset-0 rounded-full border border-paper/70 bg-night/40 backdrop-blur-sm transition-transform duration-500 ease-[var(--ease-bloom)] group-hover:scale-110" />
              <svg viewBox="0 0 16 16" className="relative ml-1 h-6 w-6 text-paper">
                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="label absolute bottom-5 left-5 text-paper/80">{title}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
