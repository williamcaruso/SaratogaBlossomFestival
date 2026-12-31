import * as THREE from "three";
import type { Part } from "@/content/film";
import { SHUT, type Mouth } from "@/content/film-mouths";

/**
 * The people of the film: storybook figures, not likenesses.
 * Williams's white beard and broad-brimmed hat come from his portrait of 1915,
 * and Sarah Brown's calico dress and sunbonnet from the reports of 1912.
 * Everything else about how they look is a guess.
 *
 * Each head is one sculpted surface with the face painted on it. Hair and
 * beards are the same surface, lifted. Sleeves are bent tubes that follow the
 * hands. A figure faces +x, in metres, and the viewer's right is -z.
 */
type RGB = readonly [number, number, number];
type Look = {
  dress?: "day" | "calico"; coat: RGB; trim: RGB; legs: RGB; skin: RGB; hair: RGB; brow: number; eyes: string;
  hat: "broad" | "derby" | "straw" | "picture" | "bonnet"; hatColor: RGB; band: RGB; beard?: "full" | "moustache"; neck?: "bow" | "tie"; tie?: RGB; age: number; nose: number; tall: number; wide: number;
};
const LOOKS: Record<Part["look"], Look> = {
  williams: { coat: [0.25, 0.25, 0.29], trim: [0.17, 0.17, 0.2], legs: [0.22, 0.21, 0.24], skin: [0.93, 0.75, 0.63], hair: [0.86, 0.84, 0.8], brow: 1.25, eyes: "#3a2a22", hat: "broad", hatColor: [0.36, 0.3, 0.26], band: [0.18, 0.15, 0.14], beard: "full", neck: "bow", tie: [0.16, 0.15, 0.18], age: 0.7, nose: 1.15, tall: 1, wide: 1.04 },
  "williams-old": { coat: [0.22, 0.23, 0.28], trim: [0.15, 0.15, 0.19], legs: [0.2, 0.2, 0.23], skin: [0.93, 0.76, 0.65], hair: [0.96, 0.95, 0.92], brow: 1.35, eyes: "#3a2a22", hat: "broad", hatColor: [0.3, 0.27, 0.26], band: [0.15, 0.14, 0.14], beard: "full", neck: "bow", tie: [0.16, 0.15, 0.18], age: 1, nose: 1.2, tall: 0.97, wide: 1.07 },
  bell: { coat: [0.47, 0.36, 0.27], trim: [0.37, 0.27, 0.2], legs: [0.39, 0.31, 0.25], skin: [0.92, 0.72, 0.6], hair: [0.55, 0.49, 0.43], brow: 1.1, eyes: "#33261f", hat: "derby", hatColor: [0.29, 0.22, 0.18], band: [0.16, 0.12, 0.1], beard: "moustache", neck: "tie", tie: [0.6, 0.23, 0.22], age: 0.5, nose: 1.1, tall: 1.02, wide: 1.1 },
  kerr: { coat: [0.36, 0.44, 0.56], trim: [0.27, 0.34, 0.45], legs: [0.33, 0.39, 0.49], skin: [0.94, 0.75, 0.62], hair: [0.42, 0.27, 0.17], brow: 0.95, eyes: "#3b2618", hat: "straw", hatColor: [0.94, 0.85, 0.63], band: [0.22, 0.31, 0.5], neck: "tie", tie: [0.83, 0.62, 0.27], age: 0.1, nose: 0.95, tall: 1.05, wide: 0.99 },
  mrsbell: { dress: "day", coat: [0.86, 0.66, 0.71], trim: [0.96, 0.91, 0.86], legs: [0.82, 0.61, 0.67], skin: [0.95, 0.77, 0.66], hair: [0.46, 0.31, 0.21], brow: 0.7, eyes: "#3c281d", hat: "picture", hatColor: [0.96, 0.9, 0.79], band: [0.74, 0.45, 0.53], age: 0.2, nose: 0.75, tall: 0.96, wide: 0.93 },
  sarah: { dress: "calico", coat: [0.51, 0.62, 0.76], trim: [0.96, 0.94, 0.89], legs: [0.51, 0.62, 0.76], skin: [0.94, 0.76, 0.65], hair: [0.86, 0.84, 0.81], brow: 0.75, eyes: "#3a2b24", hat: "bonnet", hatColor: [0.95, 0.92, 0.84], band: [0.51, 0.62, 0.76], age: 0.8, nose: 0.85, tall: 0.95, wide: 0.95 },
};

const VERT = /* glsl */ `
  in vec3 color; out vec3 vC; out vec3 vN; out vec3 vP; out vec2 vU;
  void main() { vC = color; vU = uv; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;
const FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uSun; uniform float uDark; uniform float uSkin;
  in vec3 vC; in vec3 vN; in vec3 vP; in vec2 vU; out vec4 o;
#ifdef MAP
  uniform sampler2D uMap;
#endif
  void main() {
    vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
    vec3 c = vC;
#ifdef FACE
    c *= texture(uMap, vec2(clamp((vU.x - 0.25) * 2.0, 0.002, 0.998), vU.y)).rgb;
#elif defined(MAP)
    c *= texture(uMap, vU).rgb;
#endif
    vec3 eye = normalize(cameraPosition - vP);
    float d = dot(n, uSun), soft = smoothstep(-0.55, 1.0, d), rim = pow(1.0 - max(0.0, dot(n, eye)), 3.0);
    // Warm where the light falls, a little cool in the shade, and never harsh.
    vec3 light = mix(vec3(0.70, 0.71, 0.79), vec3(1.07, 1.04, 0.98), soft) + 0.07 * n.y;
    light += uSkin * vec3(0.09, 0.03, 0.01) * (1.0 - soft);
    o = vec4((c * light + rim * 0.13 * vec3(1.0, 0.95, 0.9) * (0.4 + 0.6 * soft)) * uDark, 1.0);
  }
`;
export type Paints = { plain: THREE.ShaderMaterial; make: (map: THREE.Texture, face?: boolean) => THREE.ShaderMaterial; blob: THREE.ShaderMaterial; fine: boolean };
export function makePaints(shared: Record<string, THREE.IUniform>, fine: boolean): Paints {
  const make = (defines: Record<string, number>, more: Record<string, THREE.IUniform> = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, defines, uniforms: { uSun: shared.uSun, uDark: shared.uDark, uSkin: { value: 0 }, ...more }, side: THREE.DoubleSide });
  return {
    fine, plain: make({}), make: (map, face) => make(face ? { MAP: 1, FACE: 1 } : { MAP: 1 }, { uMap: { value: map }, uSkin: { value: face ? 1 : 0 } }),
    blob: new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, vertexShader: "out vec2 q; void main() { q = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "precision highp float; in vec2 q; out vec4 o; void main() { o = vec4(0.09, 0.1, 0.05, 0.42 * (1.0 - smoothstep(0.1, 0.62, length(q)))); }" }),
  };
}

const ease = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const css = (c: RGB, k = 1, a = 1) => `rgba(${c.map((v) => Math.round(Math.max(0, Math.min(1, v * k)) * 255)).join(",")},${a})`;
const WHITE: RGB = [1, 1, 1];

/** Joins shapes of plain color into one. */
class Clay {
  p: number[] = []; n: number[] = []; c: number[] = []; u: number[] = [];
  add(g: THREE.BufferGeometry, color: RGB) {
    const f = g.index ? g.toNonIndexed() : g, a = f.attributes, col = a.color;
    for (let i = 0; i < a.position.count; i++) {
      this.p.push(a.position.getX(i), a.position.getY(i), a.position.getZ(i)); this.n.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i));
      if (a.uv) this.u.push(a.uv.getX(i), a.uv.getY(i)); else this.u.push(0, 0);
      if (col) this.c.push(col.getX(i), col.getY(i), col.getZ(i)); else this.c.push(...color);
    }
    f.dispose(); g.dispose(); return this;
  }
  egg(x: number, y: number, z: number, a: number, b: number, c: number, color: RGB) { return this.add(new THREE.SphereGeometry(1, 28, 20).scale(a, b, c).translate(x, y, z), color); }
  mesh(m: THREE.Material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2));
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
  }
}

