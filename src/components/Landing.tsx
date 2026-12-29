"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { GROUND_NAMES, SHOWS } from "@/content/festival-scenes";
import type { Scene } from "./valley-scene";

type Year = { year: number; title: string; date: string; photo: { src: string; w: number; h: number; alt: string } | null; off: boolean };
type Pt = readonly [number, number, number];
type View = { at: Pt; from: Pt };

const WHOLE: View = { at: [-122.036, 37.254, 120], from: [-121.992, 37.311, 2300] };
const HERO: View = { at: [-122.034, 37.259, 260], from: [-122.006, 37.2925, 1050] };
const LOW: View = { at: [-122.033, 37.257, 150], from: [-122.013, 37.2775, 900] };
const VILLAGE: View = { at: [-122.0325, 37.2572, 150], from: [-122.0225, 37.2665, 420] };
const HILLS: View = { at: [-122.018, 37.268, 60], from: [-122.056, 37.2445, 950] };

/** The scroll goes from step to step; each has its year and its view. The festival is the step with no year of its own. */
const STEPS: { id: string; year: number; view: View }[] = [
  { id: "top", year: 1920, view: HERO },
  { id: "oaks", year: 1770, view: WHOLE },
  { id: "fruit", year: 1885, view: LOW },
  { id: "idea", year: 1899, view: VILLAGE },
  { id: "festival", year: 1900, view: VILLAGE },
  { id: "houses", year: 1961, view: WHOLE },
  { id: "now", year: 2026, view: HILLS },
];
const FEST = 4;

const pill = "label rounded-full border border-ink/25 bg-paper/90 px-4 py-2.5 text-ink transition-colors duration-300 hover:border-ink";

