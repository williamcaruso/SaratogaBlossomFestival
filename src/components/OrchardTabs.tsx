"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TABS = [
  ["/orchards", "Map & list"],
  ["/orchards/valley", "3D valley"],
  ["/orchards/fruit", "Fruit & labels"],
  ["/orchards/work", "The work"],
  ["/orchards/people", "The people"],
  ["/orchards/maps", "Old maps"],
] as const;

/** Sections that used to be on the one long page, for links made before it was split. */
const MOVED: Record<string, string> = {
  fruit: "/orchards/fruit",
  labels: "/orchards/fruit#labels",
  work: "/orchards/work",
  growers: "/orchards/people",
  maps: "/orchards/maps",
};

export function OrchardTabs() {
  const path = usePathname();
  useEffect(() => {
    const to = path === "/orchards" ? MOVED[window.location.hash.slice(1)] : undefined;
    if (to) window.location.replace(to);
  }, [path]);
  return (
    <nav aria-label="The Orchard Map" className="border-b border-rule">
      <ul className="mx-auto flex max-w-7xl gap-x-7 overflow-x-auto px-5 sm:px-8">
        {TABS.map(([href, name]) => {
          const on = path === href;
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`label block whitespace-nowrap border-b-2 py-4 transition-colors duration-300 ${on ? "border-blossom-deep text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}
              >
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