/** A turned shape through smooth points [radius, height]; `bend` can push each vertex about. */
function turned(points: number[][], sx: number, sz: number, bend?: (v: THREE.Vector3, a: number, t: number) => void, rows = 34) {
  const pts = new THREE.SplineCurve(points.map(([r, h]) => new THREE.Vector2(r, h))).getPoints(rows).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const g = new THREE.LatheGeometry(pts, 56), a = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); v.x *= sx; v.z *= sz; bend?.(v, g.attributes.uv.getX(i) * Math.PI * 2, g.attributes.uv.getY(i)); a.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  // Close the seam, which is on the figure's left side.
  const n = g.attributes.normal, w = pts.length;
  for (let j = 0; j < w; j++) { const p = 56 * w + j; v.fromBufferAttribute(n, j).add(new THREE.Vector3().fromBufferAttribute(n, p)).normalize(); n.setXYZ(j, v.x, v.y, v.z); n.setXYZ(p, v.x, v.y, v.z); }
  return g;
}

/** A bent tube with its own thickness at each point. The same one can be bent again. */
const ROUND = 18, STEPS = 34;
function tube(from?: THREE.BufferGeometry) {
  const g = from ?? new THREE.BufferGeometry();
  if (!from) {
    const n = (STEPS + 1) * (ROUND + 1), index: number[] = [], uv: number[] = [];
    for (let i = 0; i <= STEPS; i++) for (let j = 0; j <= ROUND; j++) { uv.push(j / ROUND, i / STEPS); if (i < STEPS && j < ROUND) { const a = i * (ROUND + 1) + j, b = a + ROUND + 1; index.push(a, b, a + 1, b, b + 1, a + 1); } }
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index);
  }
  const P = new THREE.Vector3(), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), d = new THREE.Vector3();
  const bend = (pts: THREE.Vector3[], radii: number[], flat = 1) => {
    const c = new THREE.CatmullRomCurve3(pts, false, "centripetal"), p = g.attributes.position, n = g.attributes.normal;
    N.set(0, 0, 1);
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS, at = t * (radii.length - 1), k = Math.min(radii.length - 2, at | 0), r = radii[k] + (radii[k + 1] - radii[k]) * ease(0, 1, at - k);
      c.getPoint(t, P); c.getTangent(t, T);
      N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N);
      for (let j = 0; j <= ROUND; j++) { const a = (j / ROUND) * Math.PI * 2; d.copy(N).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a) * flat); const q = i * (ROUND + 1) + j; p.setXYZ(q, P.x + d.x * r, P.y + d.y * r, P.z + d.z * r); d.normalize(); n.setXYZ(q, d.x, d.y, d.z); }
    }
    p.needsUpdate = n.needsUpdate = true;
    return g;
  };
  return { g, bend };
}

// --- the head
const DEG = 180 / Math.PI;
/** Lifts the head's surface by `lift` metres in the direction given by degrees round (0 is the nose) and up. */
function skull(L: Look, cols: number, rows: number, lift?: (az: number, el: number, v: THREE.Vector3) => { up: number; drop?: number; tone?: number }) {
  const g = new THREE.SphereGeometry(1, cols, rows), a = g.attributes.position, v = new THREE.Vector3(), d = new THREE.Vector3(), color = new Float32Array(a.count * 3).fill(1), female = !!L.dress;
  const bump = (x: number, y: number, z: number, s: number) => Math.exp(-((d.x - x) ** 2 + (d.y - y) ** 2 + (d.z - z) ** 2) / (s * s));
  for (let i = 0; i < a.count; i++) {
    d.fromBufferAttribute(a, i).normalize();
    const el = Math.asin(Math.max(-1, Math.min(1, d.y))) * DEG, az = Math.atan2(-d.z, d.x) * DEG, low = Math.max(0, -d.y), side = Math.abs(d.z);
    v.set(d.x * 0.172, d.y * 0.198, d.z * 0.162);
    // The jaw narrows to a chin; the back of the head is fuller; the face is a little flat.
    v.z *= 1 - (female ? 0.3 : 0.2) * low ** 1.6; v.x *= 1 - 0.13 * low ** 1.6 + (d.x < 0 ? 0.07 : 0);
    const push = 0.03 * L.nose * bump(1, -0.1, 0, 0.17) + 0.012 * L.nose * bump(0.99, 0.02, 0, 0.13) + 0.012 * bump(0.82, -0.27, Math.sign(d.z) * 0.44, 0.27) + 0.015 * bump(0.72, -0.72, 0, 0.26) - 0.008 * bump(0.92, 0.1, Math.sign(d.z) * 0.36, 0.16) - 0.004 * bump(0.89, -0.46, 0, 0.16);
    v.addScaledVector(d, push);
    if (lift) { const k = lift(az, el, d); v.addScaledVector(d, k.up); v.y -= k.drop ?? 0; const c = k.tone ?? 1; color.set([c, c, c], i * 3); }
    else if (side > 0.9) v.addScaledVector(d, -0.004);
    a.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute("color", new THREE.BufferAttribute(color, 3));
  g.computeVertexNormals();
  return g;
}
const strands = (az: number, el: number, k: number) => Math.sin(az * k + Math.sin(el * 0.11) * 2.2) * 0.5 + Math.sin(az * k * 2.3 + el * 0.13) * 0.3;

/** Paints the face. The canvas covers the front half of the head: 1024 px for 180 degrees each way. */
function paintFace(cx: CanvasRenderingContext2D, L: Look, f: { blink: number; brow: number; gx: number; gy: number; smile: number; m: Mouth }) {
  const S = cx.canvas.width / 1024, X = (az: number) => 512 + az * 5.69, Y = (el: number) => 512 - el * 5.69, female = !!L.dress, warm: RGB = [0.8, 0.38, 0.33];
  cx.setTransform(S, 0, 0, S, 0, 0);
  cx.fillStyle = css(L.skin); cx.fillRect(0, 0, 1024, 1024);
  const glow = (x: number, y: number, rx: number, ry: number, c: string, clear: string) => { cx.save(); cx.translate(x, y); cx.scale(rx, ry); const g = cx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, c); g.addColorStop(1, clear); cx.fillStyle = g; cx.fillRect(-1, -1, 2, 2); cx.restore(); };
  const soft = (az: number, el: number, rx: number, ry: number, c: RGB, a: number) => glow(X(az), Y(el), rx, ry, css(c, 1, a), css(c, 1, 0));
  // Shade under the hat, warmth in the cheeks and nose
  const sh = cx.createLinearGradient(0, Y(42), 0, Y(17)); sh.addColorStop(0, css(L.skin, 0.62)); sh.addColorStop(1, css(L.skin, 0.62, 0)); cx.fillStyle = sh; cx.fillRect(0, 0, 1024, Y(17));
  for (const s of [-1, 1]) { soft(s * 35, -14, 98, 76, warm, 0.25); soft(s * 21, 7, 78, 62, [0.62, 0.36, 0.3], 0.13); }
  soft(0, -7, 62, 48, warm, 0.24); soft(0, -14.5, 52, 16, [0.55, 0.28, 0.22], 0.34); soft(0, -40, 70, 26, [0.6, 0.35, 0.28], 0.14);
  cx.lineCap = cx.lineJoin = "round";
  // Age: a few light lines
  if (L.age > 0.3) {
    cx.strokeStyle = css([0.6, 0.34, 0.27], 1, 0.34 * L.age); cx.lineWidth = 4;
    for (const s of [-1, 1]) {
      for (const k of [-1, 0, 1]) { cx.beginPath(); cx.moveTo(X(s * 31.5), Y(6 + k * 2.4)); cx.quadraticCurveTo(X(s * 34.5), Y(6 + k * 3.8), X(s * 37.5), Y(5.4 + k * 5.6)); cx.stroke(); }
      cx.beginPath(); cx.arc(X(s * 21), Y(5.5), 50, Math.PI * 0.25, Math.PI * 0.75); cx.stroke();
      if (L.beard !== "full") { cx.beginPath(); cx.moveTo(X(s * 13), Y(-13)); cx.quadraticCurveTo(X(s * 20), Y(-18), X(s * 21), Y(-26)); cx.stroke(); }
    }
  }
  // Eyes: dark and warm, with a spark of light, and lids that close over them
  for (const s of [-1, 1]) {
    const x = X(s * 21), y = Y(6), w = 31, h = 41, shut = f.blink;
    // A closing eye: the lid comes down over it, and shut it is a gentle curve
    if (shut > 0.6) { cx.strokeStyle = css([0.3, 0.17, 0.13], 1, 0.92); cx.lineWidth = 8; cx.beginPath(); cx.moveTo(x - 33, y + 4); cx.quadraticCurveTo(x, y + 26, x + 33, y + 4); cx.stroke(); }
    cx.save(); cx.beginPath(); cx.ellipse(x, y + shut * 14, w, shut > 0.6 ? 0.01 : h * (1 - shut * 0.75), 0, 0, Math.PI * 2); cx.clip();
    cx.fillStyle = L.eyes; cx.fillRect(x - w, y - h, w * 2, h * 2);
    glow(x + f.gx * 3, y + 20, 34, 27, "rgba(150,96,62,0.75)", "rgba(150,96,62,0)");
    cx.fillStyle = "rgba(20,12,10,0.88)"; cx.beginPath(); cx.ellipse(x + f.gx * 7, y + f.gy * 5 - 1, 17, 23, 0, 0, 7); cx.fill();
    cx.fillStyle = "#fff"; cx.beginPath(); cx.ellipse(x + 9 + f.gx * 4, y - 16, 9.5, 11, 0, 0, 7); cx.fill();
    cx.fillStyle = "rgba(255,255,255,0.6)"; cx.beginPath(); cx.arc(x - 11 + f.gx * 4, y + 15, 4.5, 0, 7); cx.fill();
    cx.restore();
    // The upper lid, with lashes for the women
    if (shut <= 0.6) { cx.strokeStyle = css([0.3, 0.17, 0.13], 1, 0.92); cx.lineWidth = 7;
    const top = y - h * (1 - shut) + shut * 7; cx.beginPath(); cx.moveTo(x - 35, y + 3 + shut * 5 - (1 - shut) * 14); cx.quadraticCurveTo(x, top - (1 - shut) * 14 + shut * 16, x + 35, y + 3 + shut * 5 - (1 - shut) * 14); cx.stroke();
    if (female) { cx.lineWidth = 5; for (const k of [0, 1]) { cx.beginPath(); const lx = x + s * (32 - k * 9), ly = y - 14 + shut * 20 - k * 9 * (1 - shut); cx.moveTo(lx, ly); cx.lineTo(lx + s * 11, ly - 9 + shut * 17); cx.stroke(); } } }
    // Eyebrow: a soft tapered stroke
    const by = Y(17.5) - f.brow * 13, bw = 40, t = 11 * L.brow; cx.fillStyle = css(L.hair, L.hair[0] > 0.7 ? 0.97 : 0.8);
    cx.beginPath(); cx.moveTo(x - s * bw, by + 5); cx.quadraticCurveTo(x - s * 4, by - 15 - t * 0.5, x + s * bw * 1.05, by + 9); cx.quadraticCurveTo(x + s * 2, by - 13 + t, x - s * bw, by + 5 + t); cx.closePath(); cx.fill();
  }
  // Mouth
  const { m } = f, mx = 512, my = Y(-26.5), half = (female ? 50 : 56) * (1 + m.wide * 0.26 - m.round * 0.42) + f.smile * 7 * (1 - m.round), lip = 13 * f.smile * (1 - m.round * 0.8), h = m.open * 58, lipC: RGB = female ? [0.77, 0.32, 0.34] : [0.7, 0.38, 0.33];
  const top = (dir: 1 | -1) => { const a = mx - half * dir, b = mx + half * dir, y0 = my - lip; cx.bezierCurveTo(mx - half * 0.5 * dir, y0 + lip * 0.9 - h * 0.16 - m.round * 10, mx + half * 0.5 * dir, y0 + lip * 0.9 - h * 0.16 - m.round * 10, b, y0); return a; };
  if (h < 5) {
    if (female) { cx.fillStyle = css(lipC, 1.05, 0.75); cx.beginPath(); cx.moveTo(mx - half * 0.72, my - lip * 0.4); cx.quadraticCurveTo(mx - 14, my - 13, mx, my - 5); cx.quadraticCurveTo(mx + 14, my - 13, mx + half * 0.72, my - lip * 0.4); cx.quadraticCurveTo(mx, my + 27, mx - half * 0.72, my - lip * 0.4); cx.fill(); }
    cx.strokeStyle = css([0.45, 0.17, 0.15], 1, 0.9); cx.lineWidth = 7; cx.beginPath(); cx.moveTo(mx - half, my - lip); cx.quadraticCurveTo(mx, my + lip * 1.15, mx + half, my - lip); cx.stroke();
    if (!female) { cx.strokeStyle = css([0.6, 0.33, 0.27], 1, 0.28); cx.lineWidth = 6; cx.beginPath(); cx.moveTo(mx - 20, my + 24); cx.quadraticCurveTo(mx, my + 30, mx + 20, my + 24); cx.stroke(); }
  } else {
    const path = () => { cx.beginPath(); cx.moveTo(mx - half, my - lip); top(1); cx.bezierCurveTo(mx + half * 0.92, my + h * 1.12, mx - half * 0.92, my + h * 1.12, mx - half, my - lip); cx.closePath(); };
    cx.save(); path(); cx.fillStyle = "#6d2027"; cx.fill(); cx.clip();
    cx.fillStyle = "#d9737a"; cx.beginPath(); cx.ellipse(mx, my + h * 0.98, half * 0.66, h * 0.42, 0, 0, 7); cx.fill();
    if (m.teeth > 0.1) { cx.fillStyle = "#fbf6ec"; cx.beginPath(); cx.moveTo(mx - half, my - lip - 30); cx.lineTo(mx - half * 0.86, my - lip + 4 + h * 0.1); cx.quadraticCurveTo(mx, my + 3 + 11 * m.teeth + h * 0.06, mx + half * 0.86, my - lip + 4 + h * 0.1); cx.lineTo(mx + half, my - lip - 30); cx.fill(); }
    cx.restore(); path(); cx.strokeStyle = css(lipC, female ? 1 : 0.86, 0.95); cx.lineWidth = female ? 11 : 7; cx.stroke();
  }
}

