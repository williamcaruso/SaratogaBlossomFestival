"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export type Plate = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  credit?: string;
};

/**
 * A full-screen viewer for photographs and program pages.
 * Arrow keys page through, Escape closes.
 */
export function Lightbox({
  plates,
  index,
  onIndex,
  onClose,
}: {
  plates: Plate[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const many = plates.length > 1;
  const dialog = useRef<HTMLDivElement>(null);

  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + plates.length) % plates.length);
    },
    [index, onIndex, plates.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      // Keep Tab inside the viewer while it is open.
      if (e.key === "Tab" && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>("button"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        const a = document.activeElement;
        if (e.shiftKey && (a === first || !dialog.current.contains(a))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (a === last || !dialog.current.contains(a))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, step]);

  if (typeof document === "undefined") return null;
  const plate = index !== null ? plates[index] : null;

  return createPortal(
    <AnimatePresence>
      {plate && (
        <motion.div
          key="lightbox"
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={plate.alt}
          className="fixed inset-0 z-[80] flex flex-col bg-night/95 text-paper backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className="label text-paper/60" aria-live="polite">
              {many ? `${index! + 1} / ${plates.length}` : "\u00a0"}
            </span>
            <button
              autoFocus
              onClick={onClose}
              className="label flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
            >
              Close
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.3" fill="none" />
              </svg>
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={plate.src}
                className="absolute inset-0 flex items-center justify-center px-4 sm:px-16"
                initial={{ opacity: 0, scale: 0.985, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Image
                  src={plate.src}
                  width={plate.w}
                  height={plate.h}
                  alt={plate.alt}
                  sizes="100vw"
                  quality={75}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-full w-auto max-w-full object-contain shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            {many && (
              <>
                <Arrow dir={-1} onClick={() => step(-1)} />
                <Arrow dir={1} onClick={() => step(1)} />
              </>
            )}
          </div>

          <div
            className="mx-auto max-w-3xl px-5 py-5 text-center sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            {plate.caption && <p className="text-[1.02rem] leading-snug text-paper/90">{plate.caption}</p>}
            {plate.credit && <p className="label mt-2 text-paper/65">{plate.credit}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      aria-label={dir === 1 ? "Next" : "Previous"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-paper/25 bg-night/40 text-paper/80 transition-colors hover:border-blossom hover:text-blossom ${
        dir === 1 ? "right-3 sm:right-5" : "left-3 sm:left-5"
      }`}
    >
      <svg viewBox="0 0 16 16" className={`h-4 w-4 ${dir === -1 ? "rotate-180" : ""}`}>
        <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </button>
  );
}

/** Wraps any thumbnail(s) so clicking opens the given plates in a lightbox. */
export function Zoomable({
  plates,
  start = 0,
  children,
  className,
  label,
}: {
  plates: Plate[];
  start?: number;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setIndex(null);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  };
  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setIndex(start)}
        aria-label={label ?? `View larger: ${plates[start]?.alt ?? ""}`}
        className={`group block cursor-zoom-in text-left ${className ?? ""}`}
      >
        {children}
      </button>
      <Lightbox plates={plates} index={index} onIndex={setIndex} onClose={close} />
    </>
  );
}
