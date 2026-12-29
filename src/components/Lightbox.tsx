"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

export type Plate = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  credit?: string;
};

const EASE = [0.2, 0.8, 0.2, 1] as const;
const FULL = "inset(0% 0% 0% 0%)";

const still = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("still");

/** Whether a finger lifted after `dy` pixels, at `v` pixels a millisecond, meant to put the picture away. */
export const swiped = (dy: number, v: number) => Math.abs(dy) > 110 || (Math.abs(dy) > 28 && Math.abs(v) > 0.45 && v > 0 === dy > 0);

/** How much of the viewer's dark ground is left when the picture has been pulled `dy` pixels. */
export const dim = (dy: number) => 1 - Math.min(0.75, Math.abs(dy) / (window.innerHeight * 0.55));

/**
 * Fill the screen as far as the picture's shape allows. Small scans are
 * enlarged. Set in CSS so the size is right from the very first frame.
 */
const fill = (p: Plate): CSSProperties => ({
  width: `min(100vw, calc(100dvh * ${p.w / p.h}))`,
  height: "auto",
  aspectRatio: `${p.w} / ${p.h}`,
  maxWidth: "none",
  maxHeight: "none",
});

/**
 * Where the large image has to sit, and how it has to be clipped, to lie
 * exactly over the thumbnail it came from (which may be a cropped view of it).
 */
function over(thumb: HTMLElement, img: HTMLElement) {
  const t = thumb.getBoundingClientRect();
  const f = img.getBoundingClientRect();
  if (!t.width || !t.height || !f.width || !f.height) return null;
  const pos = thumb instanceof HTMLImageElement ? getComputedStyle(thumb).objectPosition.split(" ").map((v) => parseFloat(v) / 100) : [];
  const px = Number.isFinite(pos[0]) ? pos[0] : 0.5;
  const py = Number.isFinite(pos[1]) ? pos[1] : 0.5;
  const scale = Math.max(t.width / f.width, t.height / f.height);
  const w = f.width * scale;
  const h = f.height * scale;
  const hx = 1 - t.width / w;
  const hy = 1 - t.height / h;
  const pct = (v: number) => `${(Math.max(0, v) * 100).toFixed(3)}%`;
  return {
    x: t.left - (w - t.width) * px + w / 2 - (f.left + f.width / 2),
    y: t.top - (h - t.height) * py + h / 2 - (f.top + f.height / 2),
    scale,
    clipPath: `inset(${pct(hy * py)} ${pct(hx * (1 - px))} ${pct(hy * (1 - py))} ${pct(hx * px)})`,
  };
}

/**
 * A full-screen viewer for photographs and program pages.
 * Arrow keys page through, Escape closes, and so does a swipe up or down. When `originFor` gives the thumbnail
 * a plate was opened from, the picture grows out of it and shrinks back into it.
 */