/** Cloth, painted flat and wrapped round. The middle of the front is a quarter of the way across. */
function cloth(w: number, h: number, draw: (cx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const cx = c.getContext("2d")!; draw(cx, w, h);
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (w * h) / 100; i++) { cx.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.045)"; cx.fillRect(r() * w, r() * h, (1 + r() * 2) * Math.min(1, w / 512), (3 + r() * 7) * Math.min(1, w / 1024)); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; return t;
}
const calico = (cx: CanvasRenderingContext2D, w: number, h: number, step: number) => { for (let y = 0, k = 0; y < h; y += step, k++) for (let x = (k % 2) * step * 0.5; x < w; x += step) { cx.fillStyle = "rgba(250,246,236,0.9)"; for (let i = 0; i < 4; i++) { cx.beginPath(); cx.arc(x + Math.cos(i * 1.57) * 3, y + Math.sin(i * 1.57) * 3, 2.3, 0, 7); cx.fill(); } cx.fillStyle = "#cf6f7c"; cx.beginPath(); cx.arc(x, y, 1.9, 0, 7); cx.fill(); } };
const jacket = (L: Look) => cloth(1024, 512, (cx, w, h) => {
  const m = w / 4; cx.fillStyle = css(L.coat); cx.fillRect(0, 0, w, h);
  const g = cx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0.07)"); g.addColorStop(1, "rgba(0,0,0,0.12)"); cx.fillStyle = g; cx.fillRect(0, 0, w, h);
  const poly = (c: string, ...p: number[][]) => { cx.fillStyle = c; cx.beginPath(); p.forEach(([x, y], i) => (i ? cx.lineTo(m + x, y) : cx.moveTo(m + x, y))); cx.closePath(); cx.fill(); };
  // Shirt and waistcoat inside the lapels
  poly("#f7f2e8", [-66, 0], [66, 0], [34, 176], [0, 232], [-34, 176]);
  poly(css(L.trim, 1.35), [-46, 118], [0, 196], [46, 118], [40, 214], [0, 262], [-40, 214]);
  if (L.neck === "tie") { poly(css(L.tie!), [-13, 26], [13, 26], [9, 48], [21, 142], [0, 178], [-21, 142], [-9, 48]); poly(css(L.tie!, 0.8), [-15, 22], [15, 22], [10, 48], [-10, 48]); }
  for (const s of [-1, 1]) { poly(css(L.trim), [s * 60, 0], [s * 112, 0], [s * 104, 74], [s * 122, 92], [s * 88, 132], [0, 268], [0, 236], [s * 38, 170]); cx.strokeStyle = "rgba(0,0,0,0.3)"; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(m + s * 104, 74); cx.lineTo(m + s * 122, 92); cx.lineTo(m + s * 88, 132); cx.lineTo(m, 268); cx.stroke(); }
  cx.strokeStyle = "rgba(0,0,0,0.28)"; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(m + 3, 262); cx.quadraticCurveTo(m + 6, 400, m + 26, h); cx.stroke();
  for (const y of [288, 344]) { cx.fillStyle = "rgba(0,0,0,0.45)"; cx.beginPath(); cx.arc(m - 14, y + 2, 9, 0, 7); cx.fill(); cx.fillStyle = css(L.trim, 1.7); cx.beginPath(); cx.arc(m - 14, y, 8, 0, 7); cx.fill(); cx.fillStyle = "rgba(255,255,255,0.35)"; cx.beginPath(); cx.arc(m - 17, y - 3, 2.6, 0, 7); cx.fill(); }
  for (const s of [-1, 1]) { cx.fillStyle = css(L.trim); cx.fillRect(m + s * 118 - 38, 352, 76, 17); }
  poly("#f7f2e8", [98, 158], [112, 140], [122, 152], [136, 143], [142, 160]); cx.fillStyle = css(L.trim); cx.fillRect(m + 94, 158, 52, 9);
});
const bodice = (L: Look) => cloth(1024, 512, (cx, w, h) => {
  const m = w / 4; cx.fillStyle = css(L.coat); cx.fillRect(0, 0, w, h);
  if (L.dress === "calico") calico(cx, w, h, 34);
  else { cx.fillStyle = css(L.trim); cx.beginPath(); cx.moveTo(m - 92, 0); cx.lineTo(m + 92, 0); cx.quadraticCurveTo(m + 74, 170, m, 236); cx.quadraticCurveTo(m - 74, 170, m - 92, 0); cx.fill(); cx.strokeStyle = "rgba(150,110,100,0.28)"; cx.lineWidth = 3; for (let i = -4; i <= 4; i++) { cx.beginPath(); cx.moveTo(m + i * 17, 0); cx.lineTo(m + i * 11, 212 - Math.abs(i) * 26); cx.stroke(); } }
  cx.strokeStyle = "rgba(0,0,0,0.12)"; cx.lineWidth = 4; for (const s of [-1, 1]) { cx.beginPath(); cx.moveTo(m + s * 150, 60); cx.quadraticCurveTo(m + s * 104, 300, m + s * 66, h); cx.stroke(); }
  for (let y = L.dress === "calico" ? 90 : 262; y < h - 60; y += 46) { cx.fillStyle = "rgba(0,0,0,0.25)"; cx.beginPath(); cx.arc(m, y + 2, 8, 0, 7); cx.fill(); cx.fillStyle = css(L.trim); cx.beginPath(); cx.arc(m, y, 7, 0, 7); cx.fill(); }
  if (L.dress === "day") { cx.fillStyle = "#c79a4a"; cx.beginPath(); cx.ellipse(m, 34, 16, 13, 0, 0, 7); cx.fill(); cx.fillStyle = "#f7e9e4"; cx.beginPath(); cx.ellipse(m, 34, 10, 8, 0, 0, 7); cx.fill(); }
  cx.fillStyle = L.dress === "calico" ? css(L.trim) : css(L.band); cx.fillRect(0, h - 34, w, 34);
});
const skirt = (L: Look) => cloth(1024, 512, (cx, w, h) => {
  const m = w / 4; cx.fillStyle = css(L.legs); cx.fillRect(0, 0, w, h); if (L.dress === "calico") calico(cx, w, h, 38);
  for (let i = 0; i < 26; i++) { const x = (i / 26) * w, g = cx.createLinearGradient(x, 0, x + 26, 0); g.addColorStop(0, "rgba(60,30,40,0)"); g.addColorStop(0.5, "rgba(60,30,40,0.13)"); g.addColorStop(1, "rgba(60,30,40,0)"); cx.fillStyle = g; cx.fillRect(x, 0, 26, h); }
  if (L.dress === "day") { cx.fillStyle = css(L.band, 1, 0.85); cx.fillRect(0, h - 66, w, 13); cx.fillRect(0, h - 40, w, 8); }
  else { cx.fillStyle = css(L.trim); cx.beginPath(); cx.moveTo(m - 100, 0); cx.lineTo(m + 100, 0); cx.quadraticCurveTo(m + 190, 200, m + 176, h - 96); cx.quadraticCurveTo(m, h - 60, m - 176, h - 96); cx.quadraticCurveTo(m - 190, 200, m - 100, 0); cx.fill(); }
});

