"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * The entrance. The branch and petals are passed in as server-rendered
 * children; this component only adds the scroll parallax and title entrance.
 */
export function Hero({ branch, petals }: { branch: ReactNode; petals: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const branchY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const line = (i: number) => ({
    initial: { y: "105%" },
    animate: { y: 0 },
    transition: { duration: 1.1, ease: EASE, delay: 0.25 + i * 0.12 },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[linear-gradient(180deg,#bfe0e6_0%,#dbecea_34%,#f3ecdc_72%,var(--color-paper)_100%)]"
    >
      <motion.div
        style={{ y: branchY }}
        className="pointer-events-none absolute -right-[38%] top-10 w-[175%] sm:-right-[12%] sm:top-6 sm:w-[112%] lg:-right-[2%] lg:top-2 lg:w-[86%]"
      >
        {branch}
      </motion.div>

      {petals}

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-[40svh] sm:px-8 sm:pb-14"
      >
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="label mb-6 flex items-center gap-3 text-ink-soft"
        >
          <span className="inline-block h-px w-10 bg-ink-soft/60" />
          A free virtual museum · Saratoga, California
        </motion.p>

        <h1 className="display text-[clamp(3rem,min(10vw,15svh),8.6rem)] text-ink">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span className="block" {...line(0)}>
              The Saratoga
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <motion.span className="block" {...line(1)}>
              <em className="font-[320] text-blossom-ink">Blossom</em> Festival
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.75 }}
            className="max-w-xl text-[1.2rem] leading-relaxed text-ink-soft"
          >
            Each spring, beginning in 1900, a foothill village invited the world to walk
            among its orchards in bloom. This is the story of that festival — who made
            it, what it looked like, and what remains.
            <a href="/story" className="label mt-5 flex w-fit items-center gap-2.5 text-blossom-ink transition-colors duration-300 hover:text-ink">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
              </svg>
              Watch the story · 5 min
            </a>
          </motion.div>

          <motion.a
            href="#origins"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="group label flex items-center gap-3 self-start text-ink sm:self-auto"
          >
            Enter the museum
            <span className="hidden text-ink-faint md:inline">· or press ↓</span>
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 transition-colors duration-500 group-hover:border-blossom-deep group-hover:bg-blossom-deep group-hover:text-paper">
              <svg viewBox="0 0 16 16" className="bob h-4 w-4" aria-hidden>
                <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