export function Lightbox({
  plates,
  index,
  onIndex,
  onClose,
  originFor,
}: {
  plates: Plate[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  originFor?: (i: number) => HTMLElement | null;
}) {
  const open = index !== null;
  const many = plates.length > 1;
  const dialog = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLElement | null>(null);
  const closing = useRef(false);
  /** How far a swipe had pulled the picture when it was let go. */
  const pulled = useRef(0);
  const [bare, setBare] = useState(false);

  const parts = () => {
    const root = dialog.current;
    return {
      root,
      img: root?.querySelector<HTMLElement>("img[data-shot]") ?? null,
      chrome: root ? Array.from(root.querySelectorAll<HTMLElement>("[data-chrome]")) : [],
    };
  };

  // Opening: the picture grows out of the thumbnail that was clicked.
  useLayoutEffect(() => {
    if (!open || index === null) return;
    closing.current = false;
    pulled.current = 0;
    const { root, img, chrome } = parts();
    if (!root || still()) return;
    animate(chrome, { opacity: [0, 1] }, { duration: 0.35 });
    const thumb = originFor?.(index) ?? null;
    const from = thumb && img ? over(thumb, img) : null;
    if (thumb && img && from) {
      // Until the large file arrives, show the small one already on screen.
      const src = thumb instanceof HTMLImageElement ? thumb.currentSrc : "";
      if (src) {
        img.style.backgroundImage = `url("${src}")`;
        img.style.backgroundSize = "100% 100%";
      }
      thumb.style.visibility = "hidden";
      hidden.current = thumb;
      animate(
        img,
        { x: [from.x, 0], y: [from.y, 0], scale: [from.scale, 1], clipPath: [from.clipPath, FULL] },
        { duration: 0.5, ease: EASE },
      );
    } else if (img) {
      animate(img, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.3, ease: EASE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Closing: it shrinks back into the same thumbnail.
  const shut = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const done = () => {
      if (hidden.current) hidden.current.style.visibility = "";
      hidden.current = null;
      onClose();
    };
    const { root, img, chrome } = parts();
    if (!root || index === null || still()) return done();
    animate(chrome, { opacity: 0 }, { duration: 0.3 });
    const thumb = originFor?.(index) ?? null;
    // Measure from where the picture belongs, not from where a swipe has left it.
    const now = img?.style.transform ?? "";
    if (img) img.style.transform = "none";
    const to = thumb && img ? over(thumb, img) : null;
    if (img) img.style.transform = now;
    if (img && to) {
      animate(img, to, { duration: 0.42, ease: EASE }).then(done);
    } else if (img && pulled.current) {
      animate(img, { y: Math.sign(pulled.current) * window.innerHeight, opacity: 0 }, { duration: 0.28, ease: "easeOut" }).then(done);
    } else if (img) {
      animate(img, { opacity: 0, scale: 0.97 }, { duration: 0.25 }).then(done);
    } else {
      done();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, onClose, originFor]);

  // If the viewer is taken away some other way, never leave a thumbnail hidden.
  useEffect(
    () => () => {
      if (hidden.current) hidden.current.style.visibility = "";
    },
    [],
  );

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
      if (e.key === "Escape") shut();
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
  }, [open, shut, step]);

  // On a touch screen, pull the picture up or down to put it away.
  useEffect(() => {
    const root = dialog.current;
    if (!open || !root) return;
    let from: { x: number; y: number } | null = null;
    let on = false;
    let dy = 0;
    let v = 0;
    let last = 0;
    let began = 0;
    const settle = () => {
      const { img, chrome } = parts();
      if (on && img) animate(img, { y: 0, scale: 1 }, { duration: 0.3, ease: EASE });
      if (on) animate(chrome, { opacity: 1 }, { duration: 0.3 });
      from = null;
      on = false;
    };
    const start = (e: TouchEvent) => {
      // A second finger, or a picture already pinched larger, belongs to the browser's own zoom.
      if (e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.02 || closing.current) return settle();
      from = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      on = false;
      dy = v = 0;
      last = began = e.timeStamp;
    };
    const move = (e: TouchEvent) => {
      if (!from) return;
      const x = e.touches[0].clientX - from.x;
      const y = e.touches[0].clientY - from.y;
      if (!on) {
        if (Math.max(Math.abs(x), Math.abs(y)) < 9) return;
        if (Math.abs(x) > Math.abs(y)) return void (from = null);
        on = true;
      }
      if (e.cancelable) e.preventDefault();
      v = (y - dy) / Math.max(1, e.timeStamp - last);
      last = e.timeStamp;
      dy = y;
      const { img, chrome } = parts();
      if (img) animate(img, { y, scale: 1 - Math.min(0.12, Math.abs(y) / 2400) }, { duration: 0 });
      animate(chrome, { opacity: dim(y) }, { duration: 0 });
    };
    const end = (e: TouchEvent) => {
      // A flick is quick at the end, or quick throughout.
      const mean = dy / Math.max(1, e.timeStamp - began);
      if (on && (swiped(dy, e.timeStamp - last > 90 ? 0 : v) || swiped(dy, mean * 1.5))) {
        from = null;
        on = false;
        pulled.current = dy;
        return shut();
      }
      settle();
    };
    root.addEventListener("touchstart", start, { passive: true });
    root.addEventListener("touchmove", move, { passive: false });
    root.addEventListener("touchend", end);
    root.addEventListener("touchcancel", settle);
    return () => {
      root.removeEventListener("touchstart", start);
      root.removeEventListener("touchmove", move);
      root.removeEventListener("touchend", end);
      root.removeEventListener("touchcancel", settle);
    };
  }, [open, shut]);

  if (typeof document === "undefined") return null;
  const plate = index !== null ? plates[index] : null;

  return createPortal(
    <>
      {plate && (
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={plate.alt}
          className="fixed inset-0 z-[80] text-paper"
          onClick={shut}
        >
          <div data-chrome aria-hidden className="absolute inset-0 bg-night/95 backdrop-blur-sm" />
          <div data-chrome className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-gradient-to-b from-night/80 to-transparent px-5 pb-8 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8">
            <span className="label text-paper/60" aria-live="polite">
              {many ? `${index! + 1} / ${plates.length}` : "\u00a0"}
            </span>
            <button
              autoFocus
              onClick={shut}
              className="label flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
            >
              Close
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.3" fill="none" />
              </svg>
            </button>
          </div>

          <div className="absolute inset-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={plate.src}
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.985, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Image
                  data-shot
                  src={plate.src}
                  width={plate.w}
                  height={plate.h}
                  alt={plate.alt}
                  sizes="100vw"
                  quality={75}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBare((v) => !v);
                  }}
                  style={fill(plate)}
                  className="shrink-0 shadow-2xl"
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
            data-chrome
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 ${plate.caption || plate.credit ? "bg-gradient-to-t from-night via-night/85 to-transparent" : ""}`}
          >
            {/* The caption lies over the foot of the picture. Tapping the picture puts it away. */}
            <div
              className={`mx-auto max-w-3xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-12 text-center transition-opacity duration-300 sm:px-8 ${bare ? "opacity-0" : ""}`}
            >
              {plate.caption && <p className="text-[1.02rem] leading-snug text-paper">{plate.caption}</p>}
              {plate.credit && <p className="label mt-2 text-paper/75">{plate.credit}</p>}
            </div>
          </div>
        </div>
      )}
    </>,
    document.body,
  );
}

export function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      data-chrome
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
  // Only the plate this thumbnail shows can fly back into it.
  const originFor = useCallback(
    (i: number) => (i === start ? (trigger.current?.querySelector<HTMLElement>("img") ?? null) : null),
    [start],
  );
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
      <Lightbox plates={plates} index={index} onIndex={setIndex} onClose={close} originFor={originFor} />
    </>
  );
}