/**
 * A hand pointing down with its palm toward +x. The figure's right side is +z (s = 1),
 * so with the palm forward the thumb is on the outside, next to the first finger.
 */
function hand(L: Look, s: number, grip = false) {
  const c = new Clay(), k = L.skin; c.egg(0.002, -0.032, 0, 0.022, 0.046, 0.038, k);
  const bone = (r: number, a: number[], b: number[]) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), n = d.length(), m = p.add(q).multiplyScalar(0.5); c.add(new THREE.CapsuleGeometry(r, n, 5, 10).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(m.x, m.y, m.z), k); };
  for (let i = 0; i < 4; i++) {
    const z = (i - 1.5) * 0.0185, len = [0.036, 0.044, 0.041, 0.03][s > 0 ? 3 - i : i];
    if (grip) { bone(0.0115, [0.004, -0.066, z], [0.03, -0.092, z]); bone(0.0112, [0.03, -0.092, z], [0.058, -0.074, z]); bone(0.0106, [0.058, -0.074, z], [0.056, -0.05, z]); }
    else { c.add(new THREE.CapsuleGeometry(0.0112, len, 5, 10).rotateZ(0.16).translate(0.007, -0.07 - len / 2, z), k).add(new THREE.CapsuleGeometry(0.0106, 0.018, 5, 10).rotateZ(0.75).translate(0.021, -0.078 - len, z), k); }
  }
  if (grip) { bone(0.0128, [0.008, -0.022, s * 0.03], [0.036, -0.036, s * 0.046]); bone(0.012, [0.036, -0.036, s * 0.046], [0.06, -0.056, s * 0.04]); }
  else { bone(0.0128, [0.006, -0.02, s * 0.028], [0.016, -0.05, s * 0.05]); bone(0.0118, [0.016, -0.05, s * 0.05], [0.026, -0.076, s * 0.054]); }
  return c;
}

export type Actor = { group: THREE.Group; update: (t: number, dt: number, talking: boolean, mouth?: Mouth) => void; dispose: () => void };

/** Where a hand goes (forward, up from the hip, outward), then which way its palm faces (forward, up, outward). */
type Pose = readonly [number, number, number, number, number, number];
const POSES: readonly Pose[] = [[0.3, 0.17, 0.27, 0, 1, -0.7], [0.27, 0.12, 0.14, 0, 1, -0.8], [0.33, 0.21, 0.17, 0, 0.7, -1], [0.37, 0.25, 0.33, 0, 1, -0.5], [0.24, 0.06, 0.2, 0, 0.6, -1]];
const REST: Pose = [0.075, -0.115, 0.255, -0.15, 0, -1], LAP: Pose = [0.25, 0.2, 0.075, 0.1, -1, 0];
/** The place a held thing is held at: an umbrella's upright handle, or the bar on top of a spade. */
const HOLD: Record<"umbrella" | "spade", Pose> = { umbrella: [0.245, 0.17, 0.23, 0, 0, -1], spade: [0.31, 0.17, 0.25, 0, -1, 0] };

