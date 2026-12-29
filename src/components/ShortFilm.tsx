"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CAST, FILM, type Shot } from "@/content/film";
import SECS from "@/content/film-audio.json";
import LIPS from "@/content/film-lips.json";
import { MOUTHS } from "@/content/film-mouths";
import type { Scene } from "./valley-scene";

const LEAD = 0.9, GAP = 0.5, TAIL = 0.8;
const say = (s: Shot, n: number) => (SECS as Record<string, number>)[`${s.id}-${n + 1}`] ?? Math.max(2.4, s.lines[n].text.split(/\s+/).length * 0.4);
/** The shape of the speaker's mouth a moment into a line, a touch early, as real lips are. */
const lipsAt = (s: Shot, n: number, t: number) => {
  const keys = (LIPS as unknown as Record<string, [number, string][]>)[`${s.id}-${n + 1}`] ?? [];
  let k = "x";
  for (const [at, shape] of keys) { if (at > t + 0.05) break; k = shape; }
  return MOUTHS[k] ?? MOUTHS.x;
};
/** When each line starts, and when the shot is over, in seconds. */
const PLAN = FILM.map((s) => {
  let t = s.scene ? LEAD + 0.7 : 0.5;
  const at = s.lines.map((_, n) => { const from = t; t += say(s, n) + GAP; return from; });
  return { at, end: t - GAP + (s.tail ?? TAIL) };
});
const SCENES = FILM.flatMap((s, i) => (s.scene ? [{ i, ...s.scene }] : []));
const MINUTES = Math.round(PLAN.reduce((a, p) => a + p.end, 0) / 60);

const btn = "label flex h-11 items-center justify-center gap-2 rounded-full border border-paper/40 bg-night/45 px-4 text-paper transition-colors duration-300 hover:border-blossom hover:bg-blossom hover:text-night disabled:opacity-40";

