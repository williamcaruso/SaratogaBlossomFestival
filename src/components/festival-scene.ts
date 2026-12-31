import * as THREE from "three";
import SITES from "@/content/festival-grounds.json";
import { SHOWS, type Ground, type Show } from "@/content/festival-scenes";
import type { P3, Part } from "@/content/film";
import { makeActor, makeNeighbor, makePaints, makeSapling, neighborFace, type Actor } from "./film-actors";
import { COL as TINTS, DRIVEN, FEST_VERT, Kit } from "./festival-shapes";
import { SHUT, type Mouth } from "@/content/film-mouths";

/** Everything here is in metres round the middle of the ground: x east, z south. */
export const RADIUS = 370;
type P2 = readonly [number, number];
type Site = { lon: number; lat: number; road: number[][]; roads: number[][][]; creek: number[][][] };
const SITE = SITES as unknown as Record<Ground, Site>;
/** Which way the audience sits from the stage (radians, 0 east, clockwise from above), how high the bowl rises, and where the cars park. */
const LAY: Record<Ground, { face: number; bowl: number; park: P2; parkAt: number; eye: number }> = {
  school: { face: -0.6, bowl: 1.5, park: [70, 60], parkAt: 0.8, eye: -0.32 },
  green: { face: 0.5, bowl: 0.5, park: [75, -55], parkAt: 0.4, eye: -1.15 },
  glen: { face: Math.PI + 0.45, bowl: 8, park: [40, 82], parkAt: -0.65, eye: 0.95 },
  knolls: { face: Math.PI + 0.1, bowl: 5, park: [-20, 118], parkAt: 0, eye: 0.98 },
};

const COL = { ...TINTS, blue: [0.22, 0.29, 0.47], bloom: [0.98, 0.93, 0.92], pink: [0.95, 0.74, 0.79], canvas: [0.9, 0.86, 0.76] };
type C = keyof typeof TINTS;

const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

const SHADE_V = /* glsl */ `
  uniform float uShow; in vec4 iQ; out vec2 vQ; out float vA;
  void main() { vQ = position.xz; vA = uShow; vec3 p = vec3(position.x * iQ.w, 0.0, position.z * iQ.w); p.xz += vec2(-0.45, -0.36) * iQ.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(iQ.xyz + p, 1.0); }
`;
const SHADE_F = /* glsl */ `precision highp float; uniform float uSoft; in vec2 vQ; in float vA; out vec4 o; void main() { o = vec4(0.1, 0.1, 0.05, vA * uSoft * (1.0 - smoothstep(0.35, 1.0, length(vQ)))); }`;

const SHAPES: Record<string, () => Kit> = {
  ...DRIVEN,
  tree: () => new Kit().drum(0, 0, 0, 0.1, 0.17, 1.5, "bark", 0, 5).ball(0, 2.7, 0, 1.45, "bloom", 1, 1, 0.8).ball(1, 2.3, 0.4, 1.05, "bloom", 2, 1, 0.8).ball(-0.8, 2.35, 0.7, 1.05, "bloom", 1, 1, 0.8).ball(-0.2, 2.3, -1, 1.1, "bloom", 2, 1, 0.8),
  oak: () => new Kit().drum(0, 0, 0, 0.3, 0.5, 3, "bark", 0, 6).ball(0, 5.2, 0, 3, "leaf", 1, 1, 0.75).ball(2.3, 4.4, 0.8, 2.2, "leaf", 2, 1, 0.75).ball(-1.9, 4.5, 1.4, 2.3, "leaf", 1, 1, 0.75).ball(-0.4, 4.5, -2.3, 2.3, "leaf", 2, 1, 0.75),
  bench: () => new Kit().box(0, 0.35, 0, 0.35, 0.08, 5, "wood").box(0, 0, 2, 0.3, 0.35, 0.1, "wood").box(0, 0, -2, 0.3, 0.35, 0.1, "wood"),
  blanket: () => new Kit().box(0, 0.05, 0, 2.6, 0.04, 2.2, "white", 1).box(0.4, 0.08, 0.2, 0.5, 0.3, 0.35, "straw"),
  platform: () => {
    const k = new Kit().box(0, 0.98, 0, 7.1, 0.12, 11.1, "plank").box(0, 0, 0, 6.7, 0.98, 10.7, [0.36, 0.28, 0.21]);
    for (let i = 0; i < 24; i++) k.box(-3.4 + i * 0.295, 1.095, 0, 0.012, 0.012, 11, "bark");
    // Bunting in swags along the front, with a rosette where they meet
    for (let i = 0; i < 6; i++) {
      const z = -4.58 + i * 1.833;
      for (const [q, c, o] of [[0.9, "red", 0], [0.66, "white", 0.015], [0.4, "blue", 0.03]] as const) k.add(new THREE.CircleGeometry(q, 20, Math.PI, Math.PI).rotateY(Math.PI / 2).translate(3.57 + o, 1.08, z), c);
      for (let f = 1; f < 6; f++) k.bar([3.61, 1.07, z], [3.61, 1.08 - Math.sin((f / 6) * Math.PI) * 0.87, z + Math.cos((f / 6) * Math.PI) * 0.87], 0.008, [0.45, 0.28, 0.27], 0, 4);
    }
    for (let i = 0; i < 7; i++) k.add(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 12).rotateZ(Math.PI / 2).translate(3.64, 1.05, -5.5 + i * 1.833), i % 2 ? "white" : "red").add(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10).rotateZ(Math.PI / 2).translate(3.65, 1.05, -5.5 + i * 1.833), "blue");
    // The speaker's stand, a pitcher, and steps at the side
    k.box(1.8, 1.1, 0, 0.42, 1.0, 0.62, "leather").box(1.78, 2.1, 0, 0.56, 0.06, 0.76, "wood").drum(1.9, 2.16, 0.22, 0.06, 0.07, 0.17, "white", 0, 10);
    for (let i = 0; i < 4; i++) k.box(-1.5, 0, 5.65 + i * 0.3, 1.5, 0.92 - i * 0.23, 0.3, "plank");
    return k;
  },
  piano: () => new Kit().box(0, 0.4, 0, 0.7, 0.95, 1.6, "dark").box(-0.5, 0.65, 0, 0.5, 0.12, 1.5, "dark"),
  column: () => new Kit().box(0, 0, 0, 1.25, 0.5, 1.25, "white").drum(0, 0.5, 0, 0.38, 0.48, 6.3, "white", 0, 12).box(0, 6.8, 0, 1.15, 0.4, 1.15, "white").ball(0, 7.6, 0, 0.55, "bloom", 0, 1),
  garland: () => new Kit().ball(0, 0, -2, 0.42, "leaf").ball(0, -0.5, -1, 0.42, "pink").ball(0, -0.7, 0, 0.45, "leaf").ball(0, -0.5, 1, 0.42, "pink").ball(0, 0, 2, 0.42, "leaf"),
  bush: () => new Kit().ball(0, 0.6, 0, 0.8, "bloom", 1, 1).ball(0.6, 0.45, 0.4, 0.55, "leaf", 0, 1).ball(-0.5, 0.5, -0.5, 0.6, "pink", 0, 1),
  balloon: () => new Kit().ball(0, 11, 0, 4.6, "cream", 0, 2, 1.1).drum(0, 4.4, 0, 2, 0.8, 2.6, "cream", 0, 12).box(0, 2, 0, 1.3, 1, 1.3, "straw").box(0.6, 3, 0.6, 0.05, 1.8, 0.05, "dark").box(-0.6, 3, -0.6, 0.05, 1.8, 0.05, "dark").box(0, 0, 0, 0.06, 2, 0.06, "dark"),
  kite: () => new Kit().add(new THREE.OctahedronGeometry(1).scale(1, 1.35, 0.08), "red", 1).box(0, -4.2, 0, 0.12, 3, 0.05, "white"),
  maypole: () => { const k = new Kit().drum(0, 0, 0, 0.1, 0.14, 7.5, "white", 0, 7).ball(0, 7.6, 0, 0.5, "pink", 0, 1); const c: C[] = ["pink", "blue", "white", "gold"]; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; k.add(new THREE.BoxGeometry(0.09, 8.3, 0.04).rotateZ(0.7).translate(2.65, 4.2, 0).rotateY(-a), c[i % 4]); } return k; },
  throne: () => new Kit().box(0, 0, 0, 6, 0.4, 7, "wood").box(-0.7, 0.4, 0, 3.4, 0.5, 4, "white").box(-1.6, 0.9, 0, 0.4, 2.6, 1.6, "gold").box(-1, 0.9, 0, 1, 0.6, 1.4, "gold").ball(-1.6, 3.7, 0, 0.7, "bloom", 0, 1).ball(-1.6, 3.2, 1, 0.6, "pink", 0, 1).ball(-1.6, 3.2, -1, 0.6, "pink", 0, 1),
  ship: () => new Kit().box(0, 0.25, 0, 6, 1.1, 2.2, "white").add(new THREE.CylinderGeometry(1.1, 0.9, 1.1, 3).translate(-3.2, 0.8, 0), "white").box(0.4, 1.35, 0, 1.9, 1, 1.5, "white").box(-1.8, 1.3, 0, 0.09, 4.6, 0.09, "wood").box(2.4, 1.3, 0, 0.09, 4, 0.09, "wood").box(-1.35, 4.9, 0, 0.85, 0.55, 0.05, "red", 1).box(2.8, 4.4, 0, 0.75, 0.5, 0.05, "blue", 1).box(0.3, 5.1, 0, 4.2, 0.05, 0.05, "bloom").box(0, 0.8, 1.13, 6, 0.25, 0.05, "pink").box(0, 0.8, -1.13, 6, 0.25, 0.05, "pink"),
  horn: () => new Kit().add(new THREE.CylinderGeometry(0.12, 1.35, 4.9, 14, 1).rotateZ(Math.PI / 2 - 0.12).translate(1.6, 3.1, 0), "gold").box(-0.6, 0, 0.6, 0.15, 2.9, 0.15, "wood").box(-0.6, 0, -0.6, 0.15, 2.9, 0.15, "wood").box(2.4, 0, 0, 0.15, 2.6, 0.15, "wood").box(-1.6, 0, 0, 1, 1, 1.2, "wood"),
  stand: () => new Kit().box(0, 0, 0, 3.4, 1.1, 8, "white").box(-1.5, 1.1, 0, 0.2, 1.6, 8, "white").box(1.5, 1.1, 3.8, 0.15, 1.6, 0.15, "wood").box(1.5, 1.1, -3.8, 0.15, 1.6, 0.15, "wood").box(0.1, 2.7, 0, 4.4, 0.18, 8.8, "red").box(1.9, 2.9, 0, 0.12, 0.9, 6.5, "gold"),
  gate: () => new Kit().box(0, 0, -5.5, 1.3, 7, 1.3, "white").box(0, 0, 5.5, 1.3, 7, 1.3, "white").box(0, 0, -7.6, 0.9, 5, 0.9, "white").box(0, 0, 7.6, 0.9, 5, 0.9, "white").box(0, 6.4, 0, 1.1, 1.7, 13.4, "white").box(0.58, 6.85, 0, 0.06, 0.7, 10, "gold").box(-0.58, 6.85, 0, 0.06, 0.7, 10, "gold").box(0, 8.1, 0, 1.4, 0.25, 14, "white"),
  arch: () => { const k = new Kit(); for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; k.ball(0, Math.sin(a) * 3, Math.cos(a) * 1.9, 0.62, i % 3 ? "leaf" : "bloom", 0, 1); } return k; },
  flagpole: () => new Kit().drum(0, 0, 0, 0.07, 0.12, 11, "white", 0, 6).box(1.4, 9.1, 0, 2.7, 1.6, 0.05, "white").box(1.4, 9.1, 0, 2.7, 0.22, 0.07, "red").box(1.4, 10.5, 0, 2.7, 0.22, 0.07, "red").box(1.4, 9.8, 0, 0.5, 0.5, 0.09, "blue"),
  riser: () => new Kit().box(0, 0, 0, 1.15, 1, 1, "wood"),
};

