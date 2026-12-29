"use client";

import { useEffect, useRef, useState } from "react";

type Mark = { year: number; held: boolean };

/**
 * The run of years that stays under the masthead while the timeline is on
 * screen. A pointer shortcut: keyboard and screen-reader users have the
 * period links above it and the arrow keys.
 */
export function YearStrip({ marks }: { marks: Mark[] }) {
  const [now, setNow] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setNow(Number(e.target.id.slice(1)));
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    for (const m of marks) {
      const el = document.getElementById(`y${m.year}`);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [marks]);

  // On a narrow screen the strip scrolls sideways: keep the current year in view.
  useEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>(`[data-year="${now}"]`);
    if (!box || !el) return;
    box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "auto" });
  }, [now]);

  return (
    <div className="years at-full" aria-hidden>
      <ol ref={list}>
        {marks.map((m) => (
          <li key={m.year}>
            <a
              href={`#y${m.year}`}
              tabIndex={-1}
              data-year={m.year}
              data-held={m.held}
              aria-current={m.year === now ? "true" : undefined}
              title={m.held ? String(m.year) : `${m.year}, not held`}
            >
              {m.year % 10 === 0 ? m.year : `’${String(m.year).slice(2)}`}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
