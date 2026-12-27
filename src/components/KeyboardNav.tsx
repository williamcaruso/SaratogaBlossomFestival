"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Walk the whole museum with the keyboard.
 *
 *   ↓  J  Space  PageDown   next stop
 *   ↑  K  Shift+Space  PageUp   previous stop
 *
 * A "stop" is a gallery, a timeline year, a program, or anything marked
 * data-stop. If the next stop is more than a screen away we move one
 * screen instead, so nothing long is ever skipped.
 */

const STOPS =
  'main > section, footer, [id^="era-"], li[id^="y"], [id^="program-"], #film, [data-stop]';
const OFFSET = 76; // clears the fixed header
const PAGE = 0.82; // fraction of the viewport to move when a stop is far away

export function KeyboardNav() {
  const goal = useRef<number | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [edge, setEdge] = useState<"top" | "middle" | "bottom">("top");

  const move = useCallback((dir: 1 | -1) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // Chain from where we are heading, so quick presses keep advancing.
    const from = goal.current ?? window.scrollY;
    const tops = Array.from(document.querySelectorAll<HTMLElement>(STOPS))
      .filter((el) => el.offsetParent !== null)
      .map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY - OFFSET))
      .map((y) => Math.max(0, Math.min(max, y)))
      .sort((a, b) => a - b);

    const page = window.innerHeight * PAGE;
    let target: number;
    if (dir === 1) {
      const next = tops.find((y) => y > from + 140) ?? max;
      target = Math.min(next, from + page);
    } else {
      const prev = [...tops].reverse().find((y) => y < from - 140) ?? 0;
      target = Math.max(prev, from - page);
    }
    target = Math.max(0, Math.min(max, target));
    if (Math.abs(target - window.scrollY) < 2) return;

    goal.current = target;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });

    if (settle.current) clearTimeout(settle.current);
    settle.current = setTimeout(() => (goal.current = null), 900);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      // Leave the keys alone inside the lightbox, form fields and the film player.
      if (document.querySelector('[role="dialog"]')) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(t.tagName))) return;

      let dir: 1 | -1 | 0 = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") dir = 1;
      else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") dir = -1;
      else if (e.key === " " && !(t && /^(BUTTON|A)$/.test(t.tagName))) dir = e.shiftKey ? -1 : 1;
      if (!dir) return;

      e.preventDefault();
      move(dir);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setEdge(window.scrollY < 40 ? "top" : window.scrollY > max - 40 ? "bottom" : "middle");
      });
    };
    // The user taking over with wheel or touch cancels any chained goal.
    const release = () => (goal.current = null);

    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
    };
  }, [move]);

  const btn =
    "flex h-9 w-9 items-center justify-center text-ink-soft transition-colors duration-300 hover:bg-blush hover:text-ink disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col overflow-hidden rounded-full border border-rule bg-paper/85 shadow-[0_8px_24px_-12px_rgba(43,34,29,0.4)] backdrop-blur-md md:flex">
      <button type="button" aria-label="Previous stop (up arrow)" title="Previous  ↑" disabled={edge === "top"} onClick={() => move(-1)} className={btn}>
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 rotate-180">
          <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
      <span className="mx-auto h-px w-5 bg-rule" />
      <button type="button" aria-label="Next stop (down arrow)" title="Next  ↓" disabled={edge === "bottom"} onClick={() => move(1)} className={btn}>
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
          <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
    </div>
  );
}
