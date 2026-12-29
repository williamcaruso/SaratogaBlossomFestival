"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Flips data-in="true" the first time the element scrolls into view.
 * Children opt in to an entrance with data-reveal (see globals.css), and
 * any SVG blossoms inside begin to open.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  margin = "0px 0px -12% 0px",
  id,
  stop,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  margin?: string;
  id?: string;
  /** Make this a stop for keyboard navigation. */
  stop?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    (window as unknown as { __museumReady?: boolean }).__museumReady = true;
    document.documentElement.classList.add("js");
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      // Show a block as soon as its top edge is on screen, whatever margin was asked for,
      // so nobody who jumps or scrolls quickly is left looking at an empty page.
      { rootMargin: "0px 0px -3% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, seen]);

  return (
    <Tag ref={ref} id={id} data-in={seen ? "true" : "false"} data-stop={stop ? "" : undefined} className={className}>
      {children}
    </Tag>
  );
}
