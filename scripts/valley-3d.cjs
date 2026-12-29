/**
 * Data for the 3D valley: hills, creeks, roads, houses and trees, each with the
 * year it appears and goes. Reads the USGS sheets already in public/archive/maps,
 * and raw downloads (USGS elevation and hydrography, County of Santa Clara
 * building footprints and road centre lines) from the folder given.
 * Run: node scripts/valley-3d.cjs <folder of raw downloads>
 */
const sharp = require("sharp"), fs = require("fs"), path = require("path");
const RAW = process.argv[2], ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "public/archive/valley");
fs.mkdirSync(OUT, { recursive: true });
const houseMarks = require("./house-marks.cjs"), MARK = { 1895: { sat: 300, min: 0.55, drop: 0.66, ring: 0.5, paper: 225 } };
const [W0, S0, E0, N0] = [-122.1, 37.2, -121.97, 37.31];
const KX = 88640, KY = 110990, WM = (E0 - W0) * KX, HM = (N0 - S0) * KY;
const json = (f) => JSON.parse(fs.readFileSync(f));
/* A steady pseudo-random number for a place, so that every run gives the same valley. */
const rnd = (a, b, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647 / 13); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Y0 = 1750, enc = (y) => Math.max(0, Math.min(255, Math.round(y - Y0)));