export function makeActor(part: Part, paints: Paints): Actor {
  const L = LOOKS[part.look], own: { dispose: () => void }[] = [], sit = !!part.rides, female = !!L.dress, hip = sit ? 0.5 : 0.86, wood: RGB = [0.62, 0.45, 0.3];
  const group = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), chin = new THREE.Group();
  group.scale.set(L.tall * L.wide, L.tall, L.tall * L.wide); group.add(body); body.position.y = hip;
  const wear = (t: THREE.Texture, face = false) => { const m = paints.make(t, face); own.push(t, m); return m; };
  const flat = (g: THREE.BufferGeometry, color: RGB) => new Clay().add(g, color).mesh(paints.plain);
  const mapped = (g: THREE.BufferGeometry, m: THREE.Material) => { if (!g.attributes.color) g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o; };

  if (!sit) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.62, 28).rotateX(-Math.PI / 2).translate(0, 0.025, 0), paints.blob); s.renderOrder = 3; group.add(s); }
  // Skirt, or trousers and shoes
  if (female) {
    const m = wear(skirt(L));
    if (sit) { const v = (x: number, y: number) => new THREE.Vector3(x, y, 0), t = tube(); t.bend([v(-0.1, 0.44), v(0.08, 0.55), v(0.3, 0.52), v(0.46, 0.4), v(0.5, 0.2), v(0.5, -0.06)], [0.16, 0.2, 0.19, 0.18, 0.2, 0.25], 0.82); m.uniforms.uMap.value.repeat?.set(1, 1); const p = t.g.attributes.uv; for (let i = 0; i < p.count; i++) p.setXY(i, p.getX(i) + 0.5, 1 - p.getY(i)); group.add(mapped(t.g, m)); const shoe = new Clay().egg(0.6, -0.06, 0.08, 0.1, 0.045, 0.05, [0.24, 0.17, 0.14]).egg(0.6, -0.06, -0.08, 0.1, 0.045, 0.05, [0.24, 0.17, 0.14]); group.add(shoe.mesh(paints.plain)); }
    else group.add(mapped(turned([[0.385, 0.015], [0.36, 0.12], [0.29, 0.4], [0.215, 0.68], [0.155, 0.88], [0.138, 0.95]], 1, 1, (v, a, t) => { const k = 1 + Math.sin(a * 13) * 0.035 * (1 - t) ** 1.3; v.x *= k; v.z *= k; }), m));
  } else {
    const legs = new Clay();
    for (const s of [-1, 1]) { const t = tube(); t.bend([new THREE.Vector3(0, 0.95, s * 0.085), new THREE.Vector3(0.012, 0.52, s * 0.1), new THREE.Vector3(-0.004, 0.09, s * 0.108)], [0.115, 0.095, 0.083]); t.g.deleteAttribute("color"); legs.add(t.g, L.legs).egg(0.055, 0.046, s * 0.115, 0.135, 0.05, 0.06, [0.2, 0.15, 0.13]).egg(-0.03, 0.06, s * 0.112, 0.066, 0.062, 0.056, [0.2, 0.15, 0.13]).egg(0.05, 0.014, s * 0.115, 0.138, 0.016, 0.063, [0.1, 0.08, 0.07]); }
    group.add(legs.mesh(paints.plain));
  }
  // Coat or bodice, with sloping shoulders
  const wide = (v: THREE.Vector3) => { v.z *= 1 + 0.17 * ease(0.2, 0.4, v.y) * (1 - ease(0.44, 0.54, v.y)); if (female) v.x += 0.022 * Math.max(0, v.x / 0.15) * Math.exp(-((v.y - 0.27) ** 2) / 0.009); };
  if (female) body.add(mapped(turned([[0.142, -0.005], [0.134, 0.05], [0.16, 0.2], [0.168, 0.32], [0.152, 0.41], [0.09, 0.485], [0.062, 0.53], [0.06, 0.585]], 0.9, 1.05, wide), wear(bodice(L))));
  else body.add(mapped(turned([[0.268, -0.33], [0.24, -0.17], [0.205, 0.0], [0.2, 0.16], [0.208, 0.31], [0.184, 0.42], [0.11, 0.495], [0.074, 0.535]], 0.86, 1.06, wide), wear(jacket(L))), flat(turned([[0.073, 0.5], [0.069, 0.555], [0.067, 0.578]], 1, 1), [0.97, 0.95, 0.9]));
  if (L.neck === "bow") { const b = new Clay(); for (const s of [-1, 1]) b.add(new THREE.SphereGeometry(1, 16, 12).scale(0.018, 0.021, 0.038).rotateX(s * 0.12).translate(0.092, 0.522, s * 0.037), L.tie!); body.add(b.egg(0.1, 0.522, 0, 0.015, 0.015, 0.014, L.tie!).mesh(paints.plain)); }

  // Head
  const res = paints.fine ? [72, 54] : [48, 36], canvas = document.createElement("canvas"); canvas.width = canvas.height = paints.fine ? 1024 : 512;
  const cx = canvas.getContext("2d")!, faceMap = new THREE.CanvasTexture(canvas); faceMap.anisotropy = 8;
  head.position.y = 0.735; body.add(head);
  body.add(flat(turned([[0.064, 0.48], [0.056, 0.56], [0.062, 0.66]], 1, 1), [L.skin[0] * 0.95, L.skin[1] * 0.9, L.skin[2] * 0.88]));
  head.add(mapped(skull(L, res[0], res[1]), wear(faceMap, true)));
  const ears = new Clay(); for (const s of [-1, 1]) ears.egg(-0.006, 0, s * 0.16, 0.026, 0.04, 0.015, [L.skin[0], L.skin[1] * 0.95, L.skin[2] * 0.93]); if (L.hat !== "bonnet") head.add(ears.mesh(paints.plain));
  const tint = (g: THREE.BufferGeometry, c: RGB) => { const a = g.attributes.color; for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * c[0], a.getY(i) * c[1], a.getZ(i) * c[2]); return g; };
  const hairline = (az: number) => { const a = Math.abs(az); return a < 58 ? 33 - (female ? 5 : 0) : a < 80 ? 33 - (a - 58) * 1.9 : a < 105 ? (female ? -6 : -8) - (a - 80) * 0.2 : -26; };
  head.add(mapped(tint(skull(L, res[0], res[1], (az, el) => { const on = ease(-3, 5, el - hairline(az)), s = strands(az, el, 0.3); return { up: on * ((female ? 0.026 : 0.013) + s * 0.003) - (1 - on) * 0.012, tone: 0.93 + s * 0.13 }; }), L.hair), paints.plain));
  if (L.hat === "picture") head.add(new Clay().egg(-0.17, 0.0, 0, 0.066, 0.062, 0.075, L.hair).mesh(paints.plain));
  if (L.beard === "full") {
    const edge = (az: number) => { const a = Math.abs(az); return a < 14 ? -39 : a < 31 ? -39 + ((a - 14) / 17) ** 1.5 * 17 : a < 72 ? -22 + (a - 31) * 0.52 : a < 92 ? 4 : -60; };
    chin.add(mapped(tint(skull(L, 96, 72, (az, el, d) => { const on = ease(3.5, -4.5, el - edge(az)) * (1 - ease(90, 104, Math.abs(az))), s = strands(az, el, 0.24), front = Math.max(0, d.x), low = ease(-30, -72, el); return { up: on * (0.022 + 0.02 * front + s * 0.005) - (1 - on) * 0.014, drop: on * low * 0.075 * (0.35 + front), tone: 0.94 + s * 0.12 }; }), L.hair), paints.plain));
  }
  if (L.beard) {
    // A moustache that parts in the middle
    const big = L.beard === "full" ? 1 : 1.12;
    head.add(mapped(tint(skull(L, 96, 96, (az, el) => { const a = Math.abs(az), mid = -17.2 - (a / 30) ** 2 * 8 * big + (a > 25 && big > 1 ? (a - 25) * 0.7 : 0), thick = 4.9 * big * (1 - (a / (31 * big)) ** 2.4) * (0.72 + 0.28 * ease(0, 6, a)), on = a < 31 * big ? ease(1.5, -1.8, Math.abs(el - mid) - thick) : 0, s = strands(az, el, 0.55); return { up: on * (0.017 + s * 0.003) - (1 - on) * 0.012, tone: 0.95 + s * 0.12 }; }), L.hair), paints.plain));
  }
  head.add(chin);

  // Hats sit a little back, so the eyes can be seen
  const hat = new THREE.Group(), H = L.hatColor, dip = (n: number) => (v: THREE.Vector3) => { const r = Math.hypot(v.x, v.z); if (r > 0.19) v.y += ((v.z * v.z - v.x * v.x) / (r * r)) * n * (r - 0.19); };
  hat.position.set(-0.012, 0.098, 0); hat.rotation.z = 0.09; head.add(hat);
  const ribbon = (r: number, y: number, h: number, c: RGB) => hat.add(flat(turned([[r, y], [r + 0.003, y + h / 2], [r - 0.002, y + h]], 1.03, 0.97, undefined, 6), c));
  if (L.hat === "broad") { hat.add(flat(turned([[0.176, -0.004], [0.26, -0.009], [0.325, 0.0], [0.33, 0.007], [0.26, 0.004], [0.186, 0.012], [0.177, 0.05], [0.168, 0.12], [0.14, 0.155], [0.08, 0.15], [0, 0.142]], 1.03, 0.97, dip(0.12), 60), H)); ribbon(0.182, 0.016, 0.034, L.band); }
  if (L.hat === "derby") { hat.add(flat(turned([[0.178, -0.004], [0.225, 0.0], [0.246, 0.016], [0.24, 0.022], [0.2, 0.01], [0.18, 0.02], [0.178, 0.08], [0.155, 0.142], [0.09, 0.178], [0, 0.186]], 1.05, 0.97, dip(0.25), 60), H)); ribbon(0.182, 0.018, 0.026, L.band); }
  if (L.hat === "straw") { const s = new Clay().add(new THREE.CylinderGeometry(0.272, 0.272, 0.016, 56).scale(1.03, 1, 0.97), H).add(new THREE.CylinderGeometry(0.174, 0.177, 0.1, 56).scale(1.03, 1, 0.97).translate(0, 0.055, 0), H); hat.add(s.mesh(paints.plain)); ribbon(0.179, 0.01, 0.045, L.band); }
  if (L.hat === "picture") {
    hat.add(flat(turned([[0.176, -0.008], [0.26, -0.022], [0.325, -0.016], [0.33, -0.006], [0.25, 0.0], [0.188, 0.02], [0.172, 0.075], [0.12, 0.112], [0, 0.118]], 1.02, 1.02, dip(0.2), 60), H)); ribbon(0.186, 0.018, 0.034, L.band);
    const bloom = new Clay();
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.38, x = Math.cos(a) * 0.19, z = Math.sin(a) * 0.19, c: RGB = i % 2 ? [0.99, 0.95, 0.93] : [0.96, 0.76, 0.81]; for (let p = 0; p < 5; p++) { const b = p * 1.257 + i; bloom.egg(x + Math.cos(a) * 0.008 + -Math.sin(a) * Math.cos(b) * 0.02, 0.05 + Math.sin(b) * 0.02, z + Math.sin(a) * 0.008 + Math.cos(a) * Math.cos(b) * 0.02, 0.0155, 0.0155, 0.0155, c); } bloom.egg(x + Math.cos(a) * 0.022, 0.05, z + Math.sin(a) * 0.022, 0.009, 0.009, 0.009, [0.93, 0.74, 0.32]); }
    hat.add(bloom.mesh(paints.plain));
  }
  if (L.hat === "bonnet") {
    hat.position.set(0, 0, 0); hat.rotation.z = 0;
    // A soft gathered cap behind, a stiff brim round the face, a curtain on the neck, and a ribbon under the chin
    const cap = turned([[0.196, 0.0], [0.212, 0.06], [0.21, 0.13], [0.165, 0.2], [0.08, 0.232], [0, 0.236]], 1, 1, (v, a, t) => { const k = 1 + Math.sin(a * 16) * 0.018 * t; v.x *= k; v.z *= k; }, 30).rotateZ(Math.PI / 2 + 0.16).translate(0.0, 0.03, 0);
    hat.add(flat(cap, H), flat(turned([[0.2, 0], [0.204, 0.02], [0.199, 0.036]], 1, 1, undefined, 6).rotateZ(Math.PI / 2 + 0.16).translate(0.02, 0.034, 0), L.band));
    const brim = turned([[0.198, 0], [0.208, 0.06], [0.236, 0.13], [0.246, 0.15], [0.24, 0.155], [0.202, 0.06], [0.19, 0.0]], 1, 1, (v, a, t) => { const chinward = Math.max(0, Math.cos(a - Math.PI / 2)); v.y *= 1 - 0.62 * chinward ** 1.5; void t; }, 30).rotateZ(-Math.PI / 2 + 0.16).translate(0.005, 0.03, 0);
    hat.add(flat(brim, H));
    const cape = tube(); cape.bend([new THREE.Vector3(-0.07, -0.13, -0.15), new THREE.Vector3(-0.17, -0.17, 0), new THREE.Vector3(-0.07, -0.13, 0.15)], [0.03, 0.062, 0.03], 0.45); cape.g.deleteAttribute("color"); hat.add(flat(cape.g, H));
    const bow = new Clay(); for (const s of [-1, 1]) bow.add(new THREE.SphereGeometry(1, 16, 12).scale(0.016, 0.022, 0.042).rotateX(s * 0.35).translate(0.115, -0.225, s * 0.04), L.band); hat.add(bow.egg(0.12, -0.225, 0, 0.015, 0.017, 0.015, L.band).mesh(paints.plain));
  }

  // Arms
  const sleeve = wear(cloth(256, 256, (c, w, h) => { c.fillStyle = css(L.coat, 0.98); c.fillRect(0, 0, w, h); if (L.dress === "calico") calico(c, w, h, 36); c.fillStyle = "rgba(0,0,0,0.13)"; c.fillRect(0, 6, w, 5); }));
  const arms = [1, -1].map((s) => {
    const t = tube(), palm = new THREE.Group(), cuff = new Clay().add(new THREE.CylinderGeometry(0.045, 0.047, 0.03, 20).translate(0, 0.006, 0), L.dress === "calico" ? L.coat : [0.97, 0.95, 0.9]);
    palm.add(hand(L, s, !!part.holds && s > 0).mesh(paints.plain), cuff.mesh(paints.plain)); palm.scale.setScalar(female ? 0.98 : 1.12);
    body.add(mapped(t.g, sleeve), palm);
    return { t, palm, s, at: new THREE.Vector3(REST[0], REST[1], REST[2] * s), v: new THREE.Vector3(), d: new THREE.Vector3(1, 0, 0), n: new THREE.Vector3(REST[3], REST[4], REST[5] * s), size: female ? 0.98 : 1.12 };
  });
  if (part.holds === "spade") { const g = new Clay().add(new THREE.CylinderGeometry(0.017, 0.017, 0.92, 14).translate(0, 0.55, 0), wood).add(new THREE.CapsuleGeometry(0.018, 0.12, 6, 12).rotateX(Math.PI / 2).translate(0, 1.03, 0), wood).add(new THREE.BoxGeometry(0.022, 0.26, 0.19).translate(0, 0.02, 0), [0.6, 0.61, 0.63]).mesh(paints.plain); g.position.set(0.31, 0, 0.25); group.add(g); }
  if (part.holds === "umbrella") {
    const ribs = turned([[0.78, 0.86], [0.7, 0.95], [0.5, 1.07], [0.25, 1.145], [0, 1.165]], 1, 1, (v, a, t) => { const k = Math.abs(Math.sin(a * 4)); v.y += 0.05 * (1 - t) ** 2 * k - 0.02; v.multiplyScalar(1); }), g = new Clay().add(new THREE.CylinderGeometry(0.011, 0.011, 1.2, 12).translate(0, 0.58, 0), wood).add(new THREE.ConeGeometry(0.01, 0.07, 10).translate(0, 1.19, 0), wood).add(ribs, [0.27, 0.29, 0.37]).mesh(paints.plain);
    g.position.set(0.25, 1.0, 0.23); g.rotation.z = 0.05; group.add(g);
  }

  const seed = part.id.length * 1.7 + (part.x ?? 0), mouth: Mouth = { ...SHUT }, A = new THREE.Vector3(), E = new THREE.Vector3(), D = new THREE.Vector3(), O = new THREE.Vector3(), M = new THREE.Matrix4(), goal = new THREE.Vector3();
  let loud = 0, painted = "", brow = 0, beat = 0;
  const wrap = (s: number, hx: THREE.Vector3) => {
    // Shoulder, elbow and wrist: two bones that reach for the hand
    A.set(0, 0.345, s * (female ? 0.176 : 0.215)); D.subVectors(hx, A); const up = 0.265, fore = 0.245, d = Math.max(0.08, Math.min(up + fore - 0.004, D.length())); D.normalize();
    const along = (up * up - fore * fore + d * d) / (2 * d), out = Math.sqrt(Math.max(0, up * up - along * along)); O.set(-0.75, -0.55, s * 0.5); O.addScaledVector(D, -O.dot(D)).normalize();
    E.copy(A).addScaledVector(D, along).addScaledVector(O, out);
    return A.clone().addScaledVector(D, d);
  };
  return {
    group,
    update: (t, dt, talking, m = SHUT) => {
      const q = t + seed, k = (r: number) => 1 - Math.exp(-dt * r);
      loud += ((talking ? 1 : 0) - loud) * k(3.5);
      for (const n of ["open", "wide", "round", "teeth"] as const) mouth[n] += ((talking ? m[n] : 0) - mouth[n]) * k(26);
      beat += (mouth.open - beat) * k(5);
      const turn = (Math.sin(q * 0.43) * 0.6 + Math.sin(q * 0.71 + 1) * 0.4), nod = Math.sin(q * 1.15) * 0.03 * loud + beat * 0.05;
      head.rotation.set(Math.sin(q * 0.52) * (0.025 + 0.03 * loud), turn * 0.1, 0.02 - nod);
      body.rotation.set(Math.sin(q * 0.38) * 0.012, turn * 0.035, -0.022 * loud); body.position.y = hip + Math.sin(q * 1.35) * 0.0035;
      chin.position.y = -mouth.open * 0.013; chin.rotation.z = -mouth.open * 0.035;
      // Hands: one thought at a time, moving on springs
      const beatNo = Math.floor(q / 2.6), pick = (n: number) => { const h = Math.sin(n * 12.9898 + seed) * 43758.5453; return h - Math.floor(h); };
      for (const a of arms) {
        const held = part.holds && a.s > 0 ? HOLD[part.holds] : null, busy = loud > 0.3 && !sit && !held, r = pick(beatNo + (a.s > 0 ? 0 : 0.5));
        const p = held ?? (sit ? LAP : busy && r > (a.s > 0 ? 0.18 : 0.52) ? POSES[Math.floor(pick(beatNo * 3 + a.s) * POSES.length)] : REST);
        goal.set(p[0], p[1], p[2] * a.s);
        // A closed hand stands back from what it holds, so that the thing runs through the fingers
        if (held) goal.addScaledVector(a.d, -0.062 * a.size).addScaledVector(a.n, -0.034 * a.size);
        else if (busy && p !== REST) goal.y += Math.sin(q * 2.1 + a.s) * 0.014;
        const steps = Math.max(1, Math.ceil(dt / 0.02)), h = Math.min(dt, 0.4) / steps;
        for (let i = 0; i < steps; i++) { a.v.addScaledVector(D.subVectors(goal, a.at), 26 * h).multiplyScalar(Math.max(0, 1 - 8.6 * h)); a.at.addScaledVector(a.v, h); }
        const w = wrap(a.s, a.at); D.subVectors(w, E).normalize();
        a.t.bend([new THREE.Vector3(0, 0.4, a.s * (female ? 0.09 : 0.11)), new THREE.Vector3(0, 0.378, a.s * (female ? 0.142 : 0.172)).lerp(A, 0.25), A.clone().lerp(E, 0.16), A.clone().lerp(E, 0.55), E.clone().lerp(A, 0.1).lerp(w, 0.1), E.clone().lerp(w, 0.55), w], female ? [0.045, 0.06, 0.07, 0.062, 0.054, 0.05, 0.043] : [0.055, 0.074, 0.08, 0.069, 0.061, 0.057, 0.053]);
        // Fingers carry on from the forearm; the palm turns toward the way it should face
        a.palm.position.copy(w); a.d.copy(D); a.n.lerp(goal.set(p[3], p[4], p[5] * a.s).normalize(), k(5));
        a.n.addScaledVector(D, -0.999 * a.n.dot(D)).normalize();
        a.palm.quaternion.setFromRotationMatrix(M.makeBasis(a.n, D.negate(), goal.crossVectors(a.n, D)));
      }
      // The face is only painted again when it has changed
      brow += ((talking ? 0.25 + 0.7 * Math.max(0, Math.sin(q * 0.9)) : 0) - brow) * k(4);
      const cycle = (q * 0.27 + Math.sin(Math.floor(q * 0.27)) * 0.2) % 1, blink = cycle > 0.955 ? Math.sin(((cycle - 0.955) / 0.045) * Math.PI) : 0, gaze = Math.sin(Math.floor(q * 0.6) * 7.3) * 0.5 - turn * 0.5;
      const f = { blink: Math.round(blink * 6) / 6, brow: Math.round(brow * 8) / 8, gx: Math.round(gaze * 3) / 3, gy: 0, smile: Math.round((1 - 0.35 * loud * mouth.open) * 8) / 8, m: { open: Math.round(mouth.open * 24) / 24, wide: Math.round(mouth.wide * 10) / 10, round: Math.round(mouth.round * 10) / 10, teeth: Math.round(mouth.teeth * 5) / 5 } }, key = JSON.stringify(f);
      if (key !== painted) { painted = key; paintFace(cx, L, f); faceMap.needsUpdate = true; }
    },
    dispose: () => { group.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); own.forEach((x) => x.dispose()); },
  };
}

