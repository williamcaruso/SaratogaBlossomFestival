"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** A number that counts up once, the first time it is seen. */
export function Counter({
  to,
  from,
  duration = 1.8,
  format = true,
}: {
  to: number;
  from?: number;
  duration?: number;
  format?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const show = (v: number) => (format ? Math.round(v).toLocaleString("en-US") : String(Math.round(v)));

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = show(to);
      return;
    }
    const controls = animate(from ?? Math.max(0, to - Math.min(to, 60)), to, {
      duration,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => {
        el.textContent = show(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to, from, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {show(to)}
    </span>
  );
}