type Put = { x: number; z: number; y?: number; turn?: number; s?: number; sx?: number; sy?: number; sz?: number; sway?: boolean; a?: readonly number[]; b?: readonly number[]; shade?: number;
  /** How far it has gone, its gait, the slope it is on, how it leans, and a number of its own: see FEST_VERT. */
  gone?: number; gait?: number; pitch?: number; lean?: number; own?: number };
type Mover = { shape: string; list: Put[]; step: (t: number, p: Put, i: number) => void };

const SUITS = [[0.17, 0.16, 0.17], [0.24, 0.22, 0.22], [0.31, 0.26, 0.21], [0.2, 0.22, 0.28], [0.4, 0.36, 0.31]];
const GOWNS = [[0.95, 0.93, 0.88], [0.93, 0.89, 0.8], [0.86, 0.82, 0.8], [0.62, 0.66, 0.72], [0.36, 0.33, 0.36], [0.85, 0.7, 0.7]];
const BRIGHT = [[0.83, 0.55, 0.55], [0.5, 0.63, 0.69], [0.86, 0.77, 0.5], [0.56, 0.66, 0.5], [0.93, 0.9, 0.83], [0.32, 0.31, 0.38]];
const HATS = [[0.85, 0.75, 0.52], [0.2, 0.18, 0.17], [0.93, 0.89, 0.8], [0.45, 0.34, 0.26], [0.75, 0.55, 0.56]];

const KHAKI = [0.5, 0.44, 0.3];

/** March 31, 1912: neighbors round a young oak at the school. The numbers are a guess. */
const PLANTING: Show = { ...SHOWS[1911], crowd: 150, stage: "none", chorus: 0, band: 0, dancers: 0, props: ["planting"] };

export type Festival = { group: THREE.Group; show: (year: number, o?: { cast?: Part[]; planting?: boolean; rain?: boolean }) => void;
  /** A place by the stage, or by someone in the cast, in the units of the wide view. */
  point: (p: P3, on?: string) => THREE.Vector3; talk: (id: string | null, mouth?: Mouth) => void; update: (t: number, dt: number) => boolean; site: () => Ground; sky: () => Show["sky"]; dispose: () => void };
type Tools = { common: string; shared: Record<string, THREE.IUniform>; flat: string; ground: string; groundVert: string; textures: Record<string, THREE.IUniform>; M: number; stretch: number; W: number; D: number; world: (lon: number, lat: number) => P2; height: (x: number, z: number) => number; orchard: ArrayBuffer; trees: ArrayBuffer; y0: number; small: boolean; still: boolean };