export function ShortFilm() {
  const host = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null), voice = useRef<HTMLAudioElement | null>(null);
  const clock = useRef({ i: 0, t: 0, line: -1, spoke: false });
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<"start" | "play" | "pause" | "end">("start");
  const [sound, setSound] = useState(true);
  const [i, setI] = useState(0), [line, setLine] = useState(-1);
  const shot = FILM[i], now = line >= 0 ? shot.lines[line] : null;
  const chapter = SCENES.findLastIndex((s) => s.i <= i);
  const soundOn = useRef(true), mixer = useRef<{ ctx: AudioContext; beds: Record<string, { el: HTMLAudioElement; gain: GainNode }> } | null>(null);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const { makeScene } = await import("./valley-scene");
        if (dead || !host.current) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("still");
        const open = FILM[0].cam;
        const s = await makeScene(host.current, { views: open.kind === "valley" ? [open.a] : [], places: [], onPlace: () => {}, progress: () => {}, small: window.matchMedia("(pointer: coarse), (max-width: 700px)").matches, still });
        if (dead) return s.dispose();
        scene.current = s;
        s.shot(FILM[0], PLAN[0].end);
        setReady(true);
        // For checking the pictures: /concept/film?review holds any shot at any moment.
        if (location.search === "?review") Object.assign(window, { __film: { shots: FILM, hold: (n: number, u: number, shape?: string) => { setMode("pause"); if (clock.current.i !== n || clock.current.line < 0) { s.shot(FILM[n], 1); setI(n); } const k = u < 0.5 ? 0 : FILM[n].lines.length - 1; setLine(k); clock.current = { i: n, t: u * PLAN[n].end, line: k, spoke: false }; s.along(u, FILM[n].lines[k].who, MOUTHS[shape ?? (u < 0.5 ? "a" : "e")]); } } });
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => { dead = true; voice.current?.pause(); scene.current?.dispose(); scene.current = null; };
  }, []);

  const cue = useCallback((n: number) => {
    voice.current?.pause();
    clock.current = { i: n, t: 0, line: -1, spoke: false };
    scene.current?.shot(FILM[n], PLAN[n].end);
    setI(n); setLine(-1);
    // Fetch the next voices ahead of time.
    for (const s of [FILM[n], FILM[n + 1]]) s?.lines.forEach((_, k) => void fetch(`/film/${s.id}-${k + 1}.mp3`).catch(() => {}));
  }, []);

  useEffect(() => {
    if (mode !== "play") return;
    let raf = 0, last = performance.now();
    const el = voice.current;
    if (el && clock.current.spoke && soundOn.current && !el.ended && el.currentTime > 0) void el.play().catch(() => {});
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const c = clock.current, s = FILM[c.i], p = PLAN[c.i], dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      // Wait for a voice that is still loading or still speaking.
      const speaking = c.line >= 0 && c.spoke && !!el && soundOn.current && !el.ended && !el.error, over = c.line >= 0 && c.t >= p.at[c.line] + say(s, c.line);
      if (!(speaking && (over || (el!.currentTime === 0 && c.t > p.at[c.line] + 0.05)))) c.t += dt;
      const next = c.line + 1;
      if (next < s.lines.length && c.t >= p.at[next]) {
        c.line = next; c.spoke = false; setLine(next);
        if (el && soundOn.current) { el.src = `/film/${s.id}-${next + 1}.mp3`; el.muted = false; c.spoke = true; el.play().catch(() => { c.spoke = false; }); }
      }
      const l = c.line >= 0 ? s.lines[c.line] : null, talking = !!l && l.who !== "narrator" && c.t < p.at[c.line] + say(s, c.line) - 0.1;
      scene.current?.along(c.t / p.end, talking ? l!.who : null, talking ? lipsAt(s, c.line, speaking && el ? el.currentTime : c.t - p.at[c.line]) : undefined);
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, c.t / p.end)})`;
      if (c.t >= p.end) { if (c.i < FILM.length - 1) cue(c.i + 1); else setMode("end"); }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el?.pause(); scene.current?.along(clock.current.t / PLAN[clock.current.i].end, null); };
  }, [mode, cue]);

  // Music all through, and the sound of the place underneath it. A mixer, because phones ignore an audio element's own volume.
  useEffect(() => {
    const m = mixer.current;
    if (!m) return;
    const playing = mode === "play" && sound, place = !shot.festival ? "valley" : shot.rain ? "rain" : "crowd";
    if (playing) void m.ctx.resume();
    for (const [id, { el, gain }] of Object.entries(m.beds)) {
      const level = !playing ? 0 : id === "music" ? 0.13 : id === place ? (id === "rain" ? 0.2 : 0.15) : 0;
      if (level) void el.play().catch(() => {});
      gain.gain.setTargetAtTime(level, m.ctx.currentTime, playing ? 0.7 : 0.15);
    }
    const t = setTimeout(() => { for (const { el, gain } of Object.values(m.beds)) if (gain.gain.value < 0.01) el.pause(); }, 3500);
    return () => clearTimeout(t);
  }, [mode, sound, shot]);
  useEffect(() => () => { const m = mixer.current; if (m) { Object.values(m.beds).forEach((b) => b.el.pause()); void m.ctx.close(); mixer.current = null; } }, []);

  const begin = (n = 0) => {
    if (!mixer.current && window.AudioContext) {
      const ctx = new AudioContext(), beds: Record<string, { el: HTMLAudioElement; gain: GainNode }> = {};
      for (const id of ["music", "valley", "rain", "crowd"]) {
        const el = new Audio(`/film/${id}.mp3`), gain = ctx.createGain();
        el.loop = true; el.preload = "auto"; gain.gain.value = 0;
        ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination);
        void el.play().catch(() => {});
        beds[id] = { el, gain };
      }
      mixer.current = { ctx, beds };
    }
    // Phones only allow sound that starts with a tap, so the player is woken here.
    if (!voice.current) { const a = new Audio(`/film/${FILM[0].id}-1.mp3`); a.preload = "auto"; a.muted = true; voice.current = a; void a.play().then(() => { if (a.muted) a.pause(); }).catch(() => {}); }
    cue(n); setMode("play");
  };
  const hop = useCallback((by: number) => { const k = Math.max(0, Math.min(SCENES.length - 1, chapter + by)); cue(SCENES[k].i); setMode((m) => (m === "end" ? "play" : m)); }, [chapter, cue]);
  const mute = () => { const on = !sound; soundOn.current = on; setSound(on); if (!on) { voice.current?.pause(); clock.current.spoke = false; } };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (mode === "start" || mode === "end" || (e.target as HTMLElement).closest("button, a")) { if (e.key === " " || e.key === "Enter" || mode === "start" || mode === "end") return; }
      if (e.key === " " || e.key === "k") { e.preventDefault(); setMode((m) => (m === "play" ? "pause" : "play")); }
      else if (e.key === "ArrowRight") hop(1);
      else if (e.key === "ArrowLeft") hop(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mode, hop]);

  const who = now && now.who !== "narrator" ? CAST[now.who] : null, running = mode === "play" || mode === "pause";
  return (
    <main id="main" tabIndex={-1} className="relative h-[100svh] overflow-hidden bg-night text-paper outline-none">
      <Image key={shot.still} src={shot.still} alt="" fill priority sizes="100vw" className={`object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`} />
      <div ref={host} role="img" aria-label={`A drawn 3D scene of Saratoga in ${shot.to ?? shot.year}.`} className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(31,25,22,0.5)_0%,rgba(31,25,22,0)_22%,rgba(31,25,22,0)_56%,rgba(31,25,22,0.86)_100%)]" />
      <div aria-hidden className={`pointer-events-none absolute inset-0 bg-night transition-opacity duration-1000 ${mode === "end" ? "opacity-80" : mode === "start" ? "opacity-45" : "opacity-0"}`} />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/concept" className={btn}>Back</Link>
        {running && <span className="text-[0.82rem] text-paper/80">Drawn scenes, not photographs</span>}
      </div>

      {running && shot.scene && (
        <div key={shot.id} className="film-title pointer-events-none absolute inset-x-0 top-[15%] z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="label text-paper">{shot.scene.when}</p>
          <h2 className="display mt-2 text-[clamp(2.1rem,6vw,4.6rem)] leading-[1] [text-shadow:0_2px_24px_rgba(31,25,22,0.55)]">{shot.scene.title}</h2>
        </div>
      )}

      {mode === "start" && (
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-5 pb-[9svh] sm:px-8">
          <h1 className="display text-[clamp(2.8rem,8vw,6.4rem)] leading-[0.96]">The Blossom Festival</h1>
          <p className="mt-5 max-w-xl text-[1.12rem] leading-relaxed text-paper/90">A short film, about {MINUTES} minutes. The people of the festival speak their own words, as they were printed at the time.</p>
          <div className="mt-5 flex items-center gap-3 text-[0.94rem] text-paper/85"><Image src="/archive/people/cunningham.jpg" alt="" width={44} height={52} className="h-[3.25rem] w-11 rounded-sm object-cover" /><p>Narrated in the part of Florence Cunningham,<br />Saratoga&rsquo;s historian. All voices are made by computer.</p></div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" disabled={!ready && !failed} onClick={() => begin()} className="label h-14 rounded-full bg-blossom px-8 text-night transition-colors duration-300 hover:bg-paper disabled:opacity-60">{ready || failed ? "Play the film" : "Setting the scene"}</button>
            <button type="button" aria-pressed={sound} onClick={mute} className={`${btn} h-14`}>{sound ? "Sound on" : "Sound off"}</button>
          </div>
        </div>
      )}

      {running && (
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-5 pb-4 sm:px-8 sm:pb-6">
          <div className="flex min-h-[8.5rem] flex-col justify-end" aria-live={sound ? "off" : "polite"}>
            {now && (
              <div key={`${shot.id}-${line}`} className="film-line flex max-w-4xl items-end gap-4">
                {who?.portrait && <Image src={who.portrait} alt="" width={96} height={120} className="hidden h-24 w-[4.8rem] shrink-0 rounded-sm object-cover sm:block" />}
                <div>
                  {who && <p className="mb-1.5 text-[0.92rem] text-blossom">{who.name}<span className="text-paper/75">, {who.role.toLowerCase()}</span></p>}
                  <p className={`text-[clamp(1.1rem,2.3vw,1.6rem)] leading-snug [text-shadow:0_1px_12px_rgba(31,25,22,0.8)] ${who ? "font-display" : ""}`}>{who ? `\u201c${now.text}\u201d` : now.text}</p>
                  {now.cite && <p className="mt-1.5 text-[0.82rem] text-paper/75">{now.cite}</p>}
                </div>
              </div>
            )}
          </div>
          <div aria-hidden className="mt-4 h-[3px] overflow-hidden rounded-full bg-paper/30 md:hidden"><div ref={bar} className="h-full origin-left scale-x-0 bg-blossom" /></div>
          <div className="mt-3 flex items-center gap-2 sm:gap-3 md:mt-4">
            <button type="button" aria-label="Scene before" disabled={chapter <= 0} onClick={() => hop(-1)} className={`${btn} w-11 !px-0 text-[1.1rem]`}>←</button>
            <button type="button" onClick={() => setMode(mode === "play" ? "pause" : "play")} className={`${btn} min-w-[5.6rem]`}>{mode === "play" ? "Pause" : "Play"}</button>
            <button type="button" aria-label="Next scene" disabled={chapter >= SCENES.length - 1} onClick={() => hop(1)} className={`${btn} w-11 !px-0 text-[1.1rem]`}>→</button>
            <ol aria-label="Scenes" className="hidden flex-1 gap-1 md:flex">
              {SCENES.map((s, n) => (
                <li key={s.i} className="flex-1"><button type="button" title={s.title} aria-label={`${s.when}. ${s.title}`} aria-current={n === chapter ? "step" : undefined} onClick={() => cue(s.i)} className="group block w-full py-4"><span className={`block h-[3px] overflow-hidden rounded-full transition-colors ${n < chapter ? "bg-blossom" : "bg-paper/35 group-hover:bg-paper/70"}`}>{n === chapter && <span className="block h-full w-1/2 bg-blossom" />}</span></button></li>
              ))}
            </ol>
            <span className="flex-1 md:hidden" />
            <button type="button" aria-pressed={sound} onClick={mute} className={btn}>{sound ? "Sound on" : "Sound off"}</button>
          </div>
        </div>
      )}

      {mode === "end" && (
        <div className="absolute inset-0 z-10 overflow-y-auto">
          <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
            <h2 className="display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">About this film</h2>
            <div className="mt-6 space-y-4 text-[1.04rem] leading-relaxed text-paper/90">
              <p>The narrator is played in the part of Florence Cunningham (1880 to 1965), who served on the 1912 committee and kept Saratoga&rsquo;s history. The words are the museum&rsquo;s, not hers.</p>
              <p>All the voices are made by computer. We have no recording of anyone in the film, and do not know how they sounded.</p>
              <p>Williams, David Bell, Kerr and Mrs. Bell say only what was printed in The Pacific and the Overland Monthly. Three dots mark a cut. Sarah Brown does not speak, because we have not found her words from that day.</p>
              <p>The scenes are drawn from maps, photographs and reports. Faces, clothes and where people stood are mostly guesses.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => begin()} className="label h-12 rounded-full bg-blossom px-6 text-night transition-colors hover:bg-paper">Play again</button>
              <Link href="/#people" className={`${btn} h-12`}>Meet the people</Link>
              <Link href="/concept#festival" className={`${btn} h-12`}>See every year</Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