(async () => {
  // Hills
  const GW = 521, GH = 551;
  const dem = await sharp(path.join(RAW, "dem.tif")).raw({ depth: "float" }).toBuffer({ resolveWithObject: true });
  const D = new Float32Array(dem.data.buffer, dem.data.byteOffset, dem.data.length / 4), DW = dem.info.width, DH = dem.info.height, DC = dem.info.channels;
  const elev = (lon, lat) => { const x = Math.min(DW - 1.001, Math.max(0, ((lon - W0) / (E0 - W0)) * DW - 0.5)), y = Math.min(DH - 1.001, Math.max(0, ((N0 - lat) / (N0 - S0)) * DH - 0.5)), i = x | 0, j = y | 0, u = x - i, v = y - j, g = (a, b) => D[(b * DW + a) * DC]; return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };
  const hs = new Uint16Array(GW * GH); let lo = 1e9, hi = -1e9;
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const e = elev(W0 + (i / (GW - 1)) * (E0 - W0), N0 - (j / (GH - 1)) * (N0 - S0)); lo = Math.min(lo, e); hi = Math.max(hi, e); hs[j * GW + i] = Math.round(Math.max(0, e) * 40); }
  console.log("elevation", lo.toFixed(1), hi.toFixed(1));
  const slope = (lon, lat) => { const d = 40; return Math.hypot(elev(lon + d / KX, lat) - elev(lon - d / KX, lat), elev(lon, lat + d / KY) - elev(lon, lat - d / KY)) / (2 * d); };

  // What each survey sheet shows, on a grid of about 11 metres: 1 orchard, 2 woods, 3 built up; and the houses it marks.
  const CW = 1040, CH = 1100, sv = json(path.join(ROOT, "src/content/overlays-survey.json"));
  const integ = (W, H, f) => { const I = new Float64Array((W + 1) * (H + 1)); for (let y = 0; y < H; y++) { let r = 0; for (let x = 0; x < W; x++) { r += f(x, y); I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + r; } } return I; };
  const box = (I, W, H, x, y, h) => { const a = Math.max(0, x - h), b = Math.max(0, y - h), c = Math.min(W, x + h + 1), d = Math.min(H, y + h + 1), K = W + 1; return (I[d * K + c] - I[b * K + c] - I[d * K + a] + I[b * K + a]) / ((c - a) * (d - b)); };
  const years = [1895, 1940, 1953, 1961, 1968, 1973, 1980], cover = {}, marks = {};
  await Promise.all(years.map(async (yr) => {
    const grid = new Uint8Array(CW * CH).fill(255), spots = [];
    const parts = await Promise.all(sv.find((o) => o.year === String(yr)).parts.map(async (p) => { const r = await sharp(path.join(ROOT, "public", p.src)).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { ...p, d: r.data, W: r.info.width, H: r.info.height }; }));
    for (const s of parts) {
      const { d, W, H, corners: [a, b, , c] } = s, big = /los-gatos|san-jose-west/.test(s.src);
      const ux = b[0] - a[0], uy = b[1] - a[1], vx = c[0] - a[0], vy = c[1] - a[1], det = ux * vy - uy * vx;
      const px = (lon, lat) => { const p = lon - a[0], q = lat - a[1]; return [((p * vy - q * vx) / det) * W, ((ux * q - uy * p) / det) * H]; };
      const ll = (x, y) => [a[0] + (ux * x) / W + (vx * y) / H, a[1] + (uy * x) / W + (vy * y) / H];
      if (yr >= 1953) {
        const g = new Float32Array(W * H);
        for (let i = 0; i < W * H; i++) { const r = d[3 * i], G = d[3 * i + 1], B = d[3 * i + 2]; g[i] = Math.max(0, G - B) * (r - G > 28 ? 0 : 1); }
        const min = yr < 1965 ? 9 : 3, wood = yr < 1965 ? 95 : 60;
        const df = (lx, ly) => integ(W, H, (x, y) => Math.abs(g[y * W + x] - g[Math.min(H - 1, y + ly) * W + Math.min(W - 1, x + lx)]));
        const sets = [[3, [6, 7], 11], [6, [12, 13], 16]].slice(0, big ? 2 : 1).map(([o, q, h]) => ({ h, hx: df(o, 0), hy: df(0, o), px: q.map((l) => df(l, 0)), py: q.map((l) => df(0, l)) }));
        const M = integ(W, H, (x, y) => g[y * W + x]);
        const T = integ(W, H, (x, y) => { const i = 3 * (y * W + x), r = d[i], G = d[i + 1], B = d[i + 2]; return Math.min(r, B) - G > (yr >= 1968 ? 9 : 18) || (r - G > (yr >= 1968 ? 18 : 35) && r > 190 && r - B > (yr >= 1968 ? 10 : 25) && Math.abs(G - B) < 50) ? 1 : 0; });
        for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
          const [fx, fy] = px(W0 + ((i + 0.5) / CW) * (E0 - W0), N0 - ((j + 0.5) / CH) * (N0 - S0)), x = fx | 0, y = fy | 0;
          if (fx < 0 || fy < 0 || x >= W || y >= H) continue;
          let k = 0;
          for (const q of sets) { const f = (I) => box(I, W, H, x, y, q.h), ax = f(q.hx), ay = f(q.hy), rx = Math.min(...q.px.map(f)) / ax, ry = Math.min(...q.py.map(f)) / ay; if (ax > min && ay > min && Math.max(rx, ry) < 0.93 && rx + ry < 1.6) k = 1; }
          if (!k) k = box(T, W, H, x, y, 9) > 0.45 ? 3 : box(M, W, H, x, y, 8) > wood * 0.62 ? 2 : 0;
          grid[j * CW + i] = k;
        }
      }
      const half = big ? await sharp(d, { raw: { width: W, height: H, channels: 3 } }).resize(W >> 1, H >> 1, { fit: "fill" }).raw().toBuffer() : d, q = big ? 2 : 1;
      for (const [x, y] of houseMarks(half, big ? W >> 1 : W, big ? H >> 1 : H, MARK[yr])) spots.push(ll((x + 0.5) * q, (y + 0.5) * q));
    }
    cover[yr] = grid; marks[yr] = spots; const n = [0, 0, 0, 0]; let no = 0; for (const v of grid) v === 255 ? no++ : n[v]++; console.log(yr, "houses marked", spots.length, "open/orchard/woods/built", n.map((v) => (v / grid.length).toFixed(3)).join(" "), "off sheet", (no / grid.length).toFixed(3));
  }));

  const LAST = json(path.join(ROOT, "src/content/orchards-today.json")).orchards;
  const inside = (ring, x, y) => { let on = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on; } return on; };
  const VINES = json(path.join(ROOT, "src/content/orchards-today.json")).vineyards, vine = (lon, lat) => VINES.some((r) => inside(r, lon, lat));
  const still = (lon, lat, old) => LAST.some((o) => (!old || o.old) && o.rings.some((r) => inside(r, lon, lat)) && !o.holes.some((r) => inside(r, lon, lat)));

  // The first survey on which each place is orchard, and the last; and the first on which it is built up.
  const cell = (lon, lat) => { const i = Math.floor(((lon - W0) / (E0 - W0)) * CW), j = Math.floor(((N0 - lat) / (N0 - S0)) * CH); return i < 0 || j < 0 || i >= CW || j >= CH ? -1 : j * CW + i; };
  const at = (yr, c) => (c < 0 ? 255 : cover[yr][c]);
  // Neighbours change together: a smooth, repeatable wobble within the gap between two surveys.
  const wob = (lon, lat, k) => { const x = ((lon - W0) * KX) / 230, y = ((lat - S0) * KY) / 230, i = Math.floor(x), j = Math.floor(y); return 0.75 * rnd(i, j, k) + 0.25 * rnd(Math.floor(x * 9), Math.floor(y * 9), k + 1); };
  const between = (a, b, t) => Math.round(a + 1 + t * (b - a - 1));

  // Planting: from the dated orchards of the registry nearest to each place.
  const reg = json(path.join(ROOT, "src/content/orchards.json")).filter((e) => e.pin && e.kind !== "landowner").map((e) => { const y = (e.years || "").match(/1[89]\d\d/g); return y && +y[0] < 1915 ? { lon: e.pin.lon, lat: e.pin.lat, from: +y[0], to: +y[y.length - 1], acres: e.acres || 10 } : null; }).filter(Boolean);
  const planted = (lon, lat) => { let n = 0, d = 0; for (const e of reg) { const r = Math.hypot((e.lon - lon) * KX, (e.lat - lat) * KY) + 150, w = 1 / r ** 3; n += w * e.from; d += w; } const y = n / d; return Math.round(Math.max(1868, Math.min(1925, y + (wob(lon, lat, 40) - 0.35) * 26))); };

  // Houses: today's outlines, each dated to the first survey with a house marked there, or built-up tint over it.
  const near = {}; for (const y of years) { const m = new Map(); for (const [lon, lat] of marks[y]) { const k = `${Math.floor(((lon - W0) * KX) / 60)},${Math.floor(((lat - S0) * KY) / 60)}`; (m.get(k) || m.set(k, []).get(k)).push([lon, lat]); } near[y] = m; }
  const marked = (y, lon, lat, r) => { const i = Math.floor(((lon - W0) * KX) / 60), j = Math.floor(((lat - S0) * KY) / 60); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (const [a, b] of near[y].get(`${i + p},${j + q}`) || []) if (Math.hypot((a - lon) * KX, (b - lat) * KY) < r) return true; return false; };
  // Lettering can pass for houses on the two old sheets, so a mark there counts only if a later sheet has a house by it.
  const settle = (y, later, r) => { marks[y] = marks[y].filter(([a, b]) => later.some((l) => marked(l, a, b, r))); const m = near[y]; m.clear(); for (const [lon, lat] of marks[y]) { const k = `${Math.floor(((lon - W0) * KX) / 60)},${Math.floor(((lat - S0) * KY) / 60)}`; (m.get(k) || m.set(k, []).get(k)).push([lon, lat]); } console.log(y, "houses confirmed", marks[y].length); };
  settle(1940, [1953], 40); settle(1895, [1940, 1953], 55);
  const steps = [1953, 1961, 1968, 1973, 1980], blds = [], tally = {};
  for (const f of fs.readdirSync(RAW).filter((x) => /^b\d+\.json$/.test(x))) for (const { attributes: t, geometry: g } of json(path.join(RAW, f)).features) {
    const r = g && g.rings && g.rings[0]; if (!r) continue;
    // The outline's own directions: the tightest rectangle round it.
    const P = r.map(([x, y]) => [(x - W0) * KX, (y - S0) * KY]); let best = null;
    for (let i = 0; i < P.length - 1; i++) { const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], l = Math.hypot(dx, dy); if (l < 1.5) continue; const c = dx / l, s = dy / l; let a = 1e9, b = -1e9, e = 1e9, h = -1e9; for (const [x, y] of P) { const u = x * c + y * s, v = -x * s + y * c; a = Math.min(a, u); b = Math.max(b, u); e = Math.min(e, v); h = Math.max(h, v); } const A = (b - a) * (h - e); if (!best || A < best.A) best = { A, w: b - a, d: h - e, c, s, u: (a + b) / 2, v: (e + h) / 2 }; }
    if (!best || best.A < 55) continue;
    let ar = 0; for (let i = 0; i < P.length - 1; i++) ar += P[i][0] * P[i + 1][1] - P[i + 1][0] * P[i][1]; const k = Math.sqrt(Math.min(1, Math.abs(ar) / 2 / best.A));
    const x = best.u * best.c - best.v * best.s, y = best.u * best.s + best.v * best.c, lon = W0 + x / KX, lat = S0 + y / KY, c = cell(lon, lat); if (c < 0) continue;
    let from = 0, prev = 1940;
    for (const yr of steps) { const v = at(yr, c); if (v === 255) continue; const hit = marked(yr, lon, lat, v === 1 ? 17 : 24); if (v === 1 && !hit) { if (!from) prev = yr; continue; } if (!from && (v === 3 || hit)) from = yr === 1953 && marked(1940, lon, lat, 32) ? 1940 : yr; if (!from) prev = yr; }
    const key = from || "later"; tally[key] = (tally[key] || 0) + 1;
    const w = wob(lon, lat, 7), when = !from ? between(1980, 2004, Math.pow(w, 1.3)) : from === 1940 ? (marked(1895, lon, lat, 45) ? between(1862, 1894, rnd(x, y, 3)) : between(1896, 1939, rnd(x, y, 3))) : between(Math.min(prev, from - 1), from, w);
    blds.push({ x, y, w: best.w * k, d: best.d * k, a: Math.atan2(best.s, best.c), h: Math.max(2.6, Math.min(24, (t.Building_H || 14) * 0.3048)), when, lon, lat });
  }
  console.log("houses today", blds.length, "first seen", tally);
  // Houses on the surveys of 1895 and 1940 with none of today's from before the war standing there: drawn as a small house, until the ground is built over.
  // A large building of today did not stand there before the war: a small house holds its place until the 1950s.
  const held = []; for (const b of blds) if (b.when < 1941 && b.w * b.d > 260) { held.push({ x: b.x, y: b.y, w: 13, d: 9, a: b.a, h: 5, when: b.when, gone: 1954 }); b.when = 1953; }
  const gridB = new Map(); for (const b of blds) { const k = `${Math.floor(b.x / 60)},${Math.floor(b.y / 60)}`; (gridB.get(k) || gridB.set(k, []).get(k)).push(b); }
  const old = [...held], put = held.map((b) => [b.x, b.y]);
  for (const yr of [1895, 1940]) for (const [lon, lat] of marks[yr]) {
    const x = (lon - W0) * KX, y = (lat - S0) * KY; if (x < 0 || y < 0 || x > WM || y > HM || slope(lon, lat) > 0.45) continue;
    if (put.some(([a, b]) => Math.hypot(a - x, b - y) < 30)) continue;
    let gone = 2100, twin = false; const i = Math.floor(x / 60), j = Math.floor(y / 60);
    for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (const b of gridB.get(`${i + p},${j + q}`) || []) { const r = Math.hypot(b.x - x, b.y - y); if (r < 34 && b.when < 1941) twin = true; if (r < 26) gone = Math.min(gone, b.when); }
    if (twin) continue;
    if (gone > 1953 && !marked(1953, lon, lat, 40)) gone = Math.min(gone, between(1940, 1953, rnd(x, y, 9)));
    put.push([x, y]); old.push({ x, y, w: 9 + 5 * rnd(x, y, 1), d: 7 + 3 * rnd(x, y, 2), a: rnd(x, y, 4) * 3.14, h: 5, when: yr === 1895 ? between(1855, 1894, rnd(x, y, 3)) : between(1896, 1939, rnd(x, y, 3)), gone });
  }
  console.log("earlier houses", old.length);

  // Trees. Orchard trees stand on a grid as they were planted; one here stands for about a dozen.
  const orch = [], wild = [], ST = 24;
  const lastSeen = (c) => { let k = -1; const s = [1953, 1961, 1968, 1973]; for (let i = 0; i < 4; i++) if (at(s[i], c) === 1) k = i; return k; };
  const ends = [[1953, 1961], [1961, 1968], [1968, 1973], [1973, 1986]];
  const soon = (x, y, after = 0) => { let g = 9999; const i = Math.floor(x / 60), j = Math.floor(y / 60); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (const b of gridB.get(`${i + p},${j + q}`) || []) if (Math.hypot(b.x - x, b.y - y) < (b.when > after ? 40 : 15)) g = Math.min(g, b.when); return g; };
  // The two orchards still standing keep their true shapes, with trees twice as close, since they are small.
  // These take over once the orchards around them have gone; until then all are drawn alike.
  const barn = (x, y) => { const i = Math.floor(x / 60), j = Math.floor(y / 60); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (const b of gridB.get(`${i + p},${j + q}`) || []) { const u = (x - b.x) * Math.cos(b.a) + (y - b.y) * Math.sin(b.a), v = (y - b.y) * Math.cos(b.a) - (x - b.x) * Math.sin(b.a); if (Math.abs(u) < b.w / 2 + 5 && Math.abs(v) < b.d / 2 + 5) return true; } return false; };
  for (let y = 5; y < HM; y += 11) for (let x = 5; x < WM; x += 11) { const lon = W0 + x / KX, lat = S0 + y / KY; if (still(lon, lat) && !barn(x, y)) orch.push({ x, y, from: 1977 + Math.round(3 * rnd(x, y, 5)), to: 2200, s: 0.5 + 0.12 * rnd(x, y, 6), kept: true }); }
  console.log("trees still standing", orch.length);
  for (let y = ST / 2; y < HM; y += ST) for (let x = ST / 2; x < WM; x += ST) {
    const lon = W0 + x / KX, lat = S0 + y / KY, c = cell(lon, lat), k = lastSeen(c); let from = 0, to = 0;
    if (k >= 0) { from = planted(lon, lat); const [a, b] = ends[k]; to = Math.max(a + 1, Math.min(between(a, b, wob(lon, lat, 7)), soon(x, y, a) - 1)); }
    else for (const e of reg) if (((p, q, r) => {
      // A squarish field, turned a little and rough at the edge: the size is on record, the shape is not.
      const a = (rnd(e.lon * 1e5, e.lat * 1e5, 8) - 0.5) * 0.9, u = Math.abs(p * Math.cos(a) + q * Math.sin(a)), v = Math.abs(q * Math.cos(a) - p * Math.sin(a)), g = 0.75 + 0.5 * rnd(e.lon * 1e5, e.lat * 1e5, 9);
      return Math.max(u * g, v / g) < r * (0.88 + 0.24 * rnd(Math.floor(lon * 1500), Math.floor(lat * 1900), 10));
    })((e.lon - lon) * KX, (e.lat - lat) * KY, Math.sqrt(Math.min(e.acres, 120) * 4047) * 0.42) && soon(x, y, 1953) > e.from + 8) { from = e.from; to = Math.max(from + 25, Math.min(1950, between(1915, 1950, wob(lon, lat, 60)), soon(x, y, 1953) - 1)); break; }
    if (still(lon, lat)) { if (still(lon, lat, true)) from = from || planted(lon, lat); to = 1986; }
    if (from) orch.push({ x, y, from: from + Math.round(2 * rnd(x, y, 5)), to, s: 0.85 + 0.3 * rnd(x, y, 6) });
  }
  // Woods of the 1953 survey, and scattered oaks on the open valley floor before the farms.
  const rows = new Map(); for (const t of orch) rows.set(`${Math.floor(t.x / ST)},${Math.floor(t.y / ST)}`, t);
  for (let y = 20; y < HM; y += 40) for (let x = 20; x < WM; x += 40) {
    const X = x + (rnd(x, y, 11) - 0.5) * 34, Y = y + (rnd(x, y, 12) - 0.5) * 34, lon = W0 + X / KX, lat = S0 + Y / KY, c = cell(lon, lat), e = elev(lon, lat), sl = slope(lon, lat);
    if (c < 0) continue; const inRow = rows.get(`${Math.floor(X / ST)},${Math.floor(Y / ST)}`), s = 0.7 + 0.6 * rnd(x, y, 13), floor = e < 170 && sl < 0.09;
    if (at(1953, c) === 2) wild.push({ x: X, y: Y, from: Y0, to: inRow ? inRow.from : floor && at(1973, c) === 3 ? Math.max(1955, soon(X, Y) - 1) : 2200, s, kind: sl > 0.22 && e > 260 ? 1 : 0 });
    else if (rnd(x, y, 14) < (floor ? 0.17 : 0.12)) wild.push({ x: X, y: Y, from: Y0, to: floor ? between(1848, 1882, rnd(x, y, 15)) : lastSeen(c) >= 0 ? planted(lon, lat) - 1 : Math.min(2200, soon(X, Y) - 1), s: s * 1.15, kind: 0 });
  }
  // Vineyards of today, block by block as the state maps them. The rows are drawn along the slope, by guess.
  const vines = [];
  for (const r of VINES) {
    const P = r.map(([a, b]) => [(a - W0) * KX, (b - S0) * KY]), mx = P.reduce((s, p) => s + p[0], 0) / P.length, my = P.reduce((s, p) => s + p[1], 0) / P.length, el = (x, y) => elev(W0 + x / KX, S0 + y / KY);
    const acres = Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2 / 4046.86, tight = acres < 2, row = tight ? 5 : 9, gap = tight ? 7 : 11;
    // At Kathryn Kennedy the photograph shows the rows running east and west.
    const level = Math.abs(mx - (-122.0377 - W0) * KX) < 60 && Math.abs(my - (37.2767 - S0) * KY) < 60;
    const step = level ? 0 : Math.round(((((Math.atan2(el(mx, my + 40) - el(mx, my - 40), el(mx + 40, my) - el(mx - 40, my)) + Math.PI / 2) % Math.PI) + Math.PI) % Math.PI) / Math.PI * 32) % 32, a = (step / 32) * Math.PI, c = Math.cos(a), s = Math.sin(a);
    const far = Math.max(...P.map(([x, y]) => Math.hypot(x - mx, y - my)));
    for (let v = -Math.ceil(far / row) * row; v <= far; v += row) for (let u = -Math.ceil(far / gap) * gap; u <= far; u += gap) { const x = mx + u * c - v * s, y = my + u * s + v * c; if (inside(P, x, y) && !barn(x, y)) vines.push({ x, y, from: 2005, to: 2200, s: (tight ? 0.6 : 0.9) + 0.15 * rnd(x, y, 6), kind: 10 + step }); }
  }
  for (const t of wild) if (t.to > 1980 && vine(W0 + t.x / KX, S0 + t.y / KY)) t.to = 2005;
  console.log("vine rows", vines.length);
  // Trees in gardens and along streets came with the houses.
  for (const b of blds) if (b.when > 1880 && rnd(b.x, b.y, 21) < 0.62) { const a = rnd(b.x, b.y, 22) * 6.28, r = Math.hypot(b.w, b.d) / 2 + 3; if (!still(W0 + (b.x + Math.cos(a) * r) / KX, S0 + (b.y + Math.sin(a) * r) / KY)) wild.push({ x: b.x + Math.cos(a) * r, y: b.y + Math.sin(a) * r, from: b.when + 4, to: 2200, s: 0.45 + 0.35 * rnd(b.x, b.y, 23), kind: 2 }); }
  console.log("orchard trees", orch.length, "other trees", wild.length);

  // Everything in one small file each: 16-bit places, 8-bit sizes and years.
  const U = (v, m) => Math.max(0, Math.min(65535, Math.round((v / m) * 65535))), B8 = (v) => Math.max(0, Math.min(255, Math.round(v)));
  const pack = (list, n, fn) => { const b = Buffer.alloc(list.length * n); list.forEach((t, i) => fn(b, i * n, t)); return b; };
  const all = [...blds.map((b) => ({ ...b, gone: 2200 })), ...old].sort((a, b) => rnd(a.x, a.y, 31) - rnd(b.x, b.y, 31));
  fs.writeFileSync(path.join(OUT, "houses.bin"), pack(all, 10, (b, o, t) => { b.writeUInt16LE(U(t.x, WM), o); b.writeUInt16LE(U(t.y, HM), o + 2); b[o + 4] = B8(t.w * 3); b[o + 5] = B8(t.d * 3); b[o + 6] = B8((((t.a % Math.PI) + Math.PI) % Math.PI) / Math.PI * 255); b[o + 7] = B8(t.h * 10); b[o + 8] = enc(t.when); b[o + 9] = t.gone > 2030 ? 255 : enc(t.gone); }));
  const tree = (b, o, t) => { b.writeUInt16LE(U(t.x, WM), o); b.writeUInt16LE(U(t.y, HM), o + 2); b[o + 4] = enc(t.from); b[o + 5] = t.to > 2030 ? 255 : enc(t.to); b[o + 6] = B8(t.s * 150); b[o + 7] = t.kind || 0; };
  const mix = (l) => l.sort((a, b) => !!b.kept - !!a.kept || rnd(a.x, a.y, 32) - rnd(b.x, b.y, 32));
  fs.writeFileSync(path.join(OUT, "orchard.bin"), pack(mix(orch), 8, tree)); fs.writeFileSync(path.join(OUT, "trees.bin"), pack(mix(wild), 8, tree)); fs.writeFileSync(path.join(OUT, "vines.bin"), pack(vines, 8, tree));

  // Ground: when it was planted, cleared and built on; and how wooded it is.
  // Upper half: planted, cleared, built. Lower half: woods.
  const px = Buffer.alloc(CW * CH * 2 * 3);
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
    const c = j * CW + i, lon = W0 + ((i + 0.5) / CW) * (E0 - W0), lat = N0 - ((j + 0.5) / CH) * (N0 - S0), k = lastSeen(c), t = wob(lon, lat, 7); let built = 255, prev = 1945;
    for (const yr of steps) { const v = at(yr, c); if (v === 3) { built = enc(between(prev, yr, t)); break; } if (v !== 255) prev = yr; }
    px[c * 3] = k < 0 ? 255 : enc(planted(lon, lat)); px[c * 3 + 1] = k < 0 ? 0 : enc(between(...ends[k], t)); px[c * 3 + 2] = built;
    if (still(lon, lat)) { px[c * 3] = enc(k >= 0 || still(lon, lat, true) ? planted(lon, lat) : 1977); px[c * 3 + 1] = px[c * 3 + 2] = 255; }
    const d = (CW * CH + c) * 3; px[d] = px[d + 1] = px[d + 2] = at(1953, c) === 2 ? 255 : 0;
  }
  await sharp(px, { raw: { width: CW, height: CH * 2, channels: 3 } }).png({ compressionLevel: 9 }).toFile(path.join(OUT, "ground.png"));
  // Roads and creeks, drawn as they lie today. Red: road, dated by the houses along it. Green: its year. Blue: creek.
  const TW = 2600, TH = Math.round((TW * HM) / WM), X = (lon) => ((lon - W0) / (E0 - W0)) * TW, Yy = (lat) => ((N0 - lat) / (N0 - S0)) * TH, seenR = new Set(), roads = [];
  const main = /^(SARATOGA|SARATOGA SUNNYVALE|SARATOGA LOS GATOS|BIG BASIN|CONGRESS SPRINGS|QUITO|FRUITVALE|PIERCE|PROSPECT|COX|HERRIMAN|ALLENDALE|STEVENS CREEK|MOUNT EDEN|BOHLMAN|LOS GATOS SARATOGA|STATE ROUTE 9|POLLARD|MCCOY|FARWELL|WINCHESTER|STEVENS CANYON)$/;
  for (const f of fs.readdirSync(RAW).filter((x) => /^r\d+\.json$/.test(x))) for (const { attributes: t, geometry: g } of json(path.join(RAW, f)).features) { if (!g || seenR.has(t.OBJECTID)) continue; seenR.add(t.OBJECTID); if (t.ROADCLASS === "Walkway") continue; const free = /FREEWAY|HIGHWAY 85|STATE ROUTE 85|HIGHWAY 17|280/i.test(`${t.ST_NAME} ${t.FULLRDNAME}`) || /Freeway|Ramp|Interstate/i.test(t.ROADCLASS || "");
    for (const p of g.paths) { const m = p[Math.floor(p.length / 2)], x = (m[0] - W0) * KX, y = (m[1] - S0) * KY, ys = []; const i = Math.floor(x / 60), j = Math.floor(y / 60); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const h of gridB.get(`${i + a},${j + b}`) || []) ys.push(h.when); ys.sort((a, b) => a - b);
      const y85 = /17/.test(t.FULLRDNAME) ? 1959 : 1994, when = free ? y85 : main.test(t.ST_NAME || "") ? 1876 : ys.length ? Math.max(1870, ys[Math.floor(ys.length * 0.15)] - 1) : 1965; roads.push({ p, when, w: free ? 7 : t.INMAJORROADS === "Yes" ? 4 : 2.4 }); } }
  roads.sort((a, b) => b.when - a.when);
  const line = (p) => p.map(([a, b]) => `${X(a).toFixed(1)},${Yy(b).toFixed(1)}`).join(" ");
  const cr = json(path.join(RAW, "creek.json")).features.filter((f) => [460, 558, 334, 336].includes(f.attributes.ftype) && f.geometry).flatMap((f) => f.geometry.paths.map((p) => ({ p, w: f.attributes.gnis_name ? 4 : 1.8 })));
  const svg = (s) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}"><rect width="100%" height="100%" fill="#000"/>${s}</svg>`);
  const pl = (p, w, c) => `<polyline points="${line(p)}" fill="none" stroke="rgb(${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const one = async (s) => sharp(svg(s)).extractChannel(0).raw().toBuffer();
  const [R, G, C] = await Promise.all([one(roads.map((r) => pl(r.p, r.w, "255,255,255")).join("")), one(`<g shape-rendering="crispEdges">${roads.map((r) => pl(r.p, r.w + 5, `${enc(r.when)},0,0`)).join("")}</g>`), one(cr.map((r) => pl(r.p, r.w, "255,255,255")).join(""))]);
  const L = Buffer.alloc(TW * TH * 3); for (let i = 0; i < TW * TH; i++) { L[3 * i] = R[i]; L[3 * i + 1] = G[i]; L[3 * i + 2] = C[i]; }
  await sharp(L, { raw: { width: TW, height: TH, channels: 3 } }).webp({ lossless: true, effort: 5 }).toFile(path.join(OUT, "lines.webp"));
  const tiles = (y) => ({ orchard: orch.filter((t) => t.from <= y && t.to > y).length, houses: all.filter((t) => t.when <= y && (t.gone || 2200) > y).length });
  const meta = { west: W0, south: S0, east: E0, north: N0, width: WM, depth: HM, grid: [GW, GH], y0: Y0, count: { houses: all.length, orchard: orch.length, trees: wild.length } };
  fs.writeFileSync(path.join(ROOT, "src/content/valley.json"), JSON.stringify(meta, null, 1) + "\n");
  for (const y of [1800, 1870, 1890, 1910, 1930, 1950, 1958, 1965, 1971, 1980, 2025]) console.log(y, JSON.stringify(tiles(y)));
  for (const f of fs.readdirSync(OUT)) console.log(f, (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + " KB");
  if (process.argv[3]) for (const y of [1895, 1940, 1953, 1968]) fs.writeFileSync(path.join(RAW, `marks${y}.json`), JSON.stringify(marks[y]));
})();
