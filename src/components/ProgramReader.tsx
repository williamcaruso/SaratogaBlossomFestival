"use client";

import { animate } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Piece, Program } from "@/content/archive";
import { Arrow, Lightbox, dim, swiped } from "./Lightbox";

/** How many strips a turning page is made of. More strips, smoother bend. */
const STRIPS = 16;
/** Each strip runs this many pixels under the next, so no light shows between them. */
const LAP = 1.5;
const EASE = [0.2, 0.8, 0.2, 1] as const;
const TURN = [0.45, 0.05, 0.3, 1] as const;
const ZOOM = 2.2;

const still = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("still");

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => {
  const t = clamp(v, 0, 1);
  return t * t * (3 - 2 * t);
};

/** Leaves lying on the left when page `i` is in view. */
const turned = (i: number) => Math.floor((i + 1) / 2);
/** The page to name when `t` leaves have been turned and two pages show. */
const pageAt = (t: number) => (t === 0 ? 0 : 2 * t - 1);

/** Take the copy on the page away while the program is in the reader's hands. */
function conceal(el: HTMLElement | null, away: boolean) {
  if (el) el.style.visibility = away ? "hidden" : "";
}

type Size = { w: number; h: number; two: boolean };

/** The largest page that fits, and whether two fit side by side. */
function fit(piece: Piece, box: { w: number; h: number }): Size {
  const across = piece.leaves.length > 2 && box.w > 760 && box.w > box.h * 0.95 ? 2 : 1;
  const k = Math.min((box.w - (box.w > 760 ? 160 : 32)) / (piece.w * across), (box.h - (box.w > 760 ? 176 : 216)) / piece.h);
  return { w: Math.floor(piece.w * k), h: Math.floor(piece.h * k), two: across === 2 };
}

/* ---------- One leaf of paper ---------- */

function face(src: string, back: boolean, folded: boolean, k?: number): CSSProperties {
  // The shadow that gathers in the fold.
  const gutter = `linear-gradient(to ${back ? "left" : "right"}, rgba(52,34,18,${folded ? 0.3 : 0}), rgba(52,34,18,${folded ? 0.07 : 0}) 5%, transparent 13%)`;
  const from = k === undefined ? 0 : back ? STRIPS - 1 - k : k;
  return {
    backgroundImage: `${gutter}, url("${src}")`,
    backgroundSize: "var(--w) var(--h)",
    backgroundPosition: `calc(var(--w) * ${-from / STRIPS} + ${back && k !== undefined ? LAP : 0}px) 0`,
    backgroundRepeat: "no-repeat",
  };
}

function Strip({ k, front, back, folded }: { k: number; front: string; back: string; folded: boolean }) {
  return (
    <div
      data-strip
      className="leaf-3d absolute top-0 h-full origin-left"
      style={{ left: k ? "calc(var(--w) / 16)" : 0, width: "calc(var(--w) / 16)" }}
    >
      <div data-front className="leaf-face absolute inset-y-0 left-0" style={{ ...face(front, false, folded, k), width: `calc(100% + ${LAP}px)` }} />
      <div data-back className="leaf-face leaf-back absolute inset-y-0 left-0" style={{ ...face(back, true, folded, k), width: `calc(100% + ${LAP}px)` }} />
      {k < STRIPS - 1 && <Strip k={k + 1} front={front} back={back} folded={folded} />}
    </div>
  );
}