export function makeFestival(k: Tools): Festival {
  const group = new THREE.Group();
  group.scale.setScalar(k.M);
  const uni = { ...k.shared, uTime: { value: 0 }, uShow: { value: 0 }, uDark: { value: 1 }, uSoft: { value: 0.42 } };
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FEST_VERT(k.common), fragmentShader: k.flat, uniforms: uni, side: THREE.DoubleSide });
  const faces = [false, true].map((f) => { let m: THREE.ShaderMaterial | null = null; return () => (m ??= new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { FACE: 1 }, vertexShader: FEST_VERT(k.common).replace("in vec2 uv;", ""), fragmentShader: k.flat.replace("void main()", "uniform sampler2D uFace; in vec2 vU; void main()").replace("vC * vL", "vC * texture(uFace, clamp(vU, 0.002, 0.998)).rgb * vL"), uniforms: { ...uni, uFace: { value: neighborFace(f) } } })); });
  let used = false;
  const shadeMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SHADE_V, fragmentShader: SHADE_F, uniforms: uni, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = k.small ? 1024 : 2048;
  const paint = new THREE.CanvasTexture(canvas);
  paint.anisotropy = 8;
  paint.flipY = false;
  paint.premultiplyAlpha = true;
  const patchMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: k.groundVert, fragmentShader: k.ground, defines: { PATCH: 1 }, uniforms: { ...k.shared, ...k.textures, uPaint: { value: paint }, uDark: uni.uDark } });
  const skin = makePaints(uni, !k.small);
  let lips: Mouth = SHUT;
  let chased = -1, began = -1;
  let ride: (t: number) => void = () => {};
  let where: (p: P3) => THREE.Vector3 = () => new THREE.Vector3();
  let live: THREE.Mesh[] = [], actors: { a: Actor; part: Part }[] = [], speaker: string | null = null, movers: { m: Mover; at: THREE.InstancedBufferAttribute; go: THREE.InstancedBufferAttribute; dim?: THREE.InstancedBufferAttribute }[] = [], now: Ground = "school", weather: Show["sky"] = "sun";

  // Rain, drawn round the ground.
  const drops = new Float32Array((k.small ? 1500 : 4000) * 6), rr = rng(5);
  for (let i = 0; i < drops.length; i += 6) { const x = (rr() - 0.5) * 420, y = rr() * 120, z = (rr() - 0.5) * 420; drops.set([x, y, z, x + 0.5, y + 3.4, z + 0.3], i); }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute("position", new THREE.BufferAttribute(drops, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: "#dfe8ea", transparent: true, opacity: 0.7 }));
  rain.frustumCulled = false;

  const clear = () => { for (const m of live) { group.remove(m); m.geometry.dispose(); } live = []; movers = []; chased = began = -1; for (const { a } of actors) { group.remove(a.group); a.dispose(); } actors = []; };

  const show: Festival["show"] = (year, o = {}) => {
    const S: Show = o.planting ? PLANTING : o.rain ? { ...SHOWS[year], sky: "rain", crowd: 90 } : SHOWS[year], site = SITE[S.ground], L = LAY[S.ground], R = rng(year * 7919);
    clear();
    now = S.ground; weather = S.sky;
    uni.uDark.value = S.sky === "rain" ? 0.66 : S.sky === "cloud" ? 0.83 : 1;
    uni.uSoft.value = S.sky === "sun" || S.sky === "wind" ? 0.42 : 0.15;
    const [wx, wz] = k.world(site.lon, site.lat), h0 = k.height(wx, wz);
    group.position.set(wx, h0, wz);
    const F = [Math.cos(L.face), Math.sin(L.face)] as const, side = [-F[1], F[0]] as const;
    /** From the stage: `out` toward the audience, `off` to one side. */
    const at = (out: number, off: number): P2 => [F[0] * out + side[0] * off, F[1] * out + side[1] * off];
    const bowl = L.bowl * (S.stage === "none" ? 0.3 : 1);
    const lift = (x: number, z: number) => { const o = x * F[0] + z * F[1], f = x * side[0] + z * side[1], r = Math.hypot(x, z); return o < 0 ? 0 : bowl * smooth(16, 88, r) * smooth(0.12, 0.6, o / (r + 1)) * (1 - smooth(105, 175, r)) * (Math.abs(f) < 200 ? 1 : 0); };
    // The stage and its floor stand on level ground.
    const natural = (x: number, z: number) => (k.height(wx + x * k.M, wz + z * k.M) - h0) / k.M;
    const own0 = (x: number, z: number) => { const r = Math.hypot(x, z), f = 1 - smooth(9, 26, r); return natural(x, z) * (1 - f) + lift(x, z); };

    // --- the road, its corners eased, and the electric line beside it on a level bed of its own
    const ease = (p: number[][]) => { for (let q = 0; q < 2; q++) p = p.flatMap((a, i) => { const b = p[i + 1]; return !b ? [a] : [...(i ? [] : [a]), [a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]]; }); return p; };
    const path = (p: number[][]) => {
      const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      const total = cum[cum.length - 1], at = (d: number, off = 0): [number, number, number] => { let i = 1, j = cum.length - 1; while (i < j) { const h = (i + j) >> 1; if (cum[h] < d) i = h + 1; else j = h; } const a = p[i - 1], b = p[i], l = cum[i] - cum[i - 1] || 1, t = (d - cum[i - 1]) / l, ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; return [a[0] + (b[0] - a[0]) * t - uz * off, a[1] + (b[1] - a[1]) * t + ux * off, Math.atan2(uz, ux)]; };
      const inside = Array.from({ length: Math.ceil(total / 2) }, (_, i) => i * 2).filter((d) => { const [x, z] = at(d); return Math.hypot(x, z) < RADIUS - 20; }), d0 = inside[0] ?? 0, d1 = inside[inside.length - 1] ?? 0;
      // Where it passes nearest the middle, counted from where it comes into sight
      const mid = inside.reduce((b, d) => { const [x, z] = at(d), [u, v] = at(b); return Math.hypot(x, z) < Math.hypot(u, v) ? d : b; }, d0) - d0;
      return { at, total, inside, d0, d1, mid, span: Math.max(20, d1 - d0) };
    };
    const way = path(ease(site.road)), rails = year >= 1904 && year <= 1932 && S.ground !== "knolls", away = S.ground === "glen" ? -1 : 1;
    const bed: number[][] = [];
    if (rails) {
      for (let d = 0; d < way.total; d += 4) { const [x, z] = way.at(d, 7.2 * away); bed.push([x, z, own0(x, z)]); }
      // Iron wheels cannot climb steep grades, so the line cuts through the rises and fills the dips.
      for (let q = 0; q < 3; q++) { const y = bed.map((b) => b[2]); bed.forEach((b, i) => { let sum = 0, n = 0; for (let j = Math.max(0, i - 7); j <= Math.min(y.length - 1, i + 7); j++) { sum += y[j]; n++; } b[2] = sum / n; }); }
    }
    const line = rails ? path(bed) : null, bedY = (d: number) => { const u = Math.max(0, Math.min(bed.length - 1.001, (d / line!.total) * (bed.length - 1))), i = u | 0; return bed[i][2] + (bed[i + 1][2] - bed[i][2]) * (u - i); };
    const raw = (x: number, z: number) => {
      const y = own0(x, z); let near = 1e9, top = 0;
      for (let i = 1; i < bed.length; i++) { const a = bed[i - 1], b = bed[i]; if (Math.abs(a[0] - x) > 40 || Math.abs(a[1] - z) > 40) continue; const ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1))), d = Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t); if (d < near) { near = d; top = a[2] + (b[2] - a[2]) * t; } }
      const w = 1 - smooth(12, 30, near); return y * (1 - w) + (top - 0.3) * w;
    };
    // Everything stands on the ground as it is drawn, facet by facet, so that nothing floats or sinks.
    const N = k.small ? 120 : 220, cell = (RADIUS * 2) / N, high = new Float32Array((N + 1) ** 2);
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) high[j * (N + 1) + i] = raw(i * cell - RADIUS, j * cell - RADIUS);
    const g = (x: number, z: number) => { const u = Math.max(0, Math.min(N - 0.001, (x + RADIUS) / cell)), v = Math.max(0, Math.min(N - 0.001, (z + RADIUS) / cell)), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * (N + 1) + i, A = high[o], B = high[o + N + 1], C = high[o + N + 2], D = high[o + 1]; return a + b < 1 ? A + (D - A) * a + (B - A) * b : C + (B - C) * (1 - a) + (D - C) * (1 - b); };

    where = ([out, off, up]) => { const [x, z] = at(out, off); return new THREE.Vector3(x, g(x, z) + up, z); };

    const put = (shape: string, list: Put[], step?: Mover["step"]) => {
      if (!list.length) return;
      if (/^(man2|woman2|soldier2|manSits|womanSits)$/.test(shape)) { used = true; const f = shape.startsWith("woman"), { body, face } = makeNeighbor(f, shape === "soldier2", shape.endsWith("Sits")); lay(body, mat, shape, list, step); return lay(face, faces[+f](), shape, list, step, true); }
      lay(SHAPES[shape]().geo(), mat, shape, list, step);
    };
    const lay = (geo: THREE.InstancedBufferGeometry, paintwork: THREE.ShaderMaterial, shape: string, list: Put[], step?: Mover["step"], bare = false) => {
      const n = list.length, P = new Float32Array(n * 4), Z = new Float32Array(n * 4), A = new Float32Array(n * 3), B = new Float32Array(n * 3), G = new Float32Array(n * 4);
      list.forEach((p, i) => { P.set([p.x, p.y ?? g(p.x, p.z), p.z, p.turn ?? 0], i * 4); const s = p.s ?? 1; Z.set([s * (p.sx ?? 1), s * (p.sy ?? 1), s * (p.sz ?? 1), p.lean ? -p.lean : p.sway && !k.still ? 1 + (Math.abs(p.x * 7.3 + p.z * 3.1) % 6) : 0], i * 4); const q = Math.sin(i * 12.9898 + p.x * 78.233 + p.z * 37.719) * 43758.5453; G.set([p.gone ?? 0, p.gait ?? 0, p.pitch ?? 0, p.own ?? q - Math.floor(q)], i * 4); A.set(p.a ?? COL.white, i * 3); B.set(p.b ?? COL.straw, i * 3); });
      const iP = new THREE.InstancedBufferAttribute(P, 4), iM = new THREE.InstancedBufferAttribute(G, 4);
      geo.setAttribute("iP", iP); geo.setAttribute("iM", iM); geo.setAttribute("iS", new THREE.InstancedBufferAttribute(Z, 4)); geo.setAttribute("iA", new THREE.InstancedBufferAttribute(A, 3)); geo.setAttribute("iB", new THREE.InstancedBufferAttribute(B, 3));
      geo.instanceCount = n;
      const m = new THREE.Mesh(geo, paintwork); m.frustumCulled = false; group.add(m); live.push(m);
      const mover: (typeof movers)[number] | null = step ? { m: { shape, list, step }, at: iP, go: iM } : null;
      if (mover) movers.push(mover);
      const dark = bare ? [] : list.filter((p) => p.shade);
      if (dark.length) {
        const q = new THREE.InstancedBufferGeometry(), pl = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
        q.index = pl.index; q.setAttribute("position", pl.attributes.position);
        const iQ = new THREE.InstancedBufferAttribute(new Float32Array(dark.flatMap((p) => [p.x, (p.y ?? g(p.x, p.z)) + 0.12, p.z, p.shade!])), 4);
        q.setAttribute("iQ", iQ); if (mover && dark.length === n) mover.dim = iQ;
        q.instanceCount = dark.length;
        const w = new THREE.Mesh(q, shadeMat); w.frustumCulled = false; w.renderOrder = 2; group.add(w); live.push(w);
      }
    };

    // --- the ground itself
    const land = new THREE.PlaneGeometry(RADIUS * 2, RADIUS * 2, N, N).rotateX(-Math.PI / 2), lp = land.attributes.position as THREE.BufferAttribute, luv = land.attributes.uv as THREE.BufferAttribute, own = new Float32Array(lp.count * 2);
    for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), z = lp.getZ(i); lp.setY(i, high[i]); own.set([x / (RADIUS * 2) + 0.5, z / (RADIUS * 2) + 0.5], i * 2); luv.setXY(i, (wx + x * k.M) / k.W + 0.5, 0.5 - (wz + z * k.M) / k.D); }
    land.computeVertexNormals();
    land.setAttribute("own", new THREE.BufferAttribute(own, 2));
    const lm = new THREE.Mesh(land, patchMat); lm.frustumCulled = false; group.add(lm); live.push(lm);

    const roads = [site.road, ...site.roads], cx = canvas.getContext("2d")!, px = canvas.width / (RADIUS * 2), Q = (v: number) => (v + RADIUS) * px;
    cx.clearRect(0, 0, canvas.width, canvas.width);
    const stroke = (p: number[][], w: number, c: string) => { cx.strokeStyle = c; cx.lineWidth = w * px; cx.lineCap = cx.lineJoin = "round"; cx.beginPath(); p.forEach(([a, b], i) => (i ? cx.lineTo(Q(a), Q(b)) : cx.moveTo(Q(a), Q(b)))); cx.stroke(); };
    const blot = (x: number, z: number, r: number, c: string) => { const q = cx.createRadialGradient(Q(x), Q(z), 0, Q(x), Q(z), r * px); q.addColorStop(0, c); q.addColorStop(1, c.replace(/[\d.]+\)$/, "0)")); cx.fillStyle = q; cx.fillRect(Q(x - r), Q(z - r), r * 2 * px, r * 2 * px); };
    for (const c of site.creek) { stroke(c, 12, "rgba(66,84,44,0.5)"); stroke(c, 3.2, "rgba(84,120,112,0.9)"); }
    const paved = year > 1915, rc = S.sky === "rain" ? "rgb(122,100,76)" : paved ? "rgb(158,150,136)" : "rgb(193,166,125)";
    for (const r of roads) stroke(r === site.road ? ease(r) : r, r === site.road ? 10 : 6.5, rc);
    // Ruts worn by the wheels
    if (!paved) for (const d of [-3.4, -1.75, 1.75, 3.4]) stroke(Array.from({ length: Math.ceil(way.total / 4) }, (_, i) => way.at(i * 4, d).slice(0, 2)), 0.3, S.sky === "rain" ? "rgba(88,72,54,0.75)" : "rgba(160,132,94,0.75)");
    if (rails) { stroke(bed, 5.4, "rgba(150,132,106,0.9)"); stroke(bed, 3.6, "rgba(120,108,94,0.95)"); }
    const [ex, ez] = at(12, 0);
    blot(ex, ez, 26, "rgba(196,170,128,0.85)");
    if (S.props.includes("autos")) blot(L.park[0], L.park[1], 60, "rgba(176,156,112,0.55)");
    paint.needsUpdate = true;

    // --- distances to roads and creeks, to keep trees and people off them
    const segs = roads.flatMap((r) => r.slice(1).map((b, i) => [r[i], b])), track = bed.slice(1).map((b, i) => [bed[i], b]), wet = site.creek.flatMap((r) => r.slice(1).map((b, i) => [r[i], b]));
    const gap = (x: number, z: number, list: number[][][]) => { let d = 1e9; for (const [a, b] of list) { const ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t)); } return d; };
    const cars = S.props.includes("autos") ? Math.min(year === 1917 || year === 1921 || year === 1920 || year >= 1928 && year < 1934 ? 420 : 260, k.small ? 200 : 420) : year >= 1910 ? 40 : year >= 1905 ? 8 : 0;
    const parked = (x: number, z: number) => cars > 40 && Math.abs(x - L.park[0]) < 62 && Math.abs(z - L.park[1]) < 46;
    // Nothing tall between the visitor and the show.
    const ea = L.face + L.eye, sight = (x: number, z: number) => { const o = x * Math.cos(ea) + z * Math.sin(ea), f = Math.abs(z * Math.cos(ea) - x * Math.sin(ea)); return o > 20 && o < 200 && f < 16 + o * 0.32; };
    const venue = (x: number, z: number) => { const o = x * F[0] + z * F[1], r = Math.hypot(x, z); return r < 34 || (o > -6 && r < (S.stage === "none" ? 60 : 98) && o / r > 0.25); };

    // --- trees, set out from the same record as the wide view, at their true size
    const read = (buf: ArrayBuffer, each: number, spread: number, oak: boolean) => {
      const v = new DataView(buf), out: Put[] = [], leaf = [[0.27, 0.38, 0.2], [0.36, 0.45, 0.24], [0.3, 0.4, 0.26]];
      for (let o = 0; o + 8 <= buf.byteLength; o += 8) {
        const x = ((v.getUint16(o, true) / 65535 - 0.5) * k.W - wx) / k.M, z = ((0.5 - v.getUint16(o + 2, true) / 65535) * k.D - wz) / k.M;
        if (x * x + z * z > (RADIUS + 4) ** 2 || v.getUint8(o + 4) + k.y0 > year || v.getUint8(o + 5) + k.y0 <= year || (oak && v.getUint8(o + 7) > 1.5)) continue;
        for (let i = 0; i < each * each; i++) {
          const a = x + ((i % each) - (each - 1) / 2) * spread + (R() - 0.5) * (oak ? 9 : 0.7), b = z + (((i / each) | 0) - (each - 1) / 2) * spread + (R() - 0.5) * (oak ? 9 : 0.7);
          if (venue(a, b) || sight(a, b) || parked(a, b) || gap(a, b, segs) < 8 || gap(a, b, track) < 14 || gap(a, b, wet) < 5 || (S.ground === "school" && Math.hypot(a + 34, b - 6) < 24)) continue;
          const s = 0.8 + R() * 0.45, tone = R();
          out.push(oak ? { x: a, z: b, s: s * 1.05, turn: R() * 6, a: leaf[(R() * 3) | 0], b: leaf[(R() * 3) | 0], shade: 4.4 * s } : { x: a, z: b, s, turn: R() * 6, a: [0.98, 0.94 - tone * 0.08, 0.93 - tone * 0.06], b: [0.97, 0.86 - tone * 0.05, 0.88], shade: 2.3 * s });
        }
      }
      return out;
    };
    const bloom = read(k.orchard, k.small ? 2 : 3, k.small ? 12 : 8, false), oaks = read(k.trees, 2, 17, true);
    // Blossom round the edge of the ground, where the photographs show it.
    for (let i = 0; i < 70; i++) { const a = R() * 6.283, r = 100 + R() * 40, x = Math.cos(a) * r, z = Math.sin(a) * r; if (!venue(x, z) && !sight(x, z) && !parked(x, z) && gap(x, z, segs) > 8 && gap(x, z, track) > 14 && gap(x, z, wet) > 6) bloom.push({ x, z, s: 0.9 + R() * 0.4, turn: R() * 6, a: [0.98, 0.92, 0.91], b: [0.96, 0.84, 0.87], shade: 2.4 }); }
    put("tree", bloom); put("oak", oaks);

    // --- people
    const men: Put[] = [], women: Put[] = [], sat: Put[] = [], satW: Put[] = [], late = year >= 1927, pick = <T,>(l: readonly T[]) => l[(R() * l.length) | 0];
    const person = (x: number, z: number, turn: number, o: Partial<Put> & { sit?: boolean } = {}) => {
      const f = R() < 0.52, { sit, ...rest } = o, p: Put = { x, z, turn, s: 1.12 * (0.9 + R() * 0.18), sway: true, shade: 0.75, a: f ? pick(late ? BRIGHT : GOWNS) : pick(SUITS), b: pick(HATS), ...rest };
      // Here and there somebody claps, and a few wave.
      const mood = Math.abs(Math.sin(x * 91.7 + z * 47.3) * 917) % 1; if (S.sky !== "rain") p.gait = mood < 0.13 ? 4 : !sit && mood < 0.17 ? 5 : 0;
      (sit ? (f ? satW : sat) : f ? women : men).push(p);
    };
    const cap = k.small ? 900 : 2600, want = S.props.includes("indoors") ? 14 : Math.min(cap, S.crowd > 3000 ? 1500 + (S.crowd - 3000) * 0.16 : S.crowd * 0.75, S.crowd);
    const look = (x: number, z: number) => Math.atan2(-z, -x);
    const inStage = S.stage !== "none";
    for (let i = 0, tries = 0; i < want && tries < want * 6; tries++) {
      const wander = R() < (inStage ? 0.05 : 0.2), spread = inStage ? 1.02 : 3.14, a = (R() - 0.5) * 2 * spread;
      // Rows on the slope; closer rows fill first.
      const r = wander ? 30 + R() * R() * 120 : inStage ? (S.band ? 25 : 18) + Math.round((Math.pow(R(), 0.72) * Math.min(72, 20 + want / 34)) / 1.7) * 1.7 : S.props.includes("planting") ? 5.5 + Math.pow(R(), 1.2) * 9 : (S.props.includes("pageant") ? 29 : 19) + Math.pow(R(), 1.3) * 34;
      const t = wander ? R() * 6.283 : a, [x, z] = at(Math.cos(t) * r, Math.sin(t) * r);
      if (gap(x, z, wet) < 5 || (wander && (parked(x, z) || Math.hypot(x, z) < 26)) || (S.ground === "school" && Math.hypot(x + 34, z - 6) < 17)) continue;
      if (!wander && Math.abs(Math.sin(t) * r) < 1.6) continue; // the aisle
      person(x, z, wander ? R() * 6.28 : look(x, z) + (R() - 0.5) * 0.4, { sit: !wander && inStage && R() < 0.86 });
      i++;
      // Those walking about go in twos and threes.
      if (wander) for (let c = 1 + R() * 2; c > 0; c--) { person(x + (R() - 0.5) * 2.4, z + (R() - 0.5) * 2.4, R() * 6.28, { s: R() < 0.25 ? 0.75 : 1.1 }); i++; }
    }
    const robe = { a: COL.white, b: [0.35, 0.26, 0.2] };

    // --- the stage
    const [sx, sz] = at(-4, 0), face = Math.atan2(F[1], F[0]);
    if (S.stage === "platform") { put("platform", [{ x: sx, z: sz, turn: face, shade: 7 }]); if (S.sky !== "rain") for (let i = 0; i < 9; i++) { const [x, z] = at(-5 + (i % 2), -4 + i); person(x, z, face, { y: g(x, z) + 1.1, shade: 0 }); } }
    if (S.stage === "tiers") {
      const rows = 9, per = Math.max(10, Math.ceil(Math.max(S.chorus, 60) / rows)), wide = per * 0.95 + 2, risers: Put[] = [];
      for (let q = 0; q < rows; q++) { const [x, z] = at(-3 - q * 1.15, 0), top = 1.1 + q * 0.5; risers.push({ x, z, y: g(sx, sz) - 0.4, turn: face, sy: top + 0.4, sz: wide, shade: q ? 0 : 8 }); for (let i = 0; i < per && q * per + i < S.chorus; i++) { const [a, b] = at(-3 - q * 1.15, (i - (per - 1) / 2) * 0.95), man = q > 6; (man ? men : women).push({ x: a, z: b, y: g(sx, sz) + top, turn: face, s: 1.12, sway: true, a: man ? COL.dark : robe.a, b: robe.b }); } }
      put("riser", risers);
      const [a, b] = at(0.6, wide / 2 - 2); put("piano", [{ x: a, z: b, y: g(a, b) + 0.1, turn: face, s: 1.2, shade: 1.6 }]);
      put("bush", Array.from({ length: 26 }, (_, i) => { const [x, z] = at(-0.6 + (R() - 0.5), (i / 25 - 0.5) * (wide + 6)); return { x, z, s: 0.9 + R() * 0.6, turn: R() * 6, a: COL.bloom, shade: 1 }; }));
    }
    if (S.stage === "columns") {
      const cols: Put[] = [], ropes: Put[] = [];
      for (let i = 0; i < 7; i++) { const [x, z] = at(-9 + Math.abs(i - 3) * 1.1, (i - 3) * 5.4); cols.push({ x, z, turn: face, y: g(sx, sz) + 0.9, shade: 1.4 }); if (i < 6) { const [a, b] = at(-9 + (Math.abs(i - 3) + Math.abs(i - 2)) * 0.55, (i - 2.5) * 5.4); ropes.push({ x: a, z: b, y: g(sx, sz) + 7, turn: face + (i < 3 ? -0.2 : 0.2) }); } }
      put("riser", [{ x: sx, z: sz, y: g(sx, sz) - 0.6, turn: face, sx: 12.5, sy: 1.5, sz: 38, shade: 18 }]); put("column", cols); put("garland", ropes);
      put("bush", Array.from({ length: 34 }, (_, i) => { const [x, z] = at(3, (i / 33 - 0.5) * 40); return { x, z, s: 0.8 + R() * 0.5, turn: R() * 6, a: COL.pink, shade: 1 }; }));
      for (let i = 0; i < S.chorus; i++) { const [x, z] = at(-6 - ((i / 20) | 0) * 1.2, ((i % 20) - 9.5) * 1.1); men.push({ x, z, y: g(sx, sz) + 0.9, turn: face, s: 1.12, sway: true, a: COL.dark, b: COL.dark }); }
    }
    if (S.band) for (let i = 0, row = 0, c = 0; i < S.band; i++) { const len = 9 + row * 4, a = (c / (len - 1) - 0.5) * 2.1, r = 7 + row * 1.9, [x, z] = at((S.stage === "platform" ? 5 : 8) + Math.cos(a) * r * 0.9, Math.sin(a) * r * 1.15); men.push({ x, z, turn: look(x, z), s: 1.12, sway: true, a: year === 1918 ? KHAKI : year === 1926 ? COL.dark : COL.blue, b: year === 1918 ? KHAKI : COL.dark, shade: 0.75 }); if (++c >= len) { c = 0; row++; } }
    // Dancers go round in rings, on the stage or on the grass.
    const pole = S.props.includes("maypole");
    if (S.dancers) {
      const rings = Math.max(1, Math.round(S.dancers / 16)), on = S.stage === "columns", per = Math.ceil(S.dancers / rings), ring = Array.from({ length: S.dancers }, (_, i) => ({ q: (i / per) | 0, i: i % per }));
      put("woman", ring.map(() => ({ x: 0, z: 0, s: on ? 1.1 : 0.95, sway: true, a: R() < 0.7 ? COL.white : COL.pink, b: COL.pink })), (t, p, i) => {
        const { q, i: j } = ring[i], w = (q % 2 ? -1 : 1) * t * 0.32 + (j / per) * 6.283, r = pole ? 5.4 : on ? 1.9 + per * 0.05 : 2.6 + per * 0.13, mid = rings === 1 ? 0 : (q / (rings - 1) - 0.5) * (on ? 27 : 13), [x, z] = at((on ? -3.4 : pole ? 0 : 3) + Math.cos(w) * r, mid + Math.sin(w) * r);
        p.x = x; p.z = z; p.y = on ? g(sx, sz) + 0.9 : g(x, z); p.turn = face + w + (q % 2 ? -1.57 : 1.57); p.gait = 1; p.gone = Math.abs(w) * r * 1.6;
      });
    }
    if (pole) put("maypole", [{ x: 0, z: 0, shade: 1.5 }]);
    if (S.props.includes("throne")) { const [x, z] = S.stage === "none" ? at(-13, 0) : at(-1, S.stage === "tiers" ? -17 : 0), y = S.stage === "columns" ? g(sx, sz) + 0.9 : g(x, z); put("throne", [{ x, z, y, turn: face, shade: 4 }]); women.push({ x: x + F[0] * 0.6, z: z + F[1] * 0.6, y: y + 0.9, turn: face, s: 1.2, a: COL.white, b: COL.gold }); for (let i = 0; i < 6; i++) women.push({ x: x + F[0] * 2 + side[0] * (i - 2.5) * 1.3, z: z + F[1] * 2 + side[1] * (i - 2.5) * 1.3, y: y + 0.4, turn: face, s: 1, a: COL.pink, b: COL.bloom }); }

    // --- the school house, for the years when it was all held there
    if (S.ground === "school") put("school", [{ x: -34, z: 6, turn: -0.75, shade: 14 }]);
    if (S.ground === "school" && !S.props.includes("indoors") && !S.props.includes("planting") && S.sky !== "rain") {
      const rugs: Put[] = [];
      for (let i = 0; i < 46; i++) { const a = R() * 6.28, r = 40 + R() * 58, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.hypot(x + 34, z - 6) < 20 || gap(x, z, segs) < 8 || gap(x, z, track) < 6 || gap(x, z, wet) < 6) continue; rugs.push({ x, z, turn: R() * 3, a: pick([COL.white, COL.red, COL.blue, COL.cream]) }); for (let j = 0; j < 3 + R() * 3; j++) { const b = R() * 6.28; person(x + Math.cos(b) * 1.5, z + Math.sin(b) * 1.5, b + 3.14, { sit: true }); } }
      put("blanket", rugs);
    }
    if (S.props.includes("games")) { const runners = Array.from({ length: 10 }, () => R()); put("man", runners.map(() => ({ x: 0, z: 0, s: 1.1, a: COL.white, b: COL.bark })), (t, p, i) => { const w = -t * (0.2 + runners[i] * 0.05) + i * 0.13, [mx, mz] = at(-42, 34); p.x = mx + Math.cos(w) * 19; p.z = mz + Math.sin(w) * 11; p.y = g(p.x, p.z); p.gait = 2; p.gone = -w * 15; p.turn = Math.atan2(Math.cos(w) * 11, -Math.sin(w) * 19) + Math.PI; }); }

    // --- along the road
    type Rides = { on?: typeof way; half?: number; seat?: P3; flip?: boolean; gait?: number; y?: (d: number) => number };
    /** Sets something on the ground by its front and back wheels, or in a seat of what carries it. */
    const set = (p: Put, F: ArrayLike<number>, B: ArrayLike<number>, yF: number, yB: number, r: Rides) => {
      const a = Math.atan2(F[1] - B[1], F[0] - B[0]), l = Math.hypot(F[0] - B[0], F[1] - B[1]) || 1, tilt = Math.atan2(yF - yB, l), [q, h, o] = r.seat ?? [0, 0, 0];
      // The seat is told from the middle: forward, up, and to the right hand
      const f = q * Math.cos(tilt) - h * Math.sin(tilt), up = q * Math.sin(tilt) + h * Math.cos(tilt);
      p.x = (F[0] + B[0]) / 2 + Math.cos(a) * f - Math.sin(a) * o; p.z = (F[1] + B[1]) / 2 + Math.sin(a) * f + Math.cos(a) * o; p.y = (yF + yB) / 2 + up;
      p.turn = r.flip ? a : a + Math.PI; p.pitch = r.flip ? (r.seat ? tilt : 0) : -tilt;
    };
    /** Things that go along the road one behind another. The front of each shape is toward minus x. */
    const file = (shape: string, n: number, from: number, step: number, speed: number, off: number, o: (i: number) => Partial<Put> = () => ({}), r: Rides = {}) => {
      const on = r.on ?? way, h = (r.half ?? 1.1) * Math.sign(speed), y = r.y;
      put(shape, Array.from({ length: n }, (_, i) => ({ x: 0, z: 0, gait: r.gait, ...o(i) })), (t, p, i) => { const go = from + i * step + (k.still ? 0 : t * speed), d = on.d0 + ((go % on.span) + on.span) % on.span, F = on.at(d + h, off), B = on.at(d - h, off); set(p, F, B, y ? y(d + h) : g(F[0], F[1]), y ? y(d - h) : g(B[0], B[1]), r); p.gone = Math.abs(speed) * (k.still ? 0 : t) + i * 3.1; });
    };
    const ox = { a: COL.ox, b: COL.dark };
    /** Bays, a black, a chestnut and a gray: the coat, then the mane, the tail and the lower legs. */
    const COATS = [[[0.47, 0.28, 0.17], [0.13, 0.1, 0.09]], [[0.24, 0.18, 0.16], [0.12, 0.1, 0.1]], [[0.6, 0.35, 0.2], [0.64, 0.42, 0.26]], [[0.72, 0.7, 0.67], [0.52, 0.5, 0.49]], [[0.36, 0.22, 0.15], [0.11, 0.09, 0.09]]] as const;
    const bay = (i: number) => ({ a: COATS[i % 5][0], b: COATS[i % 5][1], s: 1.05 + (i % 3) * 0.02, own: (i * 0.37) % 1, shade: 1.5 }), WAGONS = [[0.42, 0.52, 0.4], [0.62, 0.3, 0.22], [0.36, 0.46, 0.54], [0.72, 0.6, 0.42]], cart = (i: number) => ({ s: 1.1, a: WAGONS[i % 4], shade: 2.1 });
    const JACKETS = [[0.55, 0.16, 0.17], [0.2, 0.24, 0.36], [0.28, 0.2, 0.17], [0.24, 0.36, 0.28], [0.5, 0.38, 0.22]], SASHES = [COL.gold, COL.red, [0.75, 0.3, 0.2], COL.red, COL.blue];
    if (year < 1912 && !o.planting && S.sky !== "rain") { const n = year < 1904 ? 12 : 7, rest = Array.from({ length: n }, (_, i) => { const [x, z] = at(6 - i * 5.2, 40 + (i % 2)); return { x, z, turn: face + 1.4 + (R() - 0.5) * 0.3 }; }); put("wagon", rest.map((p, i) => ({ ...p, ...cart(i) }))); for (const d of [-0.5, 0.5]) put("team", rest.map((p, i) => ({ ...p, x: p.x - Math.cos(p.turn) * 3.5 + Math.sin(p.turn) * d, z: p.z - Math.sin(p.turn) * 3.5 - Math.cos(p.turn) * d, ...bay(i + (d > 0 ? 2 : 0)) }))); }
    if (year < 1912) {
      const n = year < 1904 ? 9 : 4, lane = -2.6 * away, near = !!o.cast, w0 = way.mid - 12 - ((n / 2) | 0) * 22; file("wagon", n, w0, 22, 1.5, lane, cart); file("reins", n, w0, 22, 1.5, lane, () => ({ s: 1.1 }));
      for (const d of [-0.5, 0.5]) file("team", n, w0 + 3.5, 22, 1.5, lane + d, (i) => bay(i * 2 + (d > 0 ? 1 : 0)), { half: 0.6, gait: 1 });
      // A driver in front, and two to a plank behind
      for (const [x, y, z, f] of [[1.3, 1.52, 0.1, false], [0.18, 1.24, -0.38, true], [0.18, 1.24, 0.38, false], [-0.92, 1.24, -0.36, true], [-0.92, 1.24, 0.38, true]] as const) file(near ? (f ? "womanSits" : "manSits") : f ? "seatedW" : "seated", n, w0, 22, 1.5, lane, () => ({ s: 1.02, a: pick(f ? GOWNS : SUITS), b: pick(HATS) }), { seat: [x, near ? y - 0.36 : y, z], flip: true });
      // Riders come up behind the wagons at a gallop, two by two
      if (year < 1904) for (const [d, out] of [[0, 1.5], [2.9, 3.0]] as const) { const m = Math.max(1, Math.floor(way.span / 96)), gap2 = way.span / m, each = (i: number) => ({ ...bay(i * 2 + (d ? 3 : 0)), own: ((i * 0.31) % 1) + (d ? 0.14 : 0) }), gallop: Rides = { half: 0.7, gait: 3 }; file("mount", m, way.mid - 32 + d, gap2, 7.4, out * away, each, gallop); file("horseman", m, way.mid - 32 + d, gap2, 7.4, out * away, (i) => ({ ...each(i), a: SUITS[(i + (d ? 1 : 0)) % 5], b: JACKETS[i % 5], shade: 0 }), gallop); }
    }
    if (S.props.includes("pageant")) {
      // Round the Green, as in the photographs of 1912: riders first, then the wagons, then the padres on foot.
      const ringed = (shape: string, n: number, from: number, gapM: number, off: number, o: (i: number) => Partial<Put>, r: Rides = {}, R0 = 24, speed = 1.1) =>
        put(shape, Array.from({ length: n }, (_, i) => ({ x: 0, z: 0, gait: r.gait, ...o(i) })), (t, p, i) => { const go = from + i * gapM + (k.still ? 0 : t * speed), w = go / R0, h = ((r.half ?? 1.1) / R0) * Math.sign(speed), q = R0 + off, F = [Math.cos(w + h) * q, Math.sin(w + h) * q], B = [Math.cos(w - h) * q, Math.sin(w - h) * q]; set(p, F, B, g(F[0], F[1]), g(B[0], B[1]), r); p.gone = Math.abs(speed) * (k.still ? 0 : t) + i * 3.1; });
      const big = { s: 1.2, a: [0.62, 0.52, 0.4], shade: 2.3 }; ringed("schooner", 5, 0, 15, 0, () => big); ringed("hood", 5, 0, 15, 0, () => ({ s: 1.2 }));
      for (const d of [-0.6, 0.6]) { ringed("ox", 3, 3.75, 30, d, () => ({ ...ox, shade: 1.5, own: d > 0 ? 0.2 : 0.7 }), { half: 0.6, gait: 1 }); ringed("team", 2, 18.75, 30, d, (i) => bay(i * 2 + (d > 0 ? 1 : 0)), { half: 0.6, gait: 1 }); }
      for (let i = o.cast?.some((c) => c.rides) ? 1 : 0; i < 5; i++) ringed("seated", 1, i * 15, 1, 0, () => ({ s: 1.05, a: pick(SUITS), b: COL.bark }), { seat: [1.4, 1.72, 0.25], flip: true });
      const walk: Rides = { half: 0.7, gait: 1 }; ringed("mount", 6, 82, 5, 0, bay, walk); ringed("rider", 6, 82, 5, 0, (i) => ({ ...bay(i), a: JACKETS[i % 5], b: SASHES[i % 5], shade: 0 }), walk);
      ringed("man", 12, 116, 1.9, 0, () => ({ a: [0.36, 0.27, 0.2], b: [0.36, 0.27, 0.2], shade: 0.7 }), { flip: true, gait: 1 });
      // The caballeros show their horses at a gallop inside the ring
      const fast: Rides = { half: 0.7, gait: 3 }, bold = (i: number) => ({ ...bay(i + 1), own: (i * 0.23) % 1, lean: 0.17 }); ringed("mount", 4, 0, 4.6, 0, bold, fast, 17.4, -7.2); ringed("rider", 4, 0, 4.6, 0, (i) => ({ ...bold(i), a: JACKETS[(i + 2) % 5], b: SASHES[i % 5], shade: 0 }), fast, 17.4, -7.2);
    }
    if (line) {
      const kit = new Kit(), geo = new THREE.BufferGeometry(), P: number[] = [], edge = (i: number, off: number, down: number) => { const b = bed[i], [, , a] = line.at((i / (bed.length - 1)) * line.total); return [b[0] - Math.sin(a) * off, b[2] - down, b[1] + Math.cos(a) * off]; };
      const steps = [[-3.4, 0.9], [-1.75, 0], [1.75, 0], [3.4, 0.9]];
      for (let i = 0; i < bed.length - 1; i++) { if (Math.hypot(bed[i][0], bed[i][1]) > RADIUS - 6) continue; for (let q = 0; q < 3; q++) { const a = edge(i, steps[q][0], steps[q][1]), b = edge(i + 1, steps[q][0], steps[q][1]), c = edge(i, steps[q + 1][0], steps[q + 1][1]), d = edge(i + 1, steps[q + 1][0], steps[q + 1][1]); P.push(...a, ...c, ...b, ...c, ...d, ...b); } }
      geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); geo.computeVertexNormals(); lay(kit.add(geo, [0.6, 0.53, 0.44]).geo(), mat, "bed", [{ x: 0, z: 0, y: 0 }]);
      const ties: Put[] = [], iron: Put[] = [], wires: Put[] = [], poles: Put[] = [], gapT = k.small ? 1.6 : 0.8;
      for (let d = line.d0; d < line.d1; d += gapT) { const [x, z, a] = line.at(d); ties.push({ x, z, y: bedY(d), turn: a }); }
      for (let d = line.d0; d < line.d1; d += 4) { const [x, z] = line.at(d), [u, v] = line.at(d + 4), ya = bedY(d), yb = bedY(d + 4), one = { x: (x + u) / 2, z: (z + v) / 2, turn: Math.atan2(v - z, u - x), pitch: Math.atan2(yb - ya, 4), sx: Math.hypot(u - x, v - z) + 0.03 }; iron.push({ ...one, y: (ya + yb) / 2 }); wires.push({ ...one, y: (ya + yb) / 2 + 6.2 }); }
      for (let d = line.d0; d < line.d1; d += 32) { const [x, z, a] = line.at(d, 3.6 * away); poles.push({ x, z, y: bedY(d) - 0.2, turn: away > 0 ? a : a + Math.PI, shade: 0.8 }); }
      put("tie", ties); put("rail", iron); put("wire", wires); put("pole", poles);
      file("trolley", S.crowd > 4000 ? 3 : 2, line.mid - 50, 15.5, 5.2, 0, () => ({ shade: 3 }), { on: line, half: 4, y: (d) => bedY(d) + 0.17 });
    }
    const shape = year < 1926 ? "auto" : "sedan", paintwork = () => ({ a: R() < 0.72 ? [0.2, 0.19, 0.2] : pick([[0.28, 0.33, 0.27], [0.42, 0.18, 0.16], [0.25, 0.29, 0.38], [0.5, 0.45, 0.36]]), b: pick([COL.canvas, COL.dark, [0.35, 0.3, 0.25]]) });
    if (year >= 1905) {
      const n = year < 1912 ? 2 : S.props.includes("autos") ? 14 : 5, gapA = S.props.includes("autos") ? 14 : 33, lane = S.ground === "knolls" ? 2.4 : (year < 1912 ? 2.5 : -2.6) * away, v = year < 1912 ? 4 : 4.6;
      file(shape, n, 0, gapA, v, lane, () => ({ ...paintwork(), s: 1.05, shade: 1.9 }), { half: 1.3 });
      for (const [x, z, f] of [[-0.1, 0.32, false], [-0.1, -0.32, true], [-1.2, 0.3, true], [-1.2, -0.3, false]] as const) if (shape === "auto") file(f ? "seatedW" : "seated", n, 0, gapA, v, lane, () => ({ s: 0.95, a: pick(f ? GOWNS : SUITS), b: pick(HATS) }), { half: 1.3, seat: [x, 0.64, z], flip: true });
    }
    // People strolling to the festival along the edge of the road
    if (S.sky !== "rain" && !o.planting) for (const [f, off] of [[false, -5.5], [true, -6.2]] as const) { const n = k.small ? 10 : 22; file(f ? "woman" : "man", n, f ? 0.4 : 0, way.span / n, 1.25, off * away, (i) => ({ s: 1.08 * (0.92 + R() * 0.14), a: f ? pick(late ? BRIGHT : GOWNS) : SUITS[i % 5], b: pick(HATS), shade: 0.7 }), { half: 0.3, gait: 1, flip: true }); }
    if (cars > 8) { const lot: Put[] = [], cos = Math.cos(L.parkAt), sin = Math.sin(L.parkAt), wide = cars > 40 ? 32 : 13; for (let i = 0; lot.length < cars && i < 900; i++) { const u = ((i % wide) - wide / 2) * 3.1, v = (((i / wide) | 0) - (cars > 40 ? 6 : 1.5)) * 6.6, x = L.park[0] + u * cos - v * sin, z = L.park[1] + u * sin + v * cos; if (Math.hypot(x, z) > RADIUS - 20) break; if (gap(x, z, segs) < 8 || gap(x, z, track) < 6 || gap(x, z, wet) < 6 || venue(x, z) || R() < 0.05) continue; lot.push({ x, z, turn: L.parkAt + Math.PI / 2 + (R() - 0.5) * 0.1, s: 1.05, shade: 2, ...paintwork() }); } put(`${shape}Far`, lot); }

    // --- the year's own things
    if (S.props.includes("ships")) {
      const a = at(24, -44), b = at(24, 44), n = 5;
      stroke([[...a], [...b]], 9, "rgba(120,96,66,0.95)"); stroke([[...a], [...b]], 4.5, "rgba(86,72,54,0.95)"); paint.needsUpdate = true;
      const flags = [COL.red, COL.blue, COL.gold, COL.leaf, COL.white];
      const go = (off: number, y: number): Mover["step"] => (t, p, i) => { const d = ((i / n + (k.still ? 0 : t * 0.012)) % 1) * 84 - 42 + off, [x, z] = at(24, d); p.x = x; p.z = z; p.y = g(x, z) + y; p.turn = Math.atan2(side[1], side[0]) + Math.PI; };
      put("ship", Array.from({ length: n }, (_, i) => ({ x: 0, z: 0, a: flags[i] })), go(0, 0));
      for (const o of [-1.4, 0.6, 1.8]) put("woman", Array.from({ length: n }, () => ({ x: 0, z: 0, s: 1, a: COL.white, b: COL.bloom })), go(o, 1.35));
    }
    if (S.props.includes("balloon")) { const [x, z] = at(-38, -26); put("balloon", [{ x, z, shade: 6 }]); for (let i = 0; i < 40; i++) { const a = R() * 6.28, r = 8 + R() * 7; person(x + Math.cos(a) * r, z + Math.sin(a) * r, a + 3.14, { s: R() < 0.6 ? 0.8 : 1.1 }); } }
    if (S.props.includes("kites")) { const base = Array.from({ length: 11 }, () => { const [x, z] = at(-8 - R() * 34, (R() - 0.5) * 84); return { x, z, h: 9 + R() * 11 }; }); put("kite", base.map((_, i) => ({ x: 0, z: 0, s: 1.5, a: [COL.red, COL.blue, COL.white, COL.gold][i % 4] })), (t, p, i) => { const b = base[i]; p.x = b.x + Math.sin(t * 0.5 + i) * 3; p.z = b.z + Math.cos(t * 0.4 + i * 2) * 3; p.y = g(b.x, b.z) + b.h + Math.sin(t * 0.8 + i) * 1.4; p.turn = Math.sin(t * 0.6 + i) * 0.5; }); for (const b of base) person(b.x - 9, b.z - 6, 0.6, { s: 0.85 }); }
    if (S.props.includes("horn")) { const [x, z] = at(3, 15); put("horn", [{ x, z, turn: face, s: 1.15, shade: 3 }]); }
    if (S.props.includes("stand")) { const [x, z] = at(20, -58); put("stand", [{ x, z, turn: face + Math.PI, s: 1.15, shade: 5 }]); for (let i = 0; i < 22; i++) { const [a, b] = at(12 + R() * 5, -58 + (R() - 0.5) * 11); person(a, b, face); } }
    if (S.props.includes("flag")) { const [x, z] = at(-8, 12); put("flagpole", [{ x, z, turn: face + 1.57, shade: 1 }]); }
    if (S.props.includes("bower")) put("arch", Array.from({ length: 12 }, (_, i) => { const [x, z] = at(30 + i * 1.6, -58 + i * 0.5); return { x, z, turn: face, shade: 2 }; }));
    if (S.props.includes("gate")) { const [x, z, a] = way.at(way.d0 + way.mid), out = Math.hypot(x, z), mx = x - (x / out) * 12, mz = z - (z / out) * 12; put("gate", [{ x: mx, z: mz, turn: a + Math.PI / 2, s: 1.15, shade: 7 }]); }

    // Close to the film's camera, the crowd is drawn with more care.
    const close = (p: Put) => !!o.cast && Math.hypot(p.x, p.z) < (k.small ? 20 : 36);
    put("man", men.filter((p) => !close(p))); put(year === 1918 ? "soldier2" : "man2", men.filter((p) => close(p) && (year !== 1918 || p.a === KHAKI))); if (year === 1918) put("man2", men.filter((p) => close(p) && p.a !== KHAKI)); put("woman", women.filter((p) => !close(p))); put("woman2", women.filter(close)); put("seated", sat); put("seatedW", satW);
    if (S.props.includes("planting")) { const m = makeSapling(skin); m.position.set(0, g(0, 0), 0); group.add(m); live.push(m); }
    for (const part of o.cast ?? []) {
      const a = makeActor(part, skin), [x, z] = part.x !== undefined ? [part.x, part.z ?? 0] : at(part.out ?? 0, part.off ?? 0);
      a.group.position.set(x, g(x, z), z);
      a.group.rotation.y = -(part.x !== undefined ? part.faces ?? 0 : face + (part.faces ?? 0));
      group.add(a.group); actors.push({ a, part });
    }
    /** Those in a wagon go round the Green with the first one. */
    ride = (t) => { for (const { a, part } of actors) if (part.rides) { const w = (k.still ? 0 : t * 1.1) / 24, x = Math.cos(w) * 24, z = Math.sin(w) * 24, turn = w - Math.PI / 2; a.group.position.set(x - Math.cos(turn) * 1.24, g(x, z) + 1.5, z - Math.sin(turn) * 1.24); a.group.rotation.y = -(turn + Math.PI); } };
    group.remove(rain);
    if (S.sky === "rain") group.add(rain);
    step(0);
  };
  const step = (t: number) => { ride(t); for (const { m, at, go, dim } of movers) { m.list.forEach((p, i) => { m.step(t, p, i); at.setXYZW(i, p.x, p.y ?? 0, p.z, p.turn ?? 0); go.setXYZ(i, p.gone ?? 0, p.gait ?? 0, p.pitch ?? 0); dim?.setXYZW(i, p.x, (p.y ?? 0) + 0.12, p.z, p.shade ?? 0); }); at.needsUpdate = go.needsUpdate = true; if (dim) dim.needsUpdate = true; } };

  return {
    group, show, talk: (id, mouth = SHUT) => { speaker = id; lips = mouth; },
    point: (p, on) => {
      const who = on && actors.find((x) => x.part.id === on)?.a.group;
      // A wagon or an electric car: the one nearest the middle when the shot begins. Its front is toward minus x.
      const file = on ? movers.find((x) => x.m.shape === on) : undefined;
      if (file) {
        if (chased < 0) chased = file.m.list.reduce((b, q, i, l) => (Math.hypot(q.x, q.z) < Math.hypot(l[b].x, l[b].z) ? i : b), 0);
        const q = file.m.list[chased], a = (q.turn ?? 0) + Math.PI, c = Math.cos(a), d = Math.sin(a);
        return new THREE.Vector3(q.x + p[0] * c - p[1] * d, (q.y ?? 0) + p[2], q.z + p[0] * d + p[1] * c).multiplyScalar(k.M).add(group.position);
      }
      const v = who ? new THREE.Vector3(p[0], 0, p[1]).applyAxisAngle(new THREE.Vector3(0, 1, 0), who.rotation.y).add(who.position).add(new THREE.Vector3(0, p[2], 0)) : where(p);
      return v.multiplyScalar(k.M).add(group.position);
    },
    site: () => now, sky: () => weather,
    update: (t, dt) => {
      for (const { a, part } of actors) a.update(t, k.still ? 0.02 : dt, part.id === speaker, lips);
      const u = uni.uShow, grow = u.value < 1;
      u.value = k.still ? 1 : Math.min(1, u.value + dt / 1.1);
      if (k.still) return grow;
      if (began < 0) began = t;
      uni.uTime.value = t; step(t - began); rain.position.y = -((t * 60) % 30);
      return true;
    },
    dispose: () => { clear(); mat.dispose(); skin.plain.dispose(); skin.blob.dispose(); if (used) for (const f of faces) { (f().uniforms.uFace.value as THREE.Texture).dispose(); f().dispose(); } shadeMat.dispose(); patchMat.dispose(); paint.dispose(); rainGeo.dispose(); (rain.material as THREE.Material).dispose(); },
  };
}

/** Where the camera stands for a ground: degrees round from the audience side, metres out, metres up. */
export const eyeOf = (g: Ground) => LAY[g].face + LAY[g].eye;
export const placeOf = (g: Ground) => SITE[g];