function Step({ id, children, tall = "min-h-[150svh]" }: { id: string; children: ReactNode; tall?: string }) {
  return (
    <section id={id} data-step className={`pointer-events-none relative flex ${tall} items-center`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div data-card className="pointer-events-auto max-w-md rounded-sm bg-paper/92 p-6 sm:p-8">{children}</div>
      </div>
    </section>
  );
}

export function Landing({ years, rooms }: { years: Year[]; rooms: readonly (readonly [string, string, string, string])[] }) {
  const host = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const inside = useRef(false);
  const motion = useRef({ still: false });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [i, setI] = useState(() => years.findIndex((y) => y.year === 1912));
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);
  const chosen = useRef(years[i].year);
  const now = years[i];
  const show = SHOWS[now.year];

  useEffect(() => {
    let dead = false, raf = 0;
    const read = () => {
      raf = 0;
      const s = scene.current, el = wrap.current;
      if (!s || !el) return;
      const mid = window.innerHeight / 2;
      const c = [...el.querySelectorAll<HTMLElement>("[data-step]")].map((e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; });
      // Each card comes up as it nears the middle, and goes as it leaves.
      for (const card of el.querySelectorAll<HTMLElement>("[data-card]")) { const r = card.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid) / window.innerHeight; card.style.opacity = String(Math.max(0, Math.min(1, (0.5 - d) / 0.16))); }
      let k = 0;
      while (k < c.length - 2 && c[k + 1] < mid) k++;
      const t = Math.max(0, Math.min(1, (mid - c[k]) / (c[k + 1] - c[k])));
      const here = (k === FEST && t < 0.42) || (k === FEST - 1 && t > 0.58);
      s.drift(k === 0 && t < 0.3);
      if (here !== inside.current) {
        inside.current = here;
        s.hold(here);
        s.festival(here ? chosen.current : null);
        if (!here) setPlaying(false);
      }
      if (here) return;
      // Rest a little on each step before moving on.
      const e = Math.max(0, Math.min(1, (t - 0.12) / 0.76)), u = e * e * e * (e * (e * 6 - 15) + 10), a = STEPS[k], b = STEPS[k + 1];
      s.setYear(k === FEST - 1 ? a.year : k === FEST ? 1941 + (b.year - 1941) * u : a.year + (b.year - a.year) * u, true);
      s.glide(a.view, b.view, u);
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    (async () => {
      try {
        const { makeScene } = await import("./valley-scene");
        if (dead || !host.current) return;
        const opts = {
          views: [HERO], places: [], onPlace: () => {}, progress: () => {},
          small: window.matchMedia("(pointer: coarse), (max-width: 700px)").matches,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("still"),
        };
        motion.current = opts;
        const s = await makeScene(host.current, opts);
        if (dead) return s.dispose();
        scene.current = s;
        s.wheel(false);
        s.hold(false);
        read();
        setReady(true);
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      scene.current?.dispose();
      scene.current = null;
      inside.current = false;
    };
  }, []);

  useEffect(() => {
    chosen.current = now.year;
    if (!inside.current) return;
    // Wait for the slider to settle, so that dragging it stays smooth.
    const t = setTimeout(() => inside.current && scene.current?.festival(now.year), 90);
    return () => clearTimeout(t);
  }, [now.year]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (i >= years.length - 1 ? setPlaying(false) : setI(i + 1)), 4200);
    return () => clearTimeout(t);
  }, [playing, i, years.length]);

  // Pick up a saved "pause motion" choice (the class is set before paint in layout.tsx).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(document.documentElement.classList.contains("still"));
  }, []);

  const toggleStill = () => {
    const next = !still;
    setStill(next);
    if (next) setPlaying(false);
    motion.current.still = next || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.toggle("still", next);
    try {
      localStorage.setItem("museum-still", next ? "1" : "0");
    } catch {}
  };

  // The arrow keys, Space, J and K go from stop to stop, as they do in the museum.
  useEffect(() => {
    let goal: number | null = null, settle: ReturnType<typeof setTimeout> | undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null, tag = t?.tagName ?? "";
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      const dir = ["ArrowDown", "PageDown", "j"].includes(e.key) ? 1 : ["ArrowUp", "PageUp", "k"].includes(e.key) ? -1 : e.key === " " && !/^(BUTTON|A)$/.test(tag) ? (e.shiftKey ? -1 : 1) : 0;
      if (!dir || !wrap.current) return;
      e.preventDefault();
      const high = window.innerHeight, max = document.documentElement.scrollHeight - high, from = goal ?? window.scrollY;
      const stops = [...wrap.current.querySelectorAll<HTMLElement>("[data-step]")].map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - high / 2 + window.scrollY; });
      for (const el of document.querySelectorAll<HTMLElement>("#rooms, footer")) stops.push(el.getBoundingClientRect().top + window.scrollY);
      const all = stops.map((y) => Math.max(0, Math.min(max, y)));
      const to = dir === 1 ? (all.find((y) => y > from + 40) ?? Math.min(max, from + high * 0.82)) : (all.reverse().find((y) => y < from - 40) ?? 0);
      goal = to;
      window.scrollTo({ top: to, behavior: motion.current.still ? "auto" : "smooth" });
      clearTimeout(settle);
      settle = setTimeout(() => (goal = null), 900);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(settle); };
  }, []);

  const go = useCallback((n: number) => { setPlaying(false); setI(Math.max(0, Math.min(years.length - 1, n))); }, [years.length]);

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <a href="/museum" className="skip-link label">Skip to the written museum</a>
      <div ref={wrap} className="relative">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#dfe6e2]">
          <Image src="/archive/valley/view-1920.jpg" alt="" fill priority sizes="100vw" className={`object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`} />
          <div ref={host} role="img" aria-label="A 3D model of Saratoga, its hills and its orchards, which changes as you scroll through the years." className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
        </div>

        <div className="pointer-events-none relative -mt-[100svh]">
          <header className="pointer-events-auto absolute inset-x-0 top-0 z-10">
            <nav aria-label="Museum" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
              <span className="hidden font-display text-[1.05rem] text-ink sm:inline">Saratoga Blossom Festival</span>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <button type="button" onClick={toggleStill} aria-pressed={still} aria-label={still ? "Play motion" : "Pause motion"} title={still ? "Motion is paused" : "Pause the moving picture"} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 bg-paper/90 text-ink transition-colors duration-300 hover:border-ink">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d={still ? "M4.5 2.5v11l9-5.5z" : "M4 2.5h3v11H4zM9 2.5h3v11H9z"} fill="currentColor" /></svg>
                </button>
                <Link href="/museum" className={pill}><span className="hidden sm:inline">The&nbsp;</span>Museum</Link>
              </div>
            </nav>
          </header>

          <section id="top" data-step className="flex h-[100svh] flex-col justify-end">
            <div className="bg-[linear-gradient(180deg,rgba(247,241,230,0)_0%,rgba(247,241,230,0.86)_52%,rgba(247,241,230,0.96)_100%)] pt-28">
              <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pb-10 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
                <h1 className="display text-[clamp(2.9rem,min(8.4vw,14svh),7.4rem)] leading-[0.95] text-ink">
                  The Saratoga <br /><em className="font-[320] text-blossom-ink">Blossom</em> Festival
                </h1>
                <div className="pointer-events-auto max-w-sm pb-2">
                  <p className="text-[1.12rem] leading-relaxed text-ink-soft">Each spring from 1900 to 1941, a village asked the Bay cities down to see its orchards in flower.</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a href="#festival" className="label inline-block rounded-full bg-ink px-6 py-3.5 text-paper transition-colors duration-300 hover:bg-blossom-ink">Go to the festival</a>
                    <Link href="/film" className="label inline-block py-2 text-blossom-ink underline underline-offset-4">Watch the film</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Step id="oaks">
            <h2 className="display text-[2rem] leading-tight">Before the orchards</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-ink-soft">Ohlone people lived in this region for thousands of years. Oaks stood across the open valley floor.</p>
          </Step>
          <Step id="fruit">
            <h2 className="display text-[2rem] leading-tight">Then fruit</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-ink-soft">From the late 1860s farmers planted prunes, apricots and cherries where the oaks and the wheat had been.</p>
          </Step>
          <Step id="idea">
            <h2 className="display text-[2rem] leading-tight">A thank-you for rain</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-ink-soft">In 1899, after two dry years, the Rev. Edwin Sidney Williams saw the rain come. He thought the village should say thank you, and ask everyone to come.</p>
          </Step>

          <section id="festival" data-step aria-label="The festival, year by year" className="relative flex h-[100svh] scroll-mt-[-4.5rem] flex-col justify-end">
            {failed && <Image src={`/archive/valley/festival/${now.year}.webp`} alt={`A drawn reconstruction of the ${now.year} festival. ${show.real}`} fill sizes="100vw" className="object-cover object-top" />}
            <div className="pointer-events-auto relative mx-auto w-full max-w-7xl px-3 pb-3 sm:px-8 sm:pb-6">
              <div className="rounded-sm bg-paper/94 p-4 sm:p-6">
                <div className="flex items-start gap-4 sm:gap-6" aria-live="polite">
                  <p className="display text-[clamp(2.4rem,7vw,4.6rem)] leading-[0.9] tabular-nums text-blossom-ink">{now.year}</p>
                  <div className="min-w-0 flex-1 sm:min-h-[6.4rem]">
                    <h2 className="display text-[1.2rem] leading-tight sm:text-[1.6rem]">{now.title}</h2>
                    <p className="mt-0.5 text-[0.86rem] text-ink-faint">{now.date}</p>
                    <p className="mt-2 hidden max-w-2xl text-[1rem] leading-snug text-ink-soft sm:block">{show.real}</p>
                    <p className="mt-1.5 hidden text-[0.84rem] leading-snug text-ink-faint sm:block">
                      {GROUND_NAMES[show.ground]}. Guessed: {show.guess}.{" "}
                      <Link href={`/museum#y${now.year}`} className="text-blossom-ink underline underline-offset-2">Read the record</Link>
                    </p>
                  </div>
                  {now.photo && (
                    <Link href={`/museum#y${now.year}`} className="hidden shrink-0 md:block">
                      <span className="relative block h-24 w-36 overflow-hidden bg-paper-deep"><Image src={now.photo.src} alt={now.photo.alt} fill sizes="150px" className="object-cover" /></span>
                      <span className="mt-1 block text-[0.78rem] text-ink-faint">From the archive</span>
                    </Link>
                  )}
                </div>
                <p className="mt-2 text-[0.92rem] leading-snug text-ink-soft sm:hidden">{show.real}</p>
                <p className="mt-1 text-[0.78rem] leading-snug text-ink-faint sm:hidden">Guessed: {show.guess}. <Link href={`/museum#y${now.year}`} className="text-blossom-ink underline underline-offset-2">Read the record</Link></p>
                <div className="mt-3 flex items-center gap-2 sm:gap-3">
                  <button type="button" aria-label="The year before" disabled={i === 0} onClick={() => go(i - 1)} className="h-11 w-11 shrink-0 rounded-full border border-ink/25 text-[1.2rem] text-ink transition-colors duration-300 hover:border-ink disabled:opacity-35">←</button>
                  <button type="button" aria-label="The year after" disabled={i === years.length - 1} onClick={() => go(i + 1)} className="h-11 w-11 shrink-0 rounded-full border border-ink/25 text-[1.2rem] text-ink transition-colors duration-300 hover:border-ink disabled:opacity-35">→</button>
                  <input type="range" min={0} max={years.length - 1} value={i} onChange={(e) => go(Number(e.target.value))} aria-label="Festival year" aria-valuetext={`${now.year}. ${now.title}`} className="h-11 min-w-0 flex-1 accent-[var(--color-blossom-deep)]" />
                  <button type="button" disabled={!ready} onClick={() => { if (!playing && i >= years.length - 1) setI(0); setPlaying(!playing); }} className="label shrink-0 rounded-full bg-ink px-5 py-3.5 text-paper disabled:opacity-40">{playing ? "Pause" : "Play"}</button>
                </div>
                <p className="mt-2 text-[0.8rem] text-ink-faint">A reconstruction, not a photograph. {failed ? "The 3D view could not start in this browser, so this is a still picture." : "Drag to look around."}</p>
              </div>
            </div>
          </section>

          <Step id="houses">
            <h2 className="display text-[2rem] leading-tight">After the war, houses</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-ink-soft">The last festival was in 1941. In the 1950s and 1960s the orchards came out, field by field.</p>
          </Step>
          <Step id="now">
            <h2 className="display text-[2rem] leading-tight">What is left</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-ink-soft">The city&rsquo;s Heritage Orchard still flowers, and since 2013 it has had a festival of its own.</p>
            <Link href="/orchards/valley" className="label mt-5 inline-block text-blossom-ink underline underline-offset-4">Explore the 3D valley</Link>
          </Step>
        </div>
      </div>

      <section id="rooms" aria-label="Rooms of the museum" className="relative bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">Go in</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 lg:grid-cols-4">
            {rooms.map(([href, name, line, src]) => (
              <li key={href}>
                <Link href={href} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-paper-deep"><Image src={src} alt="" fill sizes="(min-width: 1024px) 300px, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" /></span>
                  <span className="display mt-3 block text-[1.3rem] leading-tight group-hover:text-blossom-ink">{name}</span>
                  <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft">{line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/museum" className="label inline-block rounded-full bg-ink px-6 py-3.5 text-paper transition-colors duration-300 hover:bg-blossom-ink">Enter the museum</Link>
            <Link href="/orchards/valley" className="label link py-1 text-ink">The 3D valley</Link>
            <Link href="/film" className="label link py-1 text-ink">The film</Link>
            <Link href="/library" className="label link py-1 text-ink">The library</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
