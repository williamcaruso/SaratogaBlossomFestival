"use client";

import { useEffect } from "react";

/**
 * Pauses the looping decorations (swaying blossoms, drifting petals) whenever
 * they are off screen, so a phone is not animating the whole page at once.
 * They pick up exactly where they left off when they scroll back into view.
 */
export function RestOffscreen() {
  useEffect(() => {
    const hosts = new Set<Element>();
    document.querySelectorAll(".sway").forEach((el) => hosts.add(el.closest("svg") ?? el));
    document.querySelectorAll(".petals, .float, .bob, .animate-ping").forEach((el) => hosts.add(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("resting", !e.isIntersecting);
      },
      { rootMargin: "80px 0px" },
    );
    hosts.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      hosts.forEach((el) => el.classList.remove("resting"));
    };
  }, []);
  return null;
}
