"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Roll } from "@/content/types";

/** Expandable committee rolls transcribed from the printed programs. */
export function RollCall({ rolls }: { rolls: Roll[] }) {
  const [open, setOpen] = useState<string | null>(rolls[0]?.id ?? null);

  return (
    <div className="border-t border-ink/20">
      {rolls.map((r) => {
        const isOpen = open === r.id;
        const count = r.groups.reduce((n, g) => n + g.members.length, 0);
        return (
          <div key={r.id} className="border-b border-ink/20">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : r.id)}
              className="group flex w-full items-baseline gap-5 py-6 text-left"
            >
              <span className="display w-24 shrink-0 text-[2.2rem] tabular-nums text-blossom-ink sm:text-[2.8rem]">
                {r.year}
              </span>
              <span className="flex-1">
                <span className="display block text-[1.5rem] leading-tight sm:text-[1.8rem]">{r.title}</span>
                <span className="mt-1 block text-[0.98rem] text-ink-faint">{r.note}</span>
              </span>
              <span className="label hidden text-ink-faint sm:block">{count} names</span>
              <span
                aria-hidden
                className={`relative h-5 w-5 shrink-0 self-center transition-transform duration-500 ease-[var(--ease-bloom)] ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                <span className="absolute left-1/2 top-0 h-full w-px bg-ink" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="columns-1 gap-10 pb-10 sm:columns-2 sm:pl-[7.25rem] lg:columns-3">
                    {r.groups.map((g, i) => (
                      <motion.div
                        key={g.name}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.1 + Math.min(i, 12) * 0.03 }}
                        className="mb-6 break-inside-avoid"
                      >
                        <p className="label text-blossom-ink">{g.name}</p>
                        <p className="mt-1.5 text-[0.98rem] leading-relaxed text-ink-soft">
                          {g.members.join(" · ")}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                  <p className="pb-8 sm:pl-[7.25rem]">
                    <a href={`#program-${r.program}`} className="label link pb-0.5">
                      See the original pages →
                    </a>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
