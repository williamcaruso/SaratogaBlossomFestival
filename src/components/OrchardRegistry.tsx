"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ORCHARD_SCANS, scanPlates } from "@/content/orchard-scans";
import { Zoomable } from "./Lightbox";

export type OrchardEntry = {
  name: string;
  /** "landowner": named on the 1914 owners’ map only; what was grown is not known. */
  kind?: "landowner";
  owners: string[];
  where: string;
  placed: "mapped" | "approximate" | "unknown";
  acres: number | null;
  crops: string[];
  cats: string[];
  years: string | null;
  notes: string;
  sources: { label: string; url: string | null; quote: string | null; scan?: string }[];
  pin?: { lon: number; lat: number; basis: string };
  pictures?: { src: string; w: number; h: number; alt: string; caption: string; credit: string; url: string | null }[];
};

/** A stable anchor for an entry, shared by the registry and the map. */
export const orchardSlug = (name: string) =>
  "orchard-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** How many rows to show before "Show all". */
const FIRST = 16;

const PLACED = {
  mapped: "Found on a period map",
  approximate: "Location approximate",
  unknown: "Location not yet known",
} as const;

/** The registry of orchards, with a filter by fruit and a search by name or family. */
export function OrchardRegistry({ entries, fruits }: { entries: OrchardEntry[]; fruits: string[] }) {
  const [fruit, setFruit] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [lit, setLit] = useState<{ name: string } | null>(null);
  const [all, setAll] = useState(false);
  const [mapped, setMapped] = useState(false);
  const [pictured, setPictured] = useState(false);
  const [land, setLand] = useState(true);

  // The map, or a link from another page, asks for an entry by name: clear the filters so it is listed.
  useEffect(() => {
    const clear = () => {
      setQ("");
      setMapped(false);
      setPictured(false);
      setLand(true);
    };
    const open = (e: Event) => {
      clear();
      setFruit(null);
      setAll(true);
      setLit({ name: (e as CustomEvent<string>).detail });
    };
    window.addEventListener("orchard:open", open);
    // Arriving with an entry's anchor in the address opens it; with ?fruit= shows who grew it.
    const arrive = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const wanted = hash.startsWith("orchard-") ? entries.find((x) => orchardSlug(x.name) === hash) : undefined;
      if (wanted) return window.dispatchEvent(new CustomEvent("orchard:open", { detail: wanted.name }));
      const only = new URLSearchParams(window.location.search).get("fruit");
      if (only && fruits.includes(only)) setFruit(only);
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    return () => {
      window.removeEventListener("orchard:open", open);
      window.removeEventListener("hashchange", arrive);
    };
  }, [entries, fruits]);

  // Once it is listed, open it and go to it.
  useEffect(() => {
    const el = lit && document.getElementById(orchardSlug(lit.name));
    if (!el) return;
    el.querySelectorAll("details").forEach((d) => d.setAttribute("open", ""));
    el.scrollIntoView({ block: "start", behavior: "instant" });
    el.querySelector<HTMLElement>("summary")?.focus({ preventScroll: true });
  }, [lit]);

  // Entries with pictures first, then the rest, then the landowners.
  const ordered = useMemo(() => {
    const rank = (e: OrchardEntry) => (e.kind === "landowner" ? 2 : e.pictures?.length ? 0 : 1);
    return [...entries].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  }, [entries]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ordered.filter(
      (e) =>
        (!fruit || e.cats.includes(fruit)) &&
        (!mapped || !!e.pin) &&
        (!pictured || !!e.pictures?.length) &&
        (land || e.kind !== "landowner") &&
        (!needle || `${e.name} ${e.owners.join(" ")} ${e.where}`.toLowerCase().includes(needle)),
    );
  }, [ordered, fruit, q, mapped, pictured, land]);

  const chip = (on: boolean) =>
    `label shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 transition-colors duration-300 ${
      on ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink hover:text-ink"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter by fruit" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button type="button" aria-pressed={!fruit} onClick={() => setFruit(null)} className={chip(!fruit)}>
            All fruit
          </button>
          {fruits.map((f) => (
            <button key={f} type="button" aria-pressed={fruit === f} onClick={() => setFruit(fruit === f ? null : f)} className={chip(fruit === f)}>
              {f}
            </button>
          ))}
        </div>
        <label className="block lg:w-72">
          <span className="label text-ink-faint">Search a name or family</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="mt-1.5 w-full border-b border-ink/40 bg-transparent py-2 text-[1.05rem] outline-none placeholder:text-ink-faint focus:border-ink"
            placeholder="Cox, Glen Una, Pierce Road…"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
        <p aria-live="polite" className="label text-ink-faint">
          {shown.length} of {entries.length} entries
        </p>
        <label className="flex cursor-pointer items-center gap-2.5 text-[0.98rem] text-ink-soft">
          <input type="checkbox" checked={mapped} onChange={(e) => setMapped(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          On the map
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-[0.98rem] text-ink-soft">
          <input type="checkbox" checked={pictured} onChange={(e) => setPictured(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          With a picture
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-[0.98rem] text-ink-soft">
          <input type="checkbox" checked={land} onChange={(e) => setLand(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Include 1914 landowners
        </label>
      </div>

      <ul className="mt-4 grid items-start gap-x-10 md:grid-cols-2">
        {shown.map((e, i) => (
          <li
            key={e.name}
            id={orchardSlug(e.name)}
            className={`scroll-mt-6 border-t transition-colors duration-700 ${!all && i >= FIRST ? "hidden" : ""} ${lit?.name === e.name ? "border-blossom-deep bg-blossom/10" : "border-rule"}`}
          >
            <details className="group/row">
              <summary className="flex min-h-[5.5rem] cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
                {e.pictures?.[0] && (
                  <Image src={e.pictures[0].src} width={e.pictures[0].w} height={e.pictures[0].h} alt="" sizes="64px" className="h-16 w-16 shrink-0 object-cover object-top" />
                )}
                <span className="min-w-0 flex-1">
                  <h3 className="display text-[1.2rem] leading-tight">{e.name}</h3>
                  <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft">
                    {[e.kind === "landowner" ? "Landowner" : null, e.acres ? `${e.acres} acres` : null, e.years, e.cats.slice(0, 3).join(", ")].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3 shrink-0 text-blossom-ink transition-transform duration-300 group-open/row:rotate-45 motion-reduce:transition-none">
                  <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </summary>
              <div className="pb-7">
            <dl className="mt-3 space-y-2 text-[1rem] leading-snug text-ink-soft">
              <div>
                <dt className="label inline text-ink-faint">Owners </dt>
                <dd className="inline">{e.owners.join("; ")}</dd>
              </div>
              <div>
                <dt className="label inline text-ink-faint">Grew </dt>
                <dd className="inline">{e.crops.length ? e.crops.join(", ") : "not recorded in the sources read"}</dd>
              </div>
              <div>
                <dt className="label inline text-ink-faint">Where </dt>
                <dd className="inline">
                  {e.where} <span className="text-ink-faint">({PLACED[e.placed]}.)</span>
                </dd>
              </div>
            </dl>
            {e.pictures && e.pictures.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {e.pictures.map((p, n) => (
                  <li key={p.src}>
                    <Zoomable plates={e.pictures!} start={n} label={`View larger: ${p.alt}`}>
                      <Image src={p.src} width={p.w} height={p.h} alt={p.alt} sizes="180px" className="photo h-28 w-auto border border-rule object-cover" />
                    </Zoomable>
                  </li>
                ))}
              </ul>
            )}
            {e.pin && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("orchard:show", { detail: e.name }))}
                className="label mt-3 inline-flex items-center gap-2 rounded-full border border-blossom-deep/60 px-3.5 py-2 text-blossom-ink transition-colors duration-300 hover:bg-blossom/15"
              >
                <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${e.kind === "landowner" ? "bg-[#f2c14e]" : "bg-[#e0557f]"}`} />
                Show on the map
              </button>
            )}
            <details className="mt-3 text-[0.95rem] leading-snug text-ink-soft">
              <summary className="label cursor-pointer text-ink hover:text-blossom-ink">
                Notes and {e.sources.length} {e.sources.length === 1 ? "source" : "sources"}
              </summary>
              {e.notes && <p className="mt-3">{e.notes}</p>}
              <ul className="mt-3 space-y-3">
                {e.sources.map((s, i) => (
                  <li key={i} className="border-l-2 border-blossom/50 pl-3">
                    {s.quote && <q className="block italic">{s.quote}</q>}
                    <span className="mt-1 block text-[0.86rem] text-ink-faint">
                      {s.url ? (
                        <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-blossom/60 underline-offset-2 hover:text-ink">
                          {s.label}
                        </a>
                      ) : (
                        s.label
                      )}
                      {s.scan && ORCHARD_SCANS[s.scan] && (
                        <Zoomable
                          plates={scanPlates(ORCHARD_SCANS[s.scan], s.label, s.url)}
                          label={`View our saved copy of ${s.label}`}
                          className="ml-1.5 !inline-flex items-center gap-1 align-baseline text-blossom-ink underline decoration-blossom/60 underline-offset-2 transition-colors hover:text-ink"
                        >
                          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                            <path d="M2 1h5.5L10 3.5V11H2z M7.5 1v2.5H10" fill="none" stroke="currentColor" strokeWidth="1" />
                          </svg>
                          saved copy
                        </Zoomable>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {!all && shown.length > FIRST && (
        <button type="button" onClick={() => setAll(true)} className="label mt-6 w-full rounded-full border border-blossom-deep/60 px-5 py-4 text-blossom-ink transition-colors duration-300 hover:bg-blossom/15 sm:w-auto">
          Show all {shown.length}
        </button>
      )}
      {shown.length === 0 && <p className="mt-6 text-ink-soft">Nothing matches. Try another fruit or a shorter search.</p>}
    </div>
  );
}
