"use client";

import { useEffect, useState } from "react";

type Mark = { year: number; held: boolean; eraStart: boolean };

/**
 * A small map of the whole timeline that stays beside it while you scroll:
 * one tick per year, with the year you are reading picked out.
 *
 * It is a pointer-only shortcut. Keyboard and screen-reader users already
 * have the era links above and the arrow keys, so this adds no tab stops.
 */
export function MiniTimeline({ marks }: { marks: Mark[] }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current: number | null = null;
      for (const m of marks) {
        const el = document.getElementById(`y${m.year}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = m.year;
        else break;
      }
      setNow(current ?? marks[0].year);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [marks]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-full mr-2 hidden w-24 xl:block 2xl:mr-10">
      <div className="pointer-events-auto sticky top-24 flex h-[calc(100vh-8rem)] max-h-[46rem] flex-col py-2">
        {marks.map((m) => {
          const active = m.year === now;
          const past = now !== null && m.year < now;
          const decade = m.year % 10 === 0;
          return (
            <a
              key={m.year}
              href={`#y${m.year}`}
              tabIndex={-1}
              title={m.held ? String(m.year) : `${m.year} · records wanted`}
              className={`group flex min-h-0 flex-1 items-center justify-end gap-2 ${m.eraStart && m.year !== marks[0].year ? "mt-2" : ""}`}
            >
              <span
                className={`font-sans leading-none tabular-nums transition-all duration-300 ${
                  active
                    ? "text-[0.95rem] font-semibold text-blossom-ink"
                    : decade
                      ? "text-[0.68rem] text-ink-faint group-hover:text-ink"
                      : "text-[0.68rem] text-ink opacity-0 group-hover:opacity-100"
                }`}
              >
                {m.year}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  active
                    ? "w-7 bg-blossom-deep"
                    : `${decade ? "w-4" : "w-2.5"} group-hover:w-6 group-hover:bg-ink ${
                        past ? "bg-blossom-deep/70" : m.held ? "bg-ink-faint/60" : "bg-rule"
                      }`
                }`}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
