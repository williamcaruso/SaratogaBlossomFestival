"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** The vertical line of the timeline, which fills with color as you scroll. */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 });
  // Height rather than a scale transform: a 1px layer this tall rasterises badly when transformed.
  const height = useTransform(smooth, (v) => `${Math.max(0, Math.min(1, v)) * 100}%`);

  return (
    <div ref={ref} className="timeline-rail relative">
      <motion.div
        aria-hidden
        style={{ height }}
        className="absolute left-[13px] top-0 w-px bg-blossom-deep md:left-[calc(9rem+1.25rem)]"
      />
      {children}
    </div>
  );
}
