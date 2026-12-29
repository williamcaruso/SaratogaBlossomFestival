import type { Plate } from "@/components/Lightbox";
import { ORCHARD_SCANS, scanPlates } from "./orchard-scans";
import ORCHARDS from "./orchards.json";
import { ORIGIN } from "./origins";
import { PEOPLE } from "./people";
import { SCANS } from "./scans";
import { FESTIVALS } from "./timeline";
import type { Source } from "./types";

/** Where on the museum floor a source is used. */
export type Citation = { text: string; href: string };

export type LibraryItem = Source & {
  key: string;
  /** Sort key: the date of publication where we can tell, else the label. */
  sort: string;
  cited: Citation[];
};

const dateOf = (s: Source): string => {
  const hay = `${s.url ?? ""} ${s.scan ?? ""}`;
  const full = hay.match(/(19[0-4]\d)-(\d\d)(?:-(\d\d))?/);
  if (full) return `${full[1]}-${full[2]}-${full[3] ?? "00"}`;
  const year = s.label.match(/\b(1[89]\d\d)\b/);
  return year ? `${year[1]}-00-00` : "9999";
};

function build(): LibraryItem[] {
  const map = new Map<string, LibraryItem>();
  const add = (s: Source, c: Citation) => {
    const key = s.url ?? s.label;
    let item = map.get(key);
    if (!item) {
      item = { ...s, key, sort: dateOf(s), cited: [] };
      map.set(key, item);
    }
    if (!item.scan && s.scan) item.scan = s.scan;
    if (!item.cited.some((x) => x.href === c.href && x.text === c.text)) item.cited.push(c);
  };

  for (const s of ORIGIN.sources) add(s, { text: "Origins", href: "/museum#origins" });
  for (const f of FESTIVALS) for (const s of f.sources ?? []) add(s, { text: String(f.year), href: `/museum#y${f.year}` });
  for (const p of PEOPLE) for (const s of p.sources ?? []) add(s, { text: p.name, href: "/museum#people" });

  return [...map.values()].sort((a, b) => a.sort.localeCompare(b.sort) || a.label.localeCompare(b.label));
}

const ALL = build();

/** Sources we hold our own copy of. */
export const SAVED = ALL.filter((s) => s.scan && SCANS[s.scan]);
/** Sources we can only point to. */
export const LINKED = ALL.filter((s) => !(s.scan && SCANS[s.scan]) && s.url);
/** Sources with nowhere to point: programs in our own collection and the like. */
export const UNLINKED = ALL.filter((s) => !(s.scan && SCANS[s.scan]) && !s.url);

/* ---------- the orchard registry's sources ---------- */


export type RegistryItem = {
  key: string;
  label: string;
  url: string;
  sort: string;
  /** Every passage we cut from this page, then the page itself. Empty when we hold no copy. */
  plates: Plate[];
  cited: Citation[];
};

const slug = (name: string) => "orchard-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function buildRegistry(): RegistryItem[] {
  type Src = { label: string; url: string | null; scan?: string };
  const map = new Map<string, RegistryItem & { clips: Plate[]; pages: Plate[] }>();
  for (const e of ORCHARDS as { name: string; sources: Src[] }[]) {
    for (const s of e.sources) {
      if (!s.url) continue;
      let item = map.get(s.url);
      if (!item) {
        const year = s.label.match(/\b(1[89]\d\d|20\d\d)\b/);
        item = { key: s.url, label: s.label, url: s.url, sort: year ? year[1] : "9999", plates: [], cited: [], clips: [], pages: [] };
        map.set(s.url, item);
      }
      const c = { text: e.name, href: `/orchards#${slug(e.name)}` };
      if (!item.cited.some((x) => x.href === c.href)) item.cited.push(c);
      const scan = s.scan ? ORCHARD_SCANS[s.scan] : undefined;
      if (scan) {
        const p = scanPlates(scan, s.label, s.url);
        const page = p[p.length - 1];
        if (p.length > 1 && !item.clips.some((x) => x.src === p[0].src)) item.clips.push(p[0]);
        if (!item.pages.some((x) => x.src === page.src)) item.pages.push(page);
      }
    }
  }
  return [...map.values()]
    .map(({ clips, pages, ...item }) => ({ ...item, plates: [...clips, ...pages] }))
    .sort((a, b) => a.sort.localeCompare(b.sort) || a.label.localeCompare(b.label));
}

const REGISTRY = buildRegistry();
/** Registry sources we hold our own copy of. */
export const REGISTRY_SAVED = REGISTRY.filter((s) => s.plates.length > 0);
/** Registry sources we can only point to. */
export const REGISTRY_LINKED = REGISTRY.filter((s) => s.plates.length === 0);