/** Bend leaf `l` to where it is at `p`: 0 lies on the right, 1 on the left. */
function bend(book: HTMLElement, l: number, p: number) {
  const leaf = book.querySelector<HTMLElement>(`[data-leaf="${l}"]`);
  if (!leaf) return;
  const count = book.querySelectorAll("[data-leaf]").length;
  const flat = leaf.querySelector<HTMLElement>("[data-flat]")!;
  const curl = leaf.querySelector<HTMLElement>("[data-curl]")!;
  const moving = p > 0.0005 && p < 0.9995;
  leaf.style.transform = `translateZ(${((1 - p) * (count - l) + p * (l + 1)) * 0.7}px)`;
  flat.style.transform = `rotateY(${p < 0.5 ? 0 : -180}deg)`;
  flat.style.visibility = moving ? "hidden" : "visible";
  curl.style.visibility = moving ? "visible" : "hidden";

  if (moving) {
    // The free edge is lifted first and the spine follows, so the sheet bows.
    const tip = 180 * smooth(p * 1.45);
    const root = 180 * smooth(p * 1.45 - 0.45);
    let last = 0;
    curl.querySelectorAll<HTMLElement>("[data-strip]").forEach((s, k) => {
      const at = root + (tip - root) * smooth((k + 0.5) / STRIPS);
      s.style.transform = `rotateY(${-(at - last)}deg)`;
      last = at;
      const lift = Math.sin((at * Math.PI) / 180);
      (s.children[0] as HTMLElement).style.filter = `brightness(${1 - 0.1 * lift})`;
      (s.children[1] as HTMLElement).style.filter = `brightness(${1 - 0.34 * lift})`;
    });
  }

  // The shadow it throws on the pages either side.
  const cast = moving ? Math.sin(p * Math.PI) : 0;
  const under = book.querySelector<HTMLElement>(`[data-leaf="${l + 1}"] [data-shade="front"]`);
  const over = book.querySelector<HTMLElement>(`[data-leaf="${l - 1}"] [data-shade="back"]`);
  if (under) under.style.opacity = String(cast * (1 - p * 0.6) * 0.55);
  if (over) over.style.opacity = String(cast * (0.4 + p * 0.6) * 0.55);
}

function Leaves({ piece }: { piece: Piece }) {
  const folded = piece.leaves.length > 2;
  return Array.from({ length: piece.leaves.length / 2 }, (_, l) => {
    const front = piece.leaves[l * 2].src;
    const back = piece.leaves[l * 2 + 1].src;
    return (
      <div key={front} data-leaf={l} className="leaf-3d absolute left-1/2 top-0 h-full w-[var(--w)]">
        <div data-flat className="leaf-3d absolute inset-0 origin-left">
          <div className="leaf-face absolute inset-0" style={face(front, false, folded)}>
            <div data-shade="front" className="absolute inset-0 bg-gradient-to-r from-[#2b1c0f] to-transparent opacity-0" />
          </div>
          <div className="leaf-face leaf-back absolute inset-0" style={face(back, true, folded)}>
            <div data-shade="back" className="absolute inset-0 bg-gradient-to-l from-[#2b1c0f] to-transparent opacity-0" />
          </div>
        </div>
        <div data-curl className="leaf-3d invisible absolute inset-0">
          <Strip k={0} front={front} back={back} folded={folded} />
        </div>
      </div>
    );
  });
}

/* ---------- The reader ---------- */

/** Find the piece and page that show scan `scan`. */
function locate(program: Program, scan: number) {
  for (let k = 0; k < program.pieces.length; k++) {
    const i = program.pieces[k].leaves.findIndex((x) => x.scan === scan);
    if (i >= 0) return { k, i };
  }
  return { k: 0, i: 0 };
}

