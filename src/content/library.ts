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

  for (const s of ORIGIN.sources) add(s, { text: "Origins", href: "/#origins" });
  for (const f of FESTIVALS) for (const s of f.sources ?? []) add(s, { text: String(f.year), href: `/#y${f.year}` });
  for (const p of PEOPLE) for (const s of p.sources ?? []) add(s, { text: p.name, href: "/#people" });

  return [...map.values()].sort((a, b) => a.sort.localeCompare(b.sort) || a.label.localeCompare(b.label));
}

const ALL = build();

/** Sources we hold our own copy of. */
export const SAVED = ALL.filter((s) => s.scan && SCANS[s.scan]);
/** Sources we can only point to. */
export const LINKED = ALL.filter((s) => !(s.scan && SCANS[s.scan]) && s.url);
/** Sources with nowhere to point: programs in our own collection and the like. */
export const UNLINKED = ALL.filter((s) => !(s.scan && SCANS[s.scan]) && !s.url);
