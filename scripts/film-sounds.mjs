/** Makes the music and background sounds for the short film: node --env-file=.env scripts/film-sounds.mjs */
import { existsSync, writeFileSync } from "node:fs";
const API = "https://api.elevenlabs.io/v1", headers = { "xi-api-key": process.env.ELEVENLABS_API_KEY, "content-type": "application/json" };
const want = [
  ["music", "/music?output_format=mp3_44100_96", { model_id: "music_v1", music_length_ms: 150000, force_instrumental: true, prompt: "Gentle, nostalgic instrumental for a small-town history film set about 1910. Solo upright parlor piano in a slow waltz, soft strings joining later. Warm, tender, hopeful, unhurried. No drums, no vocals. Quiet enough to sit under a speaking voice." }],
  ["crowd", "/sound-generation?output_format=mp3_44100_96", { text: "Large relaxed outdoor picnic crowd murmuring in a field, distant children, birdsong, no distinct words, no music", duration_seconds: 20, loop: true, prompt_influence: 0.5 }],
  ["rain", "/sound-generation?output_format=mp3_44100_96", { text: "Steady heavy spring rain falling on grass and an umbrella, outdoors, no thunder", duration_seconds: 15, loop: true, prompt_influence: 0.5 }],
  ["valley", "/sound-generation?output_format=mp3_44100_96", { text: "Quiet spring orchard in a valley, light breeze, soft birdsong, a few bees", duration_seconds: 20, loop: true, prompt_influence: 0.5 }],
];
await Promise.all(want.map(async ([id, path, body]) => {
  const out = `public/film/${id}.mp3`;
  if (existsSync(out)) return;
  let r = await fetch(API + path, { method: "POST", headers, body: JSON.stringify(body) });
  // Older sound models have no loop setting.
  if (!r.ok && body.loop) { const { loop: _, ...rest } = body; r = await fetch(API + path, { method: "POST", headers, body: JSON.stringify(rest) }); }
  if (!r.ok) return console.log("FAILED", id, r.status, (await r.text()).slice(0, 300));
  const b = Buffer.from(await r.arrayBuffer()); writeFileSync(out, b); console.log(id, (b.length / 12000).toFixed(1) + "s", (b.length / 1024 | 0) + " KB");
}));
