"use client";

import { useEffect, useRef, useState } from "react";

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
  const [inView, setInView] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  // Keep the current year centred in the phone strip.
  useEffect(() => {
    const box = strip.current;
    const el = box?.querySelector<HTMLElement>(`[data-year="${now}"]`);
    if (!box || !el) return;
    const still = document.documentElement.classList.contains("still");
    box.scrollTo({
      left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2,
      behavior: still ? "auto" : "smooth",
    });
  }, [now, inView]);

  useEffect(() => {
    // Positions are measured once and again only when the page changes height,
    // so scrolling itself never asks the browser to lay the page out.
    let frame = 0;
    let tops: { year: number; top: number }[] = [];
    let rail: { top: number; bottom: number } | null = null;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      let current: number | null = null;
      for (const t of tops) {
        if (t.top - y <= vh * 0.45) current = t.year;
        else break;
      }
      setNow(current ?? marks[0].year);
      setInView(!!rail && rail.top - y < vh * 0.5 && rail.bottom - y > vh * 0.4);
    };
    const measure = () => {
      const y = window.scrollY;
      tops = [];
      for (const m of marks) {
        const el = document.getElementById(`y${m.year}`);
        if (el) tops.push({ year: m.year, top: el.getBoundingClientRect().top + y });
      }
      const r = document.querySelector(".timeline-rail")?.getBoundingClientRect();
      rail = r ? { top: r.top + y, bottom: r.bottom + y } : null;
      read();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [marks]);

  return (
    <>
      {/* Phones and tablets: the same map, laid along the top under the header. */}
      <div
        aria-hidden
        className={`fixed inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-40 border-b border-rule bg-paper transition-[transform,opacity] duration-500 ease-[var(--ease-bloom)] xl:hidden ${
          inView
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div
          ref={strip}
          className="no-scrollbar flex items-end gap-0 overflow-x-auto px-[45vw]"
        >
          {marks.map((m) => {
            const active = m.year === now;
            const past = now !== null && m.year < now;
            return (
              <a
                key={m.year}
                href={`#y${m.year}`}
                tabIndex={-1}
                data-year={m.year}
                className={`flex h-11 shrink-0 flex-col items-center justify-end gap-1 pb-1.5 font-sans tabular-nums transition-all duration-300 ${
                  m.eraStart && m.year !== marks[0].year ? "ml-3" : ""
                } ${active ? "w-14" : "w-9"}`}
              >
                <span
                  className={`leading-none transition-all duration-300 ${
                    active
                      ? "text-[1rem] font-semibold text-blossom-ink"
                      : m.held
                        ? "text-[0.7rem] text-ink-soft"
                        : "text-[0.7rem] text-ink-faint"
                  }`}
                >
                  {active ? m.year : `’${String(m.year).slice(2)}`}
                </span>
                <span
                  className={`block w-[2px] rounded-full transition-all duration-300 ${
                    active
                      ? "h-3 bg-blossom-deep"
                      : past
                        ? "h-1.5 bg-blossom-deep/70"
                        : m.held
                          ? "h-1.5 bg-ink-faint/60"
                          : "h-1.5 bg-rule"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-full mr-2 hidden w-24 xl:block 2xl:mr-10"
      >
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
                          past
                            ? "bg-blossom-deep/70"
                            : m.held
                              ? "bg-ink-faint/60"
                              : "bg-rule"
                        }`
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
