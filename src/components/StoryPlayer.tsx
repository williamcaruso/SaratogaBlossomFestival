"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { PHOTOS } from "@/content/archive";
import { STORY, STORY_AUDIO, type Beat, type Scene } from "@/content/story";
import { Birds, Bunting, Burst, Butterflies, Cars, CornerSprig, Count, Houses, Maypole, Notes, Rain, Rainbow, Storm, Sun, Ticket, Train, Tram, Wagon } from "./StoryFx";

function artOf(scene: Scene) {
  if (scene.art === "branch") return null;
  if ("photo" in scene.art) {
    const id = scene.art.photo;
    const p = PHOTOS.find((x) => x.id === id);
    return p ? { src: p.src, alt: p.alt, credit: p.credit ?? "" } : null;
  }
  return scene.art;
}

/** The moving picture for one line of narration. */
function BeatFx({ beat }: { beat: Beat }) {
  if (typeof beat === "object") {
    return "count" in beat ? <Count to={beat.count} label={beat.label} /> : <Ticket text={beat.ticket} small={beat.small} />;
  }
  switch (beat) {
    case "sun": return <Sun />;
    case "rain": return <Rain />;
    case "rainbow": return <Rainbow />;
    case "birds": return <Birds />;
    case "train": return <Train />;
    case "wagon": return <Wagon />;
    case "storm": return <Storm />;
    case "cars": return <Cars />;
    case "maypole": return <Maypole />;
    case "butterflies": return <Butterflies />;
    case "bunting": return <Bunting />;
    case "houses": return <Houses />;
    case "burst": return <Burst />;
  }
}

/** Reading time for a line when there is no recorded voice. */
const readMs = (line: string) => Math.max(2800, line.split(/\s+/).length * 400);

