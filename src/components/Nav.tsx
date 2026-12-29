"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const ROOMS = [
  { id: "origins", label: "Origins" },
  { id: "blossoms", label: "Blossoms" },
  { id: "timeline", label: "Timeline" },
  { id: "people", label: "People" },
  { id: "archive", label: "Archive" },
  { id: "today", label: "Today" },
];

export function Nav() {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [still, setStill] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 80));

  useEffect(() => {
    const els = ROOMS.map((r) => document.getElementById(r.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Pick up a saved "pause motion" choice (the class is set before paint in layout.tsx).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(document.documentElement.classList.contains("still"));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const toggleStill = () => {
    const next = !still;
    setStill(next);
    document.documentElement.classList.toggle("still", next);
    try {
      localStorage.setItem("museum-still", next ? "1" : "0");
    } catch {}
  };

  const motionButton = (
    <button
      type="button"
      onClick={toggleStill}
      aria-pressed={still}
      title={still ? "Motion is paused" : "Pause petals and other motion"}
      className="label flex items-center gap-2 py-2 text-ink-soft transition-colors duration-300 hover:text-ink"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
        {still ? (
          <path d="M4.5 2.5v11l9-5.5z" fill="currentColor" />
        ) : (
          <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
        )}
      </svg>
      {still ? "Play motion" : "Pause motion"}
    </button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,backdrop-filter] duration-500 before:absolute before:inset-x-0 before:bottom-full before:h-40 before:transition-colors before:duration-500 ${
        solid || menu
          ? "bg-paper shadow-[0_1px_0_var(--color-rule)] before:bg-paper lg:bg-paper/90 lg:backdrop-blur-md"
          : "bg-transparent before:bg-transparent"
      }`}
    >
      <a href="#main" className="skip-link label">
        Skip to the museum
      </a>

      <nav aria-label="Galleries" className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Saratoga Blossom Festival virtual museum, back to the front page">
          <svg viewBox="-12 -12 24 24" aria-hidden className="h-5 w-5 transition-transform duration-700 group-hover:rotate-[72deg]">
            {[0, 72, 144, 216, 288].map((a) => (
              <path
                key={a}
                transform={`rotate(${a})`}
                d="M0,0 C-5,-3 -5.5,-10.5 0,-11 C5.5,-10.5 5,-3 0,0Z"
                fill="#f1a9b8"
                stroke="#c9607c"
                strokeWidth="0.5"
              />
            ))}
            <circle r="1.8" fill="#e3a03f" />
          </svg>
          <span className="whitespace-nowrap font-display text-[1.02rem] tracking-tight">
            Saratoga Blossom Festival
            <span className="ml-2 hidden text-ink-faint sm:inline">· Virtual Museum</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          <ul className="flex items-center gap-6">
            {ROOMS.map((r) => (
              <li key={r.id}>
                <a
                  href={`#${r.id}`}
                  aria-current={active === r.id ? "location" : undefined}
                  className={`label relative py-2 transition-colors duration-300 hover:text-ink ${
                    active === r.id ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {r.label}
                  {active === r.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blossom-deep"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
            <li>
              <a href="/orchards" className="label py-2 text-ink-soft transition-colors duration-300 hover:text-ink">
                Map
              </a>
            </li>
            <li>
              <a href="/library" className="label py-2 text-ink-soft transition-colors duration-300 hover:text-ink">
                Library
              </a>
            </li>
          </ul>
          <span aria-hidden className="h-4 w-px bg-rule" />
          {motionButton}
        </div>

        <button
          type="button"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu((m) => !m)}
          className="label -mr-2 flex h-11 items-center gap-2 px-2 text-ink xl:hidden"
        >
          {menu ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-full bg-ink transition-transform duration-300 ${menu ? "top-1.5 rotate-45" : "top-0.5"}`} />
            <span className={`absolute left-0 h-px w-full bg-ink transition-transform duration-300 ${menu ? "top-1.5 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden border-t border-rule xl:hidden"
          >
            <ul className="px-5 py-3 sm:px-8">
              {ROOMS.map((r) => (
                <li key={r.id}>
                  <a
                    href={`#${r.id}`}
                    onClick={() => setMenu(false)}
                    aria-current={active === r.id ? "location" : undefined}
                    className="flex items-center justify-between border-b border-rule py-3.5 font-display text-[1.35rem]"
                  >
                    {r.label}
                    {active === r.id && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-blossom-deep" />}
                  </a>
                </li>
              ))}
              <li>
                <a href="/orchards" className="flex items-center justify-between border-b border-rule py-3.5 font-display text-[1.35rem]">
                  Orchard Map
                </a>
              </li>
              <li>
                <a href="/library" className="flex items-center justify-between border-b border-rule py-3.5 font-display text-[1.35rem]">
                  Library
                </a>
              </li>
              <li className="py-2">{motionButton}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-blossom-deep"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
