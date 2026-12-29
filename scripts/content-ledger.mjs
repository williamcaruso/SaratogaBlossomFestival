// Writes CONTENT_LEDGER.md and content-ledger.json: every claim, figure, quote, name list and source
// on the site, with where it lives. Run: node scripts/content-ledger.mjs
import { register } from "node:module";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
register("./ledger-hooks.mjs", import.meta.url);

const C = "src/content/";
const mods = {
  "origins.ts": ["ORIGIN", "STATS", "DAY_1902"],
  "blossoms.ts": ["BLOSSOMS"],
  "timeline.ts": ["ERAS", "FESTIVALS", "AFTER"],
  "people.ts": ["PEOPLE"],
  "rolls.ts": ["ROLLS"],
  "archive.ts": ["PHOTOS", "PROGRAMS", "FILMS"],
  "wanted.ts": ["HELD", "ELSEWHERE", "WANTED"],
  "today.ts": ["TODAY", "ORCHARD_URL", "ORCHARD_PHOTOS", "LINKS", "CREDITS"],
  "story.ts": ["STORY"],
  "maps.ts": ["MAPS"],
  "scans.ts": ["SCANS"],
  "site.ts": ["SITE"],
  "overlays.ts": ["OVERLAYS"],
};
const rows = []; // {id, file, line, path, kind, text}
const srcCache = {};
const lineOf = (file, text) => {
  const src = (srcCache[file] ??= readFileSync(file, "utf8"));
  const probe = String(text).slice(0, 48);
  let i = src.indexOf(probe);
  if (i < 0) i = src.indexOf(probe.replace(/"/g, '\\"').slice(0, 30));
  return i < 0 ? 0 : src.slice(0, i).split("\n").length;
};
const SKIP = /^(src|w|h|id|scan|program|photo|photos|corners|parts|window|species|kind|fx|audio|poster|file|href|mp4|webm|vtt)$/;
const label = (o, k) => (o && typeof o === "object" && !Array.isArray(o) ? (o.year ?? o.name ?? o.id ?? o.title ?? o.label ?? k) : k);
function walk(v, file, path) {
  if (v == null) return;
  if (typeof v === "string") {
    if (!v.trim()) return;
    const key = path.split(".").pop().replace(/\[\d+\]$/, "");
    if (SKIP.test(key) || /^\/(archive|story|vendor)\//.test(v)) return;
    rows.push({ file, line: lineOf(file, v), path, kind: /^https?:/.test(v) ? "url" : "text", text: v });
  } else if (typeof v === "number") {
    const key = path.split(".").pop();
    if (/^(year|from|to|value|acres)$/.test(key) || /HELD/.test(path)) rows.push({ file, line: 0, path, kind: "figure", text: String(v) });
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, file, `${path}[${label(x, i)}]`));
  else if (typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, file, `${path}.${k}`);
}
for (const [f, names] of Object.entries(mods)) {
  const m = await import(new URL("../" + C + f, import.meta.url));
  for (const n of names) walk(m[n], C + f, n);
}
// The registry, straight from its JSON.
const orch = JSON.parse(readFileSync(C + "orchards.json", "utf8"));
orch.forEach((o) => walk(o, C + "orchards.json", `[${o.name}]`));
const outlines = JSON.parse(readFileSync(C + "orchard-outlines.json", "utf8"));
for (const [n, o] of Object.entries(outlines)) rows.push({ file: C + "orchard-outlines.json", line: 0, path: `[${n}]`, kind: "text", text: `outline traced from the ${o.map} map, parcel lettered “${o.label}”` });

// Copy written directly in components and pages.
const jsx = [];
const tsx = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? tsx(`${d}/${e.name}`) : e.name.endsWith(".tsx") ? [`${d}/${e.name}`] : []));
for (const f of [...tsx("src/components"), ...tsx("src/app")]) {
  readFileSync(f, "utf8").split("\n").forEach((ln, i) => {
    const t = ln.trim();
    const isText = /^[A-Z“‘0-9][^=;{}()]*[a-z.,:;?!”’]/.test(t) && !/^(import|export|const|let|return|function|type|if|for)\b/.test(t) && t.split(" ").length >= 2;
    const attr = [...t.matchAll(/(?:aria-label|title|alt|placeholder)="([^"]{8,})"/g)].map((m) => m[1]);
    const inline = [...t.matchAll(/>([^<>{}]{12,})</g)].map((m) => m[1].trim()).filter((s) => /[a-z] [a-z]/i.test(s));
    for (const s of new Set([...(isText ? [t.replace(/<[^>]+>/g, "").replace(/\{" "\}/g, " ")] : []), ...inline, ...attr])) if (s) jsx.push({ file: f, line: i + 1, text: s });
  });
}

