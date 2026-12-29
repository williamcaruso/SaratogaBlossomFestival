/**
 * Makes the voices for the short film. Run from the project folder:
 *   node --env-file=.env scripts/film-voices.mjs [shot id ...]
 * Lines that already have a file are left alone unless their shot is named.
 * Each file is then transcribed and compared with the script.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { FILM } from "../src/content/film.ts";

const VOICES = {
  narrator: "wGcFBfKz5yUQqhqr0mVy", // Maria Moody, in her eighties
  williams: "JC5CBXLZbkEMt52L9Raa", // Mark, a senior American
  bell: "im5axDIsx7ikheaMjLr7", // Toby
  kerr: "ugIEyVF4FK9teC09rv0D", // Tim
  mrsbell: "g12yXXabMWeFoLMzxPrF", // Julie
};
const API = "https://api.elevenlabs.io/v1", head = { "xi-api-key": process.env.ELEVENLABS_API_KEY };
const only = process.argv.slice(2), OUT = "public/film", LIST = "src/content/film-audio.json";
mkdirSync(OUT, { recursive: true });
const secs = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const plain = (t) => t.toLowerCase().replace(/mister/g, "mr").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const jobs = FILM.flatMap((s) => s.lines.map((l, i) => ({ id: `${s.id}-${i + 1}`, shot: s.id, ...l }))).filter((j) => (only.length ? only.includes(j.shot) : !existsSync(`${OUT}/${j.id}.mp3`)));
let used = 0;
const run = async (j) => {
  const text = j.say ?? j.text;
  const r = await fetch(`${API}/text-to-speech/${VOICES[j.who]}/with-timestamps?output_format=mp3_44100_96`, { method: "POST", headers: { ...head, "content-type": "application/json" }, body: JSON.stringify({ text, model_id: "eleven_v4", voice_settings: { stability: 0.5, similarity_boost: 0.8 } }) });
  if ((r.status === 409 || r.status === 429) && (j.tries = (j.tries ?? 0) + 1) < 6) { await new Promise((k) => setTimeout(k, 2500)); return run(j); }
  if (!r.ok) return console.log("FAILED", j.id, r.status, (await r.text()).slice(0, 200));
  used += text.length;
  const d = await r.json(), mp3 = Buffer.from(d.audio_base64, "base64");
  writeFileSync(`${OUT}/${j.id}.mp3`, mp3);
  secs[j.id] = Math.round((mp3.length * 8) / 96) / 1000;
  const f = new FormData();
  f.set("model_id", "scribe_v2"); f.set("language_code", "en"); f.set("file", new Blob([mp3], { type: "audio/mpeg" }), "line.mp3");
  const h = await fetch(`${API}/speech-to-text`, { method: "POST", headers: head, body: f });
  const heard = h.ok ? (await h.json()).text : `(could not check: ${h.status})`;
  console.log(plain(heard) === plain(text) ? "same " : "LOOK ", j.id, secs[j.id] + "s", plain(heard) === plain(text) ? "" : `\n   script: ${text}\n   heard:  ${heard}`);
};
// Three at a time, to stay inside the plan's limit.
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await run(jobs.shift()); }));
writeFileSync(LIST, JSON.stringify(Object.fromEntries(Object.entries(secs).sort()), null, 1) + "\n");
console.log(used, "characters;", Object.values(secs).reduce((a, b) => a + b, 0).toFixed(0), "seconds of speech in all");