/** The neighbors standing near: lighter copies made the same way. `tint` 1 is the clothes, 2 the hat, 3 the skin. */
export function makeNeighbor(female: boolean, soldier = false, sits = false) {
  const L = LOOKS[female ? "mrsbell" : "kerr"], p: number[] = [], n: number[] = [], c: number[] = [], t: number[] = [], r: number[] = [];
  /** What moves with what: see RIG in festival-shapes. */
  let joint = [0, 0, 0, 0];
  const add = (g: THREE.BufferGeometry, color: RGB, tint = 0) => { const f = g.index ? g.toNonIndexed() : g; p.push(...f.attributes.position.array); n.push(...f.attributes.normal.array); for (let i = 0; i < f.attributes.position.count; i++) { c.push(...color); t.push(tint); r.push(...joint); } f.dispose(); g.dispose(); };
  const low = (points: number[][], sx: number, sz: number, y = 0, rows = 7) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(points.map(([r, h]) => new THREE.Vector2(r, h))).getPoints(rows), 18).scale(sx, 1, sz).translate(0, y, 0); return g; };
  const arm = (s: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3((sits ? [[0, 1.235, 0.1], [0, 1.225, 0.2], [0.03, 1.0, 0.25], [0.34, 0.97, 0.1]] : [[0, 1.235, 0.1], [0, 1.225, 0.2], [-0.015, 1.02, 0.26], [0.045, 0.79, 0.262]]).map(([x, y, z]) => new THREE.Vector3(x, y, z * s))), 8, female ? 0.052 : 0.062, 9);
  const egg = (x: number, y: number, z: number, a: number, b: number, d: number) => new THREE.SphereGeometry(1, 12, 9).scale(a, b, d).translate(x, y, z), hip = 0.86, shoe: RGB = [0.2, 0.15, 0.13];
  const CLOTH: RGB = [0.5, 0.44, 0.3], trousers: RGB = soldier ? [0.47, 0.41, 0.28] : [0.27, 0.25, 0.27];
  if (female) {
    if (!sits) joint = [9, 0, 0, 0];
    // A flounce and two rows of braid at the hem, soft pleats, full upper sleeves and a high collar
    add(new THREE.CylinderGeometry(0.352, 0.392, 0.1, 22, 1, true).translate(0, 0.07, 0), [0.84, 0.84, 0.84], 1); for (const y of [0.17, 0.215]) add(new THREE.CylinderGeometry(0.386 - y * 0.24, 0.39 - y * 0.24, 0.014, 22, 1, true).translate(0, y, 0), [0.66, 0.64, 0.66], 1);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; add(new THREE.BoxGeometry(0.008, 0.66, 0.014).rotateZ(0.27).translate(0.262, 0.56, 0).rotateY(a), [0.88, 0.88, 0.88], 1); }
    joint = [0, 0, 0, 0];
    for (let i = 0; i < 5; i++) add(egg(0.158 - Math.abs(i - 2) * 0.004, hip + 0.12 + i * 0.075, 0, 0.012, 0.012, 0.012), [0.95, 0.92, 0.84]);
    add(new THREE.CylinderGeometry(0.063, 0.068, 0.075, 14).translate(0, hip + 0.545, 0), [0.97, 0.95, 0.9]); add(egg(0.07, hip + 0.515, 0, 0.012, 0.018, 0.018), [0.8, 0.62, 0.3]);
    for (const s of [-1, 1]) { joint = [8, 0, 1.24, s > 0 ? 0.5 : 0]; add(egg(-0.002, 1.2, s * 0.205, 0.088, 0.115, 0.076), WHITE, 1); add(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12).translate(0.04, 0.81, s * 0.262), [0.95, 0.93, 0.88]); }
    joint = [0, 0, 0, 0];
  } else if (soldier) {
    for (const s of [-1, 1]) { joint = sits ? [0, 0, 0, 0] : [7, 0, 0.88, s > 0 ? 0 : 0.5]; add(new THREE.CylinderGeometry(0.103, 0.09, 0.34, 14, 1, true).translate(0, 0.25, s * 0.095), [0.42, 0.37, 0.25]); for (let i = 0; i < 5; i++) add(new THREE.TorusGeometry(0.093 + i * 0.0024, 0.0045, 4, 14).rotateX(Math.PI / 2 + 0.12).translate(0, 0.13 + i * 0.062, s * 0.095), [0.33, 0.28, 0.19]); }
    joint = [0, 0, 0, 0]; add(low([[0.212, 0], [0.21, 0.05]], 0.9, 1.2, hip + 0.02, 2), [0.35, 0.23, 0.14]);
    for (let i = 0; i < 5; i++) add(egg(0.183 - i * 0.008, hip + 0.1 + i * 0.085, 0, 0.01, 0.012, 0.012), [0.72, 0.58, 0.32]); for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.02, 0.09, 0.09).translate(0.165, hip + 0.3, s * 0.1), [0.45, 0.39, 0.26]);
  } else {
    // Lapels, a waistcoat with its buttons, and a watch chain
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.014, 0.25, 0.05).rotateX(s * 0.32).translate(0.152, hip + 0.37, s * 0.072), [0.78, 0.78, 0.78], 1);
    add(egg(0.12, hip + 0.2, 0, 0.066, 0.15, 0.062), [0.42, 0.38, 0.36]); for (let i = 0; i < 4; i++) add(egg(0.187 - Math.abs(i - 1.5) * 0.004, hip + 0.1 + i * 0.055, 0, 0.007, 0.009, 0.009), [0.14, 0.12, 0.12]);
    add(new THREE.TorusGeometry(0.05, 0.005, 5, 12, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2).translate(0.187, hip + 0.17, 0.045), [0.85, 0.68, 0.32]);
  }
  if (female) { joint = sits ? [0, 0, 0, 0] : [9, 0, 0, 0]; add(low([[0.385, 0.015], [0.33, 0.25], [0.23, 0.62], [0.138, 0.95]], 1, 1), WHITE, 1); joint = [0, 0, 0, 0]; add(low([[0.142, 0], [0.16, 0.2], [0.168, 0.32], [0.14, 0.42], [0.075, 0.5], [0.06, 0.58]], 0.9, 1.15, hip), WHITE, 1); add(low([[0.146, 0], [0.143, 0.05]], 0.92, 1.12, hip, 2), [0.35, 0.28, 0.3]); }
  else {
    for (const s of [-1, 1]) { joint = sits ? [0, 0, 0, 0] : [7, 0, 0.88, s > 0 ? 0 : 0.5]; add(new THREE.CylinderGeometry(0.105, 0.08, 0.85, 12, 8).translate(0, 0.5, s * 0.095), trousers); add(egg(0.05, 0.045, s * 0.11, 0.13, 0.05, 0.058), shoe); }
    joint = [0, 0, 0, 0];
    add(low([[0.262, -0.3], [0.205, 0], [0.206, 0.3], [0.18, 0.42], [0.1, 0.5], [0.072, 0.54]], 0.86, 1.18, hip), WHITE, 1); if (!soldier) { add(egg(0.105, hip + 0.42, 0, 0.055, 0.115, 0.05), [0.97, 0.95, 0.9]); add(egg(0.157, hip + 0.42, 0, 0.012, 0.08, 0.017), [0.5, 0.25, 0.25]); } add(low([[0.074, 0.5], [0.068, 0.575]], 1, 1, hip, 2), soldier ? CLOTH : [0.97, 0.95, 0.9]);
  }
  for (const s of [-1, 1]) { joint = [8, 0, 1.24, s > 0 ? 0.5 : 0]; add(arm(s), WHITE, 1); add(sits ? egg(0.36, 0.97, s * 0.085, 0.045, 0.035, 0.036) : egg(0.055, 0.74, s * 0.262, 0.032, 0.056, 0.036), WHITE, 3); }
  joint = [0, 0, 0, 0];
  add(new THREE.CylinderGeometry(0.055, 0.06, 0.16, 12).translate(0, hip + 0.59, 0), WHITE, 3);
  joint = [11, 0, 0, 0];
  const at = hip + 0.735, line = (az: number) => { const a = Math.abs(az); return a < 58 ? 30 : a < 80 ? 30 - (a - 58) * 1.7 : a < 105 ? -7 : -26; };
  add(skull(L, 26, 18, (az, el) => { const on = ease(-4, 6, el - line(az)); return { up: on * 0.02 - (1 - on) * 0.016 }; }).translate(0, at, 0), female ? [0.42, 0.29, 0.2] : [0.36, 0.26, 0.2]);
  if (female) add(egg(-0.17, at, 0, 0.06, 0.06, 0.07), [0.42, 0.29, 0.2]);
  const top = (points: number[][], rows: number) => low(points, 1.03, 0.98, 0, rows).rotateZ(0.09).translate(-0.012, at + 0.1, 0);
  if (soldier) { add(top([[0.18, -0.012], [0.33, 0.004], [0.332, 0.016], [0.182, 0.02], [0.17, 0.09], [0.125, 0.175], [0.05, 0.2], [0, 0.19]], 18), WHITE, 2); }
  else add(top(female ? [[0.176, -0.008], [0.3, -0.018], [0.305, -0.006], [0.188, 0.02], [0.17, 0.08], [0.1, 0.115], [0, 0.118]] : [[0.178, -0.004], [0.255, 0.004], [0.258, 0.014], [0.182, 0.016], [0.177, 0.09], [0.13, 0.142], [0, 0.146]], 18), WHITE, 2);
  add(top([[0.186, 0.018], [0.184, 0.052]], 2), female ? [0.75, 0.5, 0.56] : soldier ? [0.4, 0.33, 0.22] : [0.2, 0.17, 0.16]);
  if (female) for (let i = 0; i < 7; i++) { const a = 0.5 + i * 0.42; add(egg(Math.cos(a) * 0.2 - 0.012, at + 0.155 + 0.02 * (i % 2) + Math.cos(a) * 0.018, Math.sin(a) * 0.19, 0.042, 0.036, 0.042), i % 3 ? [0.96, 0.87, 0.86] : [0.45, 0.55, 0.34]); }
  // To sit, the lap comes forward and the shins hang down
  if (sits) for (let i = 0; i < p.length; i += 3) if (p[i + 1] < 0.86) { const u = (0.86 - p[i + 1]) / 0.86, f = Math.min(1, u / 0.5); p[i] = p[i] * (female ? 0.72 : 0.9) + 0.4 * f * (2 - f); p[i + 1] = 0.86 - 0.1 * f - Math.max(0, u - 0.46) * 0.76; p[i + 2] *= female ? 0.66 : 1; }
  const body = new THREE.InstancedBufferGeometry();
  body.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); body.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); body.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); body.setAttribute("tint", new THREE.Float32BufferAttribute(t, 1)); body.setAttribute("rig", new THREE.Float32BufferAttribute(r, 4));
  const h = skull(L, 30, 22).translate(0, at, 0), face = new THREE.InstancedBufferGeometry(), count = h.attributes.position.count;
  face.index = h.index; for (const k of ["position", "normal", "color", "uv"]) face.setAttribute(k, h.attributes[k] as THREE.BufferAttribute);
  face.setAttribute("rig", new THREE.Float32BufferAttribute(new Float32Array(count * 4).map((_, i) => (i % 4 ? 0 : 11)), 4)); face.setAttribute("tint", new THREE.Float32BufferAttribute(new Float32Array(count).fill(4), 1));
  return { body, face };
}
/** One friendly face each for the men and the women nearby, on plain skin that is tinted for each person. */
export function neighborFace(female: boolean) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  paintFace(c.getContext("2d")!, { ...LOOKS[female ? "mrsbell" : "kerr"], skin: [0.98, 0.98, 0.98] }, { blink: 0, brow: 0.15, gx: 0, gy: 0, smile: 1, m: SHUT });
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}