export function StoryPlayer({ branch, petals }: { branch: ReactNode; petals: ReactNode }) {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [voiceOn, setVoiceOn] = useState(STORY_AUDIO);
  const audio = useRef<HTMLAudioElement | null>(null);

  const scene = STORY[i];
  const art = artOf(scene);
  const beat = started && !done ? (scene.beats?.[j] ?? null) : null;

  const advance = useCallback(() => {
    const last = j >= STORY[i].lines.length - 1;
    if (!last) return setJ(j + 1);
    if (i < STORY.length - 1) {
      setI(i + 1);
      setJ(0);
    } else {
      setPlaying(false);
      setDone(true);
    }
  }, [i, j]);

  // Play the recorded line if there is one, otherwise time the caption; then move on.
  useEffect(() => {
    if (!playing) return;
    let live = true;
    const line = STORY[i].lines[j];
    const lastOfScene = j === STORY[i].lines.length - 1;
    const lead = j === 0 ? 1100 : 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const next = () => {
      if (!live) return;
      timer = setTimeout(() => live && advance(), lastOfScene ? 1400 : 350);
    };
    const silent = () => {
      timer = setTimeout(next, readMs(line));
    };

    if (STORY_AUDIO && voiceOn) {
      const el = audio.current ?? (audio.current = new Audio());
      el.src = `/story/audio/${STORY[i].id}-${j + 1}.mp3`;
      el.onended = next;
      el.onerror = () => live && silent();
      timer = setTimeout(() => live && void el.play().catch(() => live && silent()), lead);
    } else {
      timer = setTimeout(silent, lead);
    }
    return () => {
      live = false;
      if (timer) clearTimeout(timer);
      audio.current?.pause();
    };
  }, [playing, i, j, voiceOn, advance]);

  const begin = () => {
    setStarted(true);
    setDone(false);
    setI(0);
    setJ(0);
    setPlaying(true);
  };
  const go = useCallback((n: number) => {
    setDone(false);
    setI(Math.max(0, Math.min(STORY.length - 1, n)));
    setJ(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("button, a, select")) {
        if (e.key === " " || e.key === "Enter") return;
      }
      if (!started) return;
      if (e.key === " " || e.key === "k") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, i, go]);

  const btn =
    "label flex h-11 items-center gap-2 rounded-full border border-paper/35 px-4 text-paper transition-colors duration-300 hover:border-blossom hover:bg-blossom hover:text-night disabled:opacity-40 disabled:hover:border-paper/35 disabled:hover:bg-transparent disabled:hover:text-paper";

  return (
    <main className="story relative flex min-h-svh flex-col overflow-hidden bg-night text-paper">
      {/* The picture */}
      <AnimatePresence mode="sync">
        <motion.div
          key={scene.id}
          aria-hidden={!art}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {art ? (
            <>
              <Image src={art.src} alt={art.alt} fill sizes="100vw" preload={i === 1} className={`object-cover ${i % 2 ? "kenburns" : "kenburns-b"}`} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,25,22,0.55)_0%,rgba(31,25,22,0.25)_35%,rgba(31,25,22,0.92)_100%)]" />
              {started && scene.fx === "rain" && <Rain />}
              {started && scene.fx === "tram" && <Tram />}
              {started && scene.fx === "notes" && <Notes />}
              {beat && <BeatFx key={`${scene.id}-${j}`} beat={beat} />}
              {started && scene.sprig && <CornerSprig id={`sp-${scene.id}`} species={scene.sprig} />}
              <div className="opacity-60">{petals}</div>
            </>
          ) : (
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#2c3a40_0%,#3b2f2c_55%,#1f1916_100%)]">
              <div data-in="true" className="absolute -right-[8%] -top-[2%] w-[115%] max-w-[1500px] opacity-90 sm:w-[88%]">
                {branch}
              </div>
              {petals}
              {beat && <BeatFx key={`${scene.id}-${j}`} beat={beat} />}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="label flex items-center gap-2 text-paper/85 transition-colors hover:text-blossom">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
            <path d="M14 8H3M7.5 3.5 3 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          The museum
        </Link>
        <span className="label text-paper/75" aria-hidden={!started}>
          {started ? `Scene ${i + 1} of ${STORY.length}` : "The story"}
        </span>
      </div>

      {/* Words */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-end px-5 pb-6 sm:px-8">
        {!started ? (
          <div className="pb-[8svh]">
            <p className="label text-blossom">About five minutes{STORY_AUDIO ? " · narrated" : ""}</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,8vw,6rem)] leading-[0.95]">
              The Blossom Festival, <em className="text-blossom">in ten scenes</em>
            </h1>
            <p className="mt-6 max-w-xl text-[1.14rem] leading-relaxed text-paper/80">
              Forty-two springs in ten scenes, drawn from the museum&rsquo;s photographs and programs, with the words on screen.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={begin} className="label flex h-14 items-center gap-3 rounded-full bg-blossom px-8 text-night transition-colors duration-300 hover:bg-paper">
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                </svg>
                Begin the story
              </button>
              {STORY_AUDIO && (
                <button type="button" aria-pressed={voiceOn} onClick={() => setVoiceOn((v) => !v)} className={btn}>
                  {voiceOn ? "Voice on" : "Voice off"}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div key={scene.id} className="story-scene">
            <p className="label text-blossom">{scene.kicker}</p>
            <h1 className="display mt-3 text-[clamp(2.2rem,6vw,4.6rem)] leading-[1]">{scene.title}</h1>
            <div
              className="mt-6 min-h-[11.5rem] max-w-3xl space-y-3 sm:min-h-[10rem]"
              aria-live={STORY_AUDIO && voiceOn ? "off" : "polite"}
            >
              {scene.lines.slice(0, j + 1).map((line, k) => (
                <p
                  key={line}
                  className={`story-line text-[clamp(1.1rem,2.1vw,1.45rem)] leading-snug transition-colors duration-700 ${
                    k === j ? "text-paper" : "text-paper/60"
                  }`}
                >
                  {k === j
                    ? line.split(" ").map((w, n) => (
                        <span key={n}>
                          <span className="story-word" style={{ animationDelay: `${n * 70}ms` }}>
                            {w}
                          </span>{" "}
                        </span>
                      ))
                    : line}
                  {k === j && playing && !done && (
                    <span aria-hidden className="story-tick mt-2 block h-px origin-left bg-blossom/70" style={{ animationDuration: `${readMs(line)}ms` }} />
                  )}
                </p>
              ))}
            </div>
            {done && (
              <p className="mt-6 flex flex-wrap gap-3">
                <Link href="/#origins" className="label flex h-12 items-center rounded-full bg-blossom px-6 text-night transition-colors hover:bg-paper">
                  Walk through the museum
                </Link>
                <button type="button" onClick={begin} className={btn}>
                  Play again
                </button>
              </p>
            )}
            {art?.credit && <p className="mt-5 text-[0.82rem] text-paper/60">{art.credit}</p>}
          </div>
        )}
      </div>

      {/* Controls */}
      {started && (
        <div className="relative z-10 px-5 pb-6 sm:px-8">
          <ol className="mx-auto flex max-w-5xl gap-1.5" aria-label="Scenes">
            {STORY.map((s, n) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => go(n)}
                  aria-label={`Scene ${n + 1}: ${s.title}`}
                  aria-current={n === i ? "step" : undefined}
                  className="group block w-full py-3"
                >
                  <span className={`block h-[3px] rounded-full transition-colors duration-500 ${n < i ? "bg-blossom/70" : n === i ? "bg-blossom" : "bg-paper/25 group-hover:bg-paper/50"}`} />
                </button>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-1 flex max-w-5xl flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className={btn} aria-label="Previous scene">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                <path d="M10.5 3 5.5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => (done ? begin() : setPlaying((p) => !p))}
              className={`${btn} min-w-[7.5rem] justify-center`}
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                {playing ? <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /> : <path d="M4 2.5v11l9-5.5z" fill="currentColor" />}
              </svg>
              {playing ? "Pause" : done ? "Replay" : "Play"}
            </button>
            <button type="button" onClick={() => go(i + 1)} disabled={i === STORY.length - 1} className={btn} aria-label="Next scene">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                <path d="M5.5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            {STORY_AUDIO && (
              <button type="button" aria-pressed={voiceOn} onClick={() => setVoiceOn((v) => !v)} className={`${btn} ml-auto`}>
                {voiceOn ? "Voice on" : "Voice off"}
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
