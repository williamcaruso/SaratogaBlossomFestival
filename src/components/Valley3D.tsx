"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ERAS, PLACES, VIEWS } from "@/content/valley-eras";
import type { Scene } from "./valley-scene";

const LAST = ERAS.length - 1;
/** The slider runs evenly from stop to stop, so the crowded years get as much room as the slow ones. */
const yearAt = (t: number) => {
  const i = Math.min(LAST - 1, Math.floor(t));
  return ERAS[i].year + (ERAS[i + 1].year - ERAS[i].year) * (t - i);
};
const START = 5; // 1920, in bloom

export function Valley3D() {
  const host = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const plate = useRef<HTMLParagraphElement>(null);
  const now = useRef(0);
  const picked = useRef(-1);
  const boxes = useRef<number[][]>([]);
  const scene = useRef<Scene | null>(null);
  const [t, setT] = useState(START);
  const [playing, setPlaying] = useState(false);
  const [load, setLoad] = useState(0);
  const [failed, setFailed] = useState(false);
  const [names, setNames] = useState(true);

  useEffect(() => {
    let dead = false;
    // Names already drawn in this frame. A name that would cover one of them waits until the view is closer.
    let taken: number[][] = [];
    (async () => {
      try {
        const { makeScene } = await import("./valley-scene");
        if (dead || !host.current) return;
        const s = await makeScene(host.current, {
          views: VIEWS,
          places: PLACES,
          small: window.matchMedia("(pointer: coarse), (max-width: 700px)").matches,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("still"),
          progress: (n) => !dead && setLoad(Math.min(0.97, n)),
          onPlace: (i, x, y, shown) => {
            const el = labels.current[i];
            if (!el) return;
            el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
            const title = plate.current;
            if (i === 0) taken = title ? [[title.offsetLeft, title.offsetTop, title.offsetLeft + title.offsetWidth, title.offsetTop + title.offsetHeight]] : [];
            // The chosen name goes first.
            if (i === 0 && boxes.current[picked.current]) taken.push(boxes.current[picked.current]);
            const half = el.offsetWidth / 2, box = [x - half - 3, y - el.offsetHeight, x + half + 3, y - 18], p = PLACES[i];
            const live = shown && now.current >= p.from && now.current < p.to;
            boxes.current[i] = live ? box : [0, 0, 0, 0];
            const free = live && (i === picked.current || !taken.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]));
            if (free) taken.push(box);
            // Out of its years a name only fades, so leave it be.
            el.style.visibility = shown && (free || !live) ? "visible" : "hidden";
          },
        });
        if (dead) return s.dispose();
        scene.current = s;
        now.current = yearAt(START);
        s.setYear(now.current);
        setLoad(1);
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => {
      dead = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    now.current = yearAt(t);
    scene.current?.setYear(now.current);
  }, [t]);

  // Playing: about three seconds from stop to stop, with a rest on each.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let hold = 0;
    let at = -1;
    const run = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (hold > 0) hold -= dt;
      else
        setT((v) => {
          if (at < 0) at = v;
          const next = Math.min(LAST, at + dt / 3);
          if (Math.floor(next) > Math.floor(at)) hold = 1.6;
          at = next;
          return next;
        });
      if (at >= LAST) return setPlaying(false);
      raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const go = useCallback((v: number) => {
    setPlaying(false);
    setT(v);
  }, []);
  const era = ERAS[Math.min(LAST, Math.floor(t + 0.12))];
  const year = Math.round(yearAt(t));
  const shown = t < 0.12 ? "Before 1777" : t > LAST - 0.05 ? "Today" : year < 1850 ? `About ${Math.round(year / 10) * 10}` : String(year);
  const tool = "label rounded-full border border-ink/20 bg-paper/90 px-3.5 py-2 text-ink transition-colors duration-300 hover:border-ink";

  return (
    <div>
      <div className="bleed relative h-[66svh] min-h-[400px] overflow-hidden border-y border-rule bg-[#dfe6e2] sm:h-[74svh] sm:border">
        <div
          ref={host}
          role="img"
          aria-label={`A 3D model of Saratoga and its hills, ${shown}. ${era.text}`}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          onPointerDown={() => scene.current?.wheel(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && scene.current?.wheel(false)}
        />
        <div inert={!names || load !== 1} className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${names && load === 1 ? "" : "opacity-0"}`}>
          {PLACES.map((p, i) => (
            <span
              key={p.name}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className="absolute left-0 top-0"
            >
              <span className={`flex flex-col items-center transition-opacity duration-500 ${year >= p.from && year < p.to ? "" : "opacity-0"}`}>
                <button
                  type="button"
                  aria-label={`Go to ${p.name}`}
                  disabled={!(year >= p.from && year < p.to)}
                  onClick={() => {
                    picked.current = i;
                    scene.current?.visit(i);
                  }}
                  className="pointer-events-auto relative cursor-pointer whitespace-nowrap rounded-sm bg-paper/90 px-2 py-1 text-[0.78rem] leading-none text-ink transition-colors duration-200 before:absolute before:-inset-x-1 before:-inset-y-2 before:content-[''] hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper disabled:pointer-events-none"
                >
                  {p.name}
                </button>
                <span className="h-5 w-px bg-ink/60" />
              </span>
            </span>
          ))}
        </div>
        <p ref={plate} className="display pointer-events-none absolute left-3 top-3 rounded-sm bg-paper/90 px-4 py-2.5 text-[clamp(1.8rem,4.5vw,3.2rem)] leading-none tabular-nums text-ink sm:left-5 sm:top-5">{shown}</p>
        {load === 1 && (
          <div className="absolute right-3 top-3 flex flex-col gap-2 sm:right-5 sm:top-5">
            <button type="button" aria-label="Move closer" onClick={() => scene.current?.zoom(0.7)} className={`${tool} h-11 w-11 !p-0 !text-[1.5rem] !leading-none !tracking-normal`}>+</button>
            <button type="button" aria-label="Move away" onClick={() => scene.current?.zoom(1.4)} className={`${tool} h-11 w-11 !p-0 !text-[1.5rem] !leading-none !tracking-normal`}>−</button>
          </div>
        )}
        {load < 1 && (
          <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-ink-soft" aria-live="polite">
            {failed ? "The 3D view could not start in this browser. The map under Map & list shows the same change in two dimensions." : `Raising the hills… ${Math.round(load * 100)}%`}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={() => {
            if (playing) return setPlaying(false);
            if (t >= LAST - 0.01) setT(0);
            setPlaying(true);
          }}
          disabled={load < 1}
          className="label shrink-0 rounded-full border border-ink bg-ink px-5 py-3 text-paper transition-opacity duration-300 disabled:opacity-40"
        >
          {playing ? "Pause" : t >= LAST - 0.01 ? "Play again" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={LAST}
          step={0.01}
          value={t}
          onChange={(e) => go(Number(e.target.value))}
          aria-label="Year"
          aria-valuetext={shown}
          className="h-11 w-full accent-[var(--color-blossom-deep)]"
        />
      </div>
      <div role="group" aria-label="Jump to a year" className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {ERAS.map((e, i) => (
          <button key={e.year} type="button" aria-pressed={era === e} onClick={() => go(i)} className={`display shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[1rem] leading-none tabular-nums transition-colors duration-300 ${era === e ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink hover:text-ink"}`}>
            {e.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_auto]">
        <div className="min-h-[11rem] max-w-2xl">
          <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)] leading-tight">{era.title}</h2>
          <p className="mt-3 text-[1.08rem] leading-relaxed text-ink-soft">{era.text}</p>
          <p className="mt-3 text-[0.88rem] leading-snug text-ink-faint">{era.known}</p>
        </div>
        <div>
          <p className="label text-ink-faint">Look from</p>
          <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:items-start">
            {VIEWS.map((v, i) => (
              <button key={v.name} type="button" onClick={() => scene.current?.fly(i)} className="label rounded-full border border-blossom-deep/60 px-4 py-2.5 text-blossom-ink transition-colors duration-300 hover:bg-blossom/15">
                {v.name}
              </button>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[0.98rem] text-ink-soft">
            <input type="checkbox" checked={names} onChange={(e) => setNames(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
            Show place names
          </label>
        </div>
      </div>
    </div>
  );
}