/** The young oak of 1912. */
export function makeSapling(paints: Paints) {
  const leaf: RGB[] = [[0.36, 0.52, 0.27], [0.45, 0.6, 0.32], [0.4, 0.55, 0.34]], bark: RGB = [0.45, 0.35, 0.27], m = new Clay().add(new THREE.CylinderGeometry(0.014, 0.028, 1.55, 12).translate(0, 0.77, 0), bark).egg(0, 0.02, 0, 0.42, 0.1, 0.42, [0.42, 0.3, 0.21]).add(new THREE.CylinderGeometry(0.018, 0.018, 1.2, 10).translate(0.16, 0.6, 0.1), [0.62, 0.45, 0.3]);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, h = 0.85 + i * 0.075; m.add(new THREE.CylinderGeometry(0.005, 0.009, 0.3, 6).translate(0, 0.15, 0).rotateZ(-0.95).rotateY(a).translate(0, h, 0), bark); }
  for (let i = 0; i < 150; i++) { const a = i * 2.4, t = i / 150, h = 0.88 + t * 0.85, r = (0.1 + 0.24 * ((i * 7) % 10) / 10) * Math.sin((t * 0.86 + 0.14) * Math.PI) ** 0.6; m.add(new THREE.SphereGeometry(1, 8, 6).scale(0.055, 0.009, 0.029).rotateZ(((i * 13) % 10) / 10 - 0.6).rotateY(-a).translate(Math.cos(a) * r, h, Math.sin(a) * r), leaf[i % 3]); }
  return m.mesh(paints.plain);
}
