"use client";

import { useCallback, useEffect, useRef } from "react";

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
const OFFSET = 104; // clears the masthead and the strip of years
const PAGE = 0.82; // fraction of the viewport to move when a stop is far away

export function KeyboardNav() {
  const goal = useRef<number | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);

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

    // The user taking over with wheel or touch cancels any chained goal.
    const release = () => (goal.current = null);

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
    };
  }, [move]);

  // No controls on screen: the keys are the whole interface.
  return null;
}
