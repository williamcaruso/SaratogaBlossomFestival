/**
 * Works out the mouth shapes for the film from the recorded voices:
 *   node --no-warnings --env-file=.env scripts/film-lips.mjs
 * Writes src/content/film-lips.json: for each spoken line, [seconds, shape] pairs.
 * Shapes: x closed, m lips pressed, a open, e wide, o round, f lip under teeth, l tongue up, s small.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { FILM } from "../src/content/film.ts";
const SHAPE = { a: "a", i: "e", e: "e", y: "e", o: "o", u: "o", w: "o", q: "o", m: "m", b: "m", p: "m", f: "f", v: "f", l: "l", t: "l", d: "l", n: "l", s: "s", z: "s", c: "s", j: "s", g: "s", k: "s", x: "s", r: "s", h: "s" };
const jobs = FILM.flatMap((s) => s.lines.map((l, i) => ({ id: `${s.id}-${i + 1}`, ...l }))).filter((l) => l.who !== "narrator"), out = {};
const run = async (j) => {
  const f = new FormData();
  f.set("file", new Blob([readFileSync(`public/film/${j.id}.mp3`)], { type: "audio/mpeg" }), "line.mp3"); f.set("text", j.say ?? j.text);
  const r = await fetch("https://api.elevenlabs.io/v1/forced-alignment", { method: "POST", headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY }, body: f });
  if (!r.ok) return console.log("FAILED", j.id, r.status, (await r.text()).slice(0, 200));
  const keys = []; let end = 0;
  for (const c of (await r.json()).characters) {
    const k = SHAPE[c.text.toLowerCase()];
    if (!k) continue;
    if (c.start - end > 0.12) keys.push([end + 0.04, "x"]);
    // A silent final e, and letters too quick to see, leave the mouth as it was.
    if (c.end - c.start > 0.015 && keys.at(-1)?.[1] !== k) keys.push([c.start, k]);
    end = c.end;
  }
  keys.push([end + 0.04, "x"]);
  out[j.id] = keys.map(([t, k]) => [Math.round(t * 100) / 100, k]);
  console.log(j.id, keys.length, "shapes, ends", end.toFixed(1));
};
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await run(jobs.shift()); }));
writeFileSync("src/content/film-lips.json", JSON.stringify(Object.fromEntries(Object.entries(out).sort())) + "\n");
