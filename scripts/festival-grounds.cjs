/**
 * The four grounds of the Blossom Festival for the 3D scenes: old roads and creeks
 * round each, in metres east and south of its middle.
 * Run: node scripts/festival-grounds.cjs <folder of raw downloads, as for valley-3d.cjs>
 */
const fs = require("fs"), path = require("path"), RAW = process.argv[2];
const KX = 88640, KY = 110990, json = (f) => JSON.parse(fs.readFileSync(path.join(RAW, f)));
const SITES = {
  school: { lon: -122.0332, lat: 37.2556, R: 380, road: "BIG BASIN WAY", also: /^(OAK ST|[3-6](RD|TH) ST|SARATOGA LOS GATOS RD|ALOHA AVE|KOMINA AVE|LOMITA AVE)$/ },
  green: { lon: -122.0309, lat: 37.2587, R: 380, road: "SARATOGA AVE", also: /^(BIG BASIN WAY|OAK ST|PARK PL|OAK PL|SARATOGA LOS GATOS RD|SARATOGA SUNNYVALE RD|[3-4](RD|TH) ST)$/ },
  glen: { lon: -122.0293, lat: 37.2609, R: 380, road: "SARATOGA AVE", also: /^(SARATOGA SUNNYVALE RD|PARK PL|BIG BASIN WAY)$/ },
  knolls: { lon: -122.0087, lat: 37.2587, R: 380, road: "SAN MARCOS RD", also: /^(FRUITVALE AVE|ODD FELLOWS.*)$/ },
};
const roads = ["r0", "r2000", "r4000"].flatMap((f) => json(f + ".json").features), creeks = json("creek.json").features, out = {};
for (const [id, s] of Object.entries(SITES)) {
  const loc = (p) => p.map(([a, b]) => [Math.round((a - s.lon) * KX * 10) / 10, Math.round((s.lat - b) * KY * 10) / 10]);
  const near = (p) => p.some(([x, y]) => Math.hypot(x, y) < s.R + 60);
  const names = {}, main = [], also = [], seen = new Set();
  for (const r of roads) for (const q of r.geometry.paths) { const p = loc(q), n = r.attributes.FULLRDNAME, k = n + p[0] + p[p.length - 1]; if (!near(p) || seen.has(k)) continue; seen.add(k); names[n] = (names[n] || 0) + 1; if (n === s.road) main.push(p); else if (s.also.test(n)) also.push(p); }
  // Join the pieces of the main road end to end.
  const line = main.length ? main.shift().slice() : [];
  for (let go = true; go && main.length; ) { go = false; for (let i = 0; i < main.length; i++) { const p = main[i], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 14, A = line[0], B = line[line.length - 1], c = p[0], e = p[p.length - 1]; if (d(B, c)) line.push(...p.slice(1)); else if (d(B, e)) line.push(...p.slice(0, -1).reverse()); else if (d(A, e)) line.unshift(...p.slice(0, -1)); else if (d(A, c)) line.unshift(...p.slice(1).reverse()); else continue; main.splice(i, 1); go = true; break; } }
  const creek = creeks.flatMap((c) => c.geometry.paths.map(loc)).filter(near);
  out[id] = { lon: s.lon, lat: s.lat, road: line, roads: also, creek };
  console.log(id, "road", line.length, "left", main.length, "other", also.length, "creek", creek.length, Object.keys(names).join(", "));
}
fs.writeFileSync(path.join(__dirname, "../src/content/festival-grounds.json"), JSON.stringify(out) + "\n");