rows.forEach((r, i) => (r.id = "L" + String(i + 1).padStart(5, "0")));
const texts = rows.filter((r) => r.kind === "text");
const quotes = texts.flatMap((r) => [...r.text.matchAll(/“([^”]{3,})”/g)].map((m) => ({ ...r, q: m[1] })));
const figs = texts.flatMap((r) => [...r.text.matchAll(/(\$\d[\d,.]*|\b\d[\d,]*(?:\.\d+)?(?:¢|%)?|\b(?:forty|fifty|twenty|thirty|sixty|hundred|thousand|million|billion)[a-z-]*\b)/gi)].map((m) => ({ ...r, n: m[1], ctx: r.text.slice(Math.max(0, m.index - 45), m.index + m[1].length + 45).replace(/\n/g, " ") })));
const sources = [];
const seen = new Set();
for (const [f, names] of Object.entries(mods)) { const m = await import(new URL("../" + C + f, import.meta.url)); for (const n of names) srcWalk(m[n], C + f, n); }
orch.forEach((o) => srcWalk(o, C + "orchards.json", `[${o.name}]`));
function srcWalk(v, file, path) {
  if (!v || typeof v !== "object") return;
  if (Array.isArray(v)) return v.forEach((x, i) => srcWalk(x, file, `${path}[${label(x, i)}]`));
  if (typeof v.label === "string" && (v.url !== undefined || v.scan !== undefined || /sources/i.test(path))) sources.push({ file, path, label: v.label, url: v.url ?? "", scan: v.scan ?? "" });
  for (const [k, x] of Object.entries(v)) srcWalk(x, file, `${path}.${k}`);
}
const uniqSources = new Map();
for (const s of sources) { const k = s.label + "|" + s.url; (uniqSources.get(k) ?? uniqSources.set(k, { ...s, uses: [] }).get(k)).uses.push(`${s.file} › ${s.path}`); }

const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
const byFile = {};
for (const r of rows) (byFile[r.file] ??= []).push(r);
let md = `# Content ledger

Generated by \`node scripts/content-ledger.mjs\` from the content modules on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand.
Every row must still be on the site, unchanged in substance, after the redesign. \`content-ledger.json\` holds the same rows for scripted checking.

| What | Count |
|---|---|
| Text and figure entries in content modules | ${rows.length} |
| Period quotations (text inside “ ”) | ${quotes.length} |
| Figures (dates, sums, counts) found in text | ${figs.length} |
| Distinct sources (label + link) | ${uniqSources.size} |
| Source citations in all | ${sources.length} |
| Roll-call names | ${rows.filter((r) => r.file.endsWith("rolls.ts") && /members/.test(r.path)).length} |
| Registry orchards | ${orch.length} |
| Strings written directly in components and pages | ${jsx.length} |

## 1. Entries by file

`;
for (const [f, rs] of Object.entries(byFile)) {
  md += `### ${f} (${rs.length})\n\n| ID | Line | Where | Text |\n|---|---|---|---|\n`;
  for (const r of rs) md += `| ${r.id} | ${r.line || ""} | ${esc(r.path)} | ${esc(r.text)} |\n`;
  md += "\n";
}
md += `## 2. Quotations\n\nVerbatim. These may not be reworded.\n\n| Entry | Where | Quotation |\n|---|---|---|\n`;
for (const q of quotes) md += `| ${q.id} | ${esc(q.file.replace(C, ""))} › ${esc(q.path)} | “${esc(q.q)}” |\n`;
md += `\n## 3. Figures in text\n\n| Entry | Where | Figure | Context |\n|---|---|---|---|\n`;
for (const g of figs) md += `| ${g.id} | ${esc(g.file.replace(C, ""))} › ${esc(g.path)} | ${esc(g.n)} | …${esc(g.ctx)}… |\n`;
md += `\n## 4. Sources\n\n| Source | Link | Saved copy key | Cited |\n|---|---|---|---|\n`;
for (const s of uniqSources.values()) md += `| ${esc(s.label)} | ${s.url} | ${s.scan} | ${s.uses.length}× (first: ${esc(s.uses[0])}) |\n`;
md += `\n## 5. Copy written in components and pages\n\nHeadings, intros, labels and notes that live in the code, not the content modules. Framing copy here may be rewritten in Phase 2; any fact in it must survive.\n\n| File:line | Text |\n|---|---|\n`;
for (const j of jsx) md += `| ${j.file}:${j.line} | ${esc(j.text)} |\n`;
writeFileSync("CONTENT_LEDGER.md", md);
writeFileSync("content-ledger.json", JSON.stringify({ rows, quotes: quotes.map(({ id, q }) => ({ id, q })), figures: figs.map(({ id, n, ctx }) => ({ id, n, ctx })), sources: [...uniqSources.values()], jsx }, null, 1));
console.log({ rows: rows.length, quotes: quotes.length, figs: figs.length, sources: uniqSources.size, cites: sources.length, jsx: jsx.length, perFile: Object.fromEntries(Object.entries(byFile).map(([k, v]) => [k.replace(C, ""), v.length])) });
