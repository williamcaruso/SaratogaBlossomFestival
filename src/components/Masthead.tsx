"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const PARTS = [
  { href: "#origins", label: "Origins" },
  { href: "#blossoms", label: "Blossoms" },
  { href: "#timeline", label: "Year by year" },
  { href: "#people", label: "People" },
  { href: "#archive", label: "Collection" },
  { href: "#today", label: "Today" },
];
const PAGES = [
  { href: "/story", label: "Story" },
  { href: "/orchards", label: "Orchard map" },
  { href: "/library", label: "Sources" },
];

/** The running head. The links are plain anchors and work without scripts. */
export function Masthead() {
  const [here, setHere] = useState<string | null>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const els = PARTS.map((p) => document.getElementById(p.href.slice(1))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = () => {
    if (menu.current) menu.current.open = false;
  };

  const links = (
    <ul>
      {PARTS.map((p) => (
        <li key={p.href}>
          <a href={p.href} aria-current={here === p.href ? "true" : undefined} onClick={close}>
            {p.label}
          </a>
        </li>
      ))}
      {PAGES.map((p) => (
        <li key={p.href}>
          <Link href={p.href}>{p.label}</Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="masthead">
      <a href="#main" className="skip-link">
        Skip to the text
      </a>
      <div className="masthead-row">
        <a href="#top" className="masthead-title">
          Saratoga Blossom Festival
        </a>
        <nav className="row" aria-label="Contents">
          {links}
        </nav>
        <details ref={menu}>
          <summary>Contents</summary>
          <nav aria-label="Contents">{links}</nav>
        </details>
      </div>
    </header>
  );
}