function Reader({ program, scan, origin, onClose }: { program: Program; scan: number; origin: HTMLElement | null; onClose: () => void }) {
  const [at, setAt] = useState(() => locate(program, scan));
  const [box, setBox] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [zoom, setZoom] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [plate, setPlate] = useState<number | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  /** How far each leaf of the current piece has been turned. */
  const turns = useRef<{ k: number; p: number[]; run: ({ stop: () => void } | null)[] }>({ k: -1, p: [], run: [] });
  const drag = useRef<{ x: number; y: number; px: number; py: number; leaf: number; dir: 1 | -1 | 0; moved: number; lift: boolean; dy: number; v: number; at: number } | null>(null);
  const closing = useRef(false);
  /** How far a swipe had pulled the program when it was let go. */
  const pulled = useRef(0);

  const piece = program.pieces[at.k];
  const pages = piece.leaves.length;
  const leaves = pages / 2;
  const size = fit(piece, box);
  const t = turned(at.i);

  const lastPiece = program.pieces.length - 1;
  const atStart = at.k === 0 && at.i === 0;
  const atEnd = at.k === lastPiece && (size.two ? t === leaves : at.i === pages - 1);

  const go = useCallback(
    (dir: 1 | -1) => {
      setAt((now) => {
        const p = program.pieces[now.k];
        const count = p.leaves.length;
        const next = size.two ? turned(now.i) + dir : now.i + dir;
        const end = size.two ? count / 2 : count - 1;
        if (next > end) return now.k < program.pieces.length - 1 ? { k: now.k + 1, i: 0 } : now;
        if (next < 0) return now.k > 0 ? { k: now.k - 1, i: program.pieces[now.k - 1].leaves.length - 1 } : now;
        return { k: now.k, i: size.two ? pageAt(next) : next };
      });
    },
    [program, size.two],
  );

  /** Carry leaf `l` from wherever it is to one side or the other. */
  const settle = useCallback((l: number, to: 0 | 1, delay = 0) => {
    const s = turns.current;
    s.run[l]?.stop();
    const from = s.p[l];
    if (from === to) return;
    const put = (p: number) => {
      s.p[l] = p;
      if (book.current && turns.current === s) bend(book.current, l, p);
    };
    if (still()) return put(to);
    s.run[l] = animate(from, to, { duration: 0.35 + 0.65 * Math.abs(to - from), ease: from > 0 && from < 1 ? EASE : TURN, delay, onUpdate: put });
  }, []);

  // Turn whatever leaves need turning to bring the page into view.
  useLayoutEffect(() => {
    if (!book.current) return;
    if (turns.current.k !== at.k) {
      turns.current.run.forEach((r) => r?.stop());
      turns.current = { k: at.k, p: Array.from({ length: leaves }, (_, l) => (l < t ? 1 : 0)), run: [] };
      turns.current.p.forEach((p, l) => bend(book.current!, l, p));
      return;
    }
    let n = 0;
    const order = Array.from({ length: leaves }, (_, l) => l);
    for (const l of order) if (l < t && turns.current.p[l] < 1) settle(l, 1, n++ * 0.1);
    n = 0;
    for (const l of order.reverse()) if (l >= t && turns.current.p[l] > 0) settle(l, 0, n++ * 0.1);
  }, [at.k, t, leaves, settle]);

  // Opening: the program is lifted off the page it was lying on.
  useLayoutEffect(() => {
    closing.current = false;
    const el = flight.current;
    const root = dialog.current;
    if (!el || !root || still()) return;
    const from = origin?.getBoundingClientRect();
    const chrome = root.querySelectorAll<HTMLElement>("[data-chrome]");
    animate(chrome, { opacity: [0, 1] }, { duration: 0.4 });
    if (from?.width) {
      const x = from.left + from.width / 2 - window.innerWidth / 2;
      const y = from.top + from.height / 2 - el.getBoundingClientRect().top - el.offsetHeight / 2;
      conceal(origin, true);
      animate(el, { x: [x, 0], y: [y, 0], scale: [from.height / size.h, 1], rotateZ: [-1.5, 0] }, { duration: 0.75, ease: EASE });
    } else {
      animate(el, { opacity: [0, 1], scale: [0.95, 1] }, { duration: 0.4, ease: EASE });
    }
    // Then the first page stirs, to show that it turns.
    const hint = setTimeout(() => {
      const s = turns.current;
      if (drag.current || s.k !== 0 || s.p[0] !== 0) return;
      s.run[0] = animate(0, [0, 0.13, 0], {
        duration: 1.1,
        ease: "easeInOut",
        onUpdate: (p) => {
          s.p[0] = p;
          if (book.current && turns.current === s) bend(book.current, 0, p);
        },
      });
    }, 950);
    return () => {
      clearTimeout(hint);
      conceal(origin, false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shut = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = flight.current;
    const root = dialog.current;
    if (!el || !root || still()) return onClose();
    animate(root.querySelectorAll<HTMLElement>("[data-chrome]"), { opacity: 0 }, { duration: 0.35 });
    const to = origin?.getBoundingClientRect();
    if (to?.width && at.k === 0) {
      if (scan === 0) setAt({ k: 0, i: 0 });
      setZoom(false);
      const x = to.left + to.width / 2 - window.innerWidth / 2;
      const y = to.top + to.height / 2 - (el.getBoundingClientRect().top - pulled.current) - el.offsetHeight / 2;
      animate(el, { x, y, scale: to.height / size.h, opacity: scan === 0 ? 1 : 0 }, { duration: 0.6, ease: EASE }).then(onClose);
    } else if (pulled.current) {
      animate(el, { y: Math.sign(pulled.current) * window.innerHeight, opacity: 0 }, { duration: 0.28, ease: "easeOut" }).then(onClose);
    } else {
      animate(el, { opacity: 0, scale: 0.95 }, { duration: 0.25 }).then(onClose);
    }
  }, [at.k, onClose, origin, scan, size.h]);

  useEffect(() => {
    const resize = () => setBox({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", resize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("resize", resize);
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (plate !== null) return; // the flat scan is open on top and has the keys
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") shut();
      if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
      if (e.key === "Tab" && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>("button:not(:disabled)"));
        const first = f[0];
        const last = f[f.length - 1];
        const a = document.activeElement;
        const inside = dialog.current.contains(a);
        if (e.shiftKey && (a === first || !inside)) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && (a === last || !inside)) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, plate, shut]);

  // Slide the book so that what is being read sits in the middle.
  const shift = size.two ? (t === 0 ? -0.5 : t === leaves ? 0.5 : 0) : at.i % 2 ? 0.5 : -0.5;

  const limit = (p: { x: number; y: number }) => {
    const wide = size.w * (size.two && shift === 0 ? 2 : 1) * ZOOM;
    const x = Math.max(0, (wide - box.w) / 2 + 40);
    const y = Math.max(0, (size.h * ZOOM - box.h) / 2 + 120);
    return { x: clamp(p.x, -x, x), y: clamp(p.y, -y, y) };
  };
  const magnify = () => {
    // Start at the top of the (left-hand) page.
    setPan(limit({ x: size.two && shift === 0 ? (size.w / 2) * ZOOM : 0, y: Infinity }));
    setZoom((z) => !z);
  };

  /* Drag a page across, or tap a side to turn it. */
  const down = (e: RPointerEvent) => {
    if (e.button || (e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, leaf: -1, dir: 0, moved: 0, lift: false, dy: 0, v: 0, at: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx), Math.abs(e.clientY - d.y));
    if (zoom) return setPan(limit({ x: d.px + dx, y: d.py + e.clientY - d.y }));
    // A finger moving up or down puts the program away; across, it turns the page.
    const dy = e.clientY - d.y;
    if (!d.lift && !d.dir && e.pointerType === "touch") {
      if (d.moved < 9) return;
      d.lift = Math.abs(dy) > Math.abs(dx);
    }
    if (d.lift) {
      d.v = (dy - d.dy) / Math.max(1, e.timeStamp - d.at);
      d.at = e.timeStamp;
      d.dy = dy;
      if (flight.current) animate(flight.current, { y: dy }, { duration: 0 });
      if (dialog.current) animate(dialog.current.querySelectorAll<HTMLElement>("[data-chrome]"), { opacity: dim(dy) }, { duration: 0 });
      return;
    }
    if (!d.dir && Math.abs(dx) > 6) {
      d.dir = dx < 0 ? 1 : -1;
      const l = d.dir === 1 ? t : t - 1;
      const turns_ = size.two || (d.dir === 1 ? at.i % 2 === 0 : at.i % 2 === 1);
      if (turns_ && l >= 0 && l < leaves && !still()) {
        d.leaf = l;
        turns.current.run[l]?.stop();
      }
    }
    if (d.leaf >= 0) {
      const p = clamp((d.dir * -dx) / (size.w * 1.6), 0, 0.98);
      const v = d.dir === 1 ? p : 1 - p;
      turns.current.p[d.leaf] = v;
      if (book.current) bend(book.current, d.leaf, v);
    }
  };
  const up = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || zoom) return;
    if (d.lift) {
      if (e.type === "pointerup" && swiped(d.dy, e.timeStamp - d.at > 90 ? 0 : d.v)) {
        pulled.current = d.dy;
        return shut();
      }
      if (flight.current) animate(flight.current, { y: 0 }, { duration: 0.3, ease: EASE });
      if (dialog.current) animate(dialog.current.querySelectorAll<HTMLElement>("[data-chrome]"), { opacity: 1 }, { duration: 0.3 });
      return;
    }
    const dx = e.clientX - d.x;
    if (d.moved < 6 && e.type === "pointerup") {
      // A tap: on the paper it turns the page, off the paper it closes.
      const r = flight.current!.getBoundingClientRect();
      const half = size.two && shift === 0 ? size.w : size.w / 2;
      const off = e.clientX - (r.left + r.width / 2);
      if (Math.abs(off) > half || e.clientY < r.top || e.clientY > r.bottom) return shut();
      return go(off >= 0 ? 1 : -1);
    }
    const far = e.type === "pointerup" && d.dir * -dx > Math.min(90, size.w * 0.22);
    if (far) go(d.dir as 1 | -1);
    else if (d.leaf >= 0) settle(d.leaf, d.dir === 1 ? 0 : 1);
  };

  const showing = size.two && shift === 0 ? [at.i, at.i + 1] : [at.i];
  const scans = [...new Set(showing.map((i) => piece.leaves[i].scan))];
  const caption = [...new Set(scans.map((s) => program.pages[s].caption).filter(Boolean))].join(" ");
  const before = program.pieces.slice(0, at.k).reduce((n, p) => n + p.leaves.length, 0);
  const total = program.pieces.reduce((n, p) => n + p.leaves.length, 0);
  const label = showing.map((i) => before + i + 1).join("–");
  const tool = "label whitespace-nowrap rounded-full border border-paper/25 px-2.5 py-2 sm:px-3.5 text-paper/80 transition-colors hover:border-blossom hover:text-blossom";

  return createPortal(
    <>
      <div ref={dialog} role="dialog" aria-modal="true" aria-label={`The ${program.year} program`} className="fixed inset-0 z-[80] select-none overflow-hidden text-paper">
        <div data-chrome aria-hidden className="absolute inset-0 bg-night/95 backdrop-blur-sm" />

        <div
          className={`absolute inset-0 touch-none ${zoom ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div ref={flight} className="absolute left-1/2 -ml-[calc(var(--w)/2)]" style={{ "--w": `${size.w}px`, "--h": `${size.h}px`, width: size.w, height: size.h, top: Math.max(64, (box.h - size.h) / 2 - (box.w > 760 ? 24 : 44)) } as CSSProperties}>
            <div className="book-slide h-full w-full" style={{ transform: zoom ? `translate(${pan.x}px, ${pan.y}px) scale(${ZOOM})` : "none", transitionDuration: zoom ? "0.18s" : undefined }}>
              <div className="book-slide h-full w-full" style={{ transform: `translateX(${shift * 100}%)`, perspective: size.w * 3.4 }}>
                <div key={at.k} ref={book} className="leaf-3d book-in relative -ml-[50%] h-full w-[200%]">
                  <Leaves piece={piece} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-chrome className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-gradient-to-b from-night/80 to-transparent px-4 pb-6 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 [&>*]:pointer-events-auto">
          <span className="label whitespace-nowrap text-paper/75">
            <span className="hidden sm:inline">{program.year} · </span>
            {label} / {total}
          </span>
          <span className="flex items-center gap-1.5 sm:gap-3">
            <button type="button" aria-pressed={zoom} onClick={magnify} className={tool}>
              {zoom ? "Whole page" : "Magnify"}
            </button>
            <button type="button" onClick={() => setPlate(scans[0])} className={tool}>
              Flat scan
            </button>
            <button type="button" autoFocus onClick={shut} className={tool}>
              Close
            </button>
          </span>
        </div>

        {!atStart && <Arrow dir={-1} onClick={() => go(-1)} />}
        {!atEnd && <Arrow dir={1} onClick={() => go(1)} />}

        <div data-chrome className={`pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] text-center transition-opacity duration-300 ${zoom ? "opacity-0" : ""}`}>
          <p className="mx-auto max-w-3xl text-[0.98rem] leading-snug text-paper/90">{caption || "\u00a0"}</p>
        </div>
        <p className="sr-only" aria-live="polite">
          {showing.map((i) => piece.leaves[i].alt).join(" ")}
        </p>
      </div>
      <Lightbox plates={program.pages} index={plate} onIndex={setPlate} onClose={() => setPlate(null)} />
    </>,
    document.body,
  );
}

/* ---------- Ways in ---------- */

/** Wraps anything so that clicking it opens the program in the 3D reader. */
export function ProgramOpener({
  program,
  scan = 0,
  label,
  className,
  children,
}: {
  program: Program;
  /** Which of `program.pages` to open at. */
  scan?: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const warm = useRef(false);
  // Fetch the pages as soon as someone reaches for the program.
  const fetchPages = () => {
    if (warm.current) return;
    warm.current = true;
    for (const p of program.pieces) for (const l of p.leaves) new window.Image().src = l.src;
  };
  const openIt = async () => {
    fetchPages();
    const first = new window.Image();
    const { k, i } = locate(program, scan);
    first.src = program.pieces[k].leaves[i].src;
    await Promise.race([first.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1200))]);
    setOrigin(trigger.current?.querySelector<HTMLElement>("[data-origin]") ?? trigger.current?.querySelector("img") ?? null);
    setOpen(true);
  };
  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }, []);
  return (
    <>
      <button ref={trigger} type="button" aria-label={label} onPointerEnter={fetchPages} onFocus={fetchPages} onClick={openIt} className={`group block cursor-pointer text-left ${className ?? ""}`}>
        {children}
      </button>
      {open && <Reader program={program} scan={scan} origin={origin} onClose={close} />}
    </>
  );
}

/** The program lying on the page, slightly open. It opens further under the pointer. */
export function Pamphlet({ program, sizes }: { program: Program; sizes: string }) {
  const { w, h, leaves } = program.pieces[0];
  const folded = leaves.length > 2;
  const img = (i: number, extra = "") => (
    <Image src={leaves[i].src} width={w} height={h} alt={i === 0 ? leaves[0].alt : ""} sizes={sizes} className={`h-full w-full ${extra}`} />
  );
  return (
    <span className="pamphlet relative block" style={{ aspectRatio: `${w} / ${h}` }}>
      <span aria-hidden className="pamphlet-shadow absolute inset-0" />
      <span data-origin className="pamphlet-body leaf-3d absolute inset-0 block">
        {folded && <span className="absolute inset-0 block">{img(2)}</span>}
        <span className={`leaf-3d absolute inset-0 block origin-left ${folded ? "pamphlet-cover" : ""}`}>
          <span className="leaf-face absolute inset-0 block">{img(0)}</span>
          {folded && <span className="leaf-face leaf-back absolute inset-0 block">{img(1)}</span>}
        </span>
      </span>
    </span>
  );
}
