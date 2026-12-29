/**
 * Finds the small black squares that stand for houses on a USGS sheet.
 * A square is dark at its middle and light a few pixels off in every direction;
 * a road or a letter stays dark along its own line. Returns [x, y] in pixels.
 */
module.exports = function houseMarks(d, W, H, o = {}) {
  const { min = 0.5, drop = 0.55, ring = 0.36, ch = 3 } = o, k = new Float32Array(W * H);
  // How inky: the lightest channel, so that red, green and blue printing do not count.
  for (let i = 0; i < W * H; i++) { const r = d[ch * i], g = d[ch * i + 1], b = d[ch * i + 2], m = Math.max(r, g, b), s = m - Math.min(r, g, b); k[i] = Math.max(0, Math.min(1, ((o.paper || 215) - m) / 165)) * (b - r > 14 ? 0.2 : s > (o.sat || 60) ? 0.3 : 1); }
  const c = new Float32Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; c[i] = (k[i] * 2 + k[i - 1] + k[i + 1] + k[i - W] + k[i + W] + 0.75 * (k[i - W - 1] + k[i - W + 1] + k[i + W - 1] + k[i + W + 1])) / 9; }
  const out = [], D = [[4, 0], [0, 4], [3, 3], [3, -3]];
  for (let y = 6; y < H - 6; y++) for (let x = 6; x < W - 6; x++) {
    const i = y * W + x, v = c[i]; if (v < min) continue;
    let top = true; for (let q = -2; q < 3 && top; q++) for (let p = -2; p < 3; p++) { const w = c[i + q * W + p]; if (w > v || (w === v && q * W + p < 0)) { top = false; break; } } if (!top) continue;
    let ok = true, sum = 0; for (const [p, q] of D) { const a = k[i + q * W + p], b = k[i - q * W - p]; sum += a + b; if (Math.min(a, b) > v * drop) { ok = false; break; } }
    if (ok && sum / 8 < v * ring + 0.06) out.push([x, y, v]);
  }
  return out;
};
