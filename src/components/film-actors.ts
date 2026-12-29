import * as THREE from "three";
import type { Part } from "@/content/film";

/**
 * The people of the film: simple figures, like carved toys, not likenesses.
 * Williams's white beard and broad-brimmed hat come from his portrait of 1915,
 * and Sarah Brown's calico dress and sunbonnet from the reports of 1912.
 * Everything else about how they look is a guess.
 */
type RGB = readonly [number, number, number];
const SKIN: RGB = [0.87, 0.68, 0.56], BLUSH: RGB = [0.84, 0.57, 0.48], WHITE: RGB = [0.95, 0.93, 0.89], INK: RGB = [0.13, 0.11, 0.11], WOOD: RGB = [0.5, 0.37, 0.26];

const VERT = /* glsl */ `
  in vec3 color; out vec3 vC; out vec3 vN; out vec3 vP;
  void main() { vC = color; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;
const FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uSun; uniform float uDark; in vec3 vC; in vec3 vN; in vec3 vP; out vec4 o;
  void main() {
    vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
    float d = dot(n, uSun), rim = pow(1.0 - max(0.0, dot(n, normalize(cameraPosition - vP))), 3.0);
    float l = 0.6 + 0.42 * smoothstep(-0.25, 0.9, d) + 0.09 * n.y;
    vec3 c = vC * l * mix(vec3(0.93, 0.96, 1.05), vec3(1.04, 1.01, 0.95), smoothstep(-0.2, 0.7, d)) + rim * 0.1 * vec3(1.0, 0.94, 0.9);
    o = vec4(c * uDark, 1.0);
  }
`;

type Look = { skirt?: boolean; coat: RGB; legs: RGB; hair: RGB; hat?: "broad" | "derby" | "straw" | "bonnet" | "picture"; hatColor?: RGB; beard?: "full" | "moustache"; glasses?: boolean; apron?: boolean; tall: number; wide: number; tie?: RGB };
const LOOKS: Record<Part["look"], Look> = {
  williams: { coat: [0.2, 0.19, 0.21], legs: [0.16, 0.15, 0.17], hair: [0.72, 0.7, 0.67], hat: "broad", hatColor: [0.27, 0.23, 0.2], beard: "full", tall: 1.0, wide: 1.06, tie: INK },
  "williams-old": { coat: [0.17, 0.17, 0.2], legs: [0.15, 0.14, 0.16], hair: WHITE, hat: "broad", hatColor: [0.22, 0.2, 0.19], beard: "full", tall: 0.97, wide: 1.1, tie: INK },
  bell: { coat: [0.33, 0.27, 0.22], legs: [0.27, 0.23, 0.2], hair: [0.5, 0.46, 0.42], hat: "derby", hatColor: [0.2, 0.16, 0.14], beard: "moustache", tall: 1.03, wide: 1.1, tie: [0.45, 0.2, 0.2] },
  kerr: { coat: [0.29, 0.33, 0.4], legs: [0.24, 0.27, 0.33], hair: [0.3, 0.2, 0.14], hat: "straw", hatColor: [0.87, 0.78, 0.56], tall: 1.05, wide: 1, tie: [0.22, 0.3, 0.45] },
  mrsbell: { skirt: true, coat: [0.78, 0.62, 0.66], legs: [0.72, 0.55, 0.6], hair: [0.38, 0.27, 0.2], hat: "picture", hatColor: [0.92, 0.87, 0.77], tall: 0.95, wide: 0.92 },
  sarah: { skirt: true, coat: [0.52, 0.6, 0.7], legs: [0.5, 0.58, 0.69], hair: [0.85, 0.83, 0.8], hat: "bonnet", hatColor: [0.9, 0.87, 0.79], apron: true, tall: 0.93, wide: 0.95 },
};

/** Collects shapes into one mesh. */
class Mold {
  p: number[] = []; n: number[] = []; c: number[] = [];
  add(g: THREE.BufferGeometry, color: RGB) {
    const f = g.index ? g.toNonIndexed() : g;
    this.p.push(...f.attributes.position.array); this.n.push(...f.attributes.normal.array);
    for (let i = 0; i < f.attributes.position.count; i++) this.c.push(...color);
    f.dispose(); g.dispose();
    return this;
  }
  ball(x: number, y: number, z: number, r: number, c: RGB, sx = 1, sy = 1, sz = 1) { return this.add(new THREE.SphereGeometry(r, 18, 14).scale(sx, sy, sz).translate(x, y, z), c); }
  turned(points: number[][], c: RGB, sx = 1, sz = 1, y = 0) { return this.add(new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r, h)), 24).scale(sx, 1, sz).translate(0, y, 0), c); }
  rod(x: number, y: number, z: number, r1: number, r0: number, h: number, c: RGB) { return this.add(new THREE.CylinderGeometry(r1, r0, h, 14).translate(x, y + h / 2, z), c); }
  mesh(m: THREE.Material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
  }
}

export type Actor = { group: THREE.Group; update: (t: number, dt: number, talking: boolean) => void };

/** Built facing +x, in metres. */
export function makeActor(part: Part, mat: THREE.Material): Actor {
  const L = LOOKS[part.look], group = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), jaw = new THREE.Group();
  const sit = !!part.rides, hip = sit ? 0.5 : 0.86;
  group.add(body);
  group.scale.set(L.tall * L.wide, L.tall, L.tall * L.wide);
  // Legs or skirt
  const low = new Mold();
  if (sit) low.turned([[0, 0], [0.3, 0], [0.31, 0.25], [0.24, 0.48], [0.15, 0.56]], L.legs, 1, 0.95).ball(0.26, 0.42, 0, 0.24, L.legs, 1.35, 0.62, 1.05).turned([[0.27, 0], [0.25, 0.36], [0.16, 0.44]], L.legs, 0.8, 1, 0).add(new THREE.CylinderGeometry(0.2, 0.27, 0.42, 16).translate(0.46, 0.2, 0), L.legs);
  else if (L.skirt) low.turned([[0, 0.02], [0.36, 0.02], [0.33, 0.14], [0.25, 0.5], [0.17, 0.82], [0.14, 0.95]], L.legs);
  else for (const z of [-0.1, 0.1]) low.rod(0, 0.05, z, 0.1, 0.075, 0.85, L.legs).ball(0.06, 0.05, z, 0.085, INK, 1.7, 0.65, 0.95);
  if (L.apron) low.ball(0.3, sit ? 0.46 : 0.6, 0, 0.23, WHITE, 1.35, 0.62, 0.8);
  group.add(low.mesh(mat));
  // Body, from the hip
  body.position.y = hip;
  const mid = new Mold();
  if (L.skirt) mid.turned([[0.145, 0], [0.135, 0.08], [0.18, 0.3], [0.185, 0.42], [0.12, 0.53], [0.06, 0.58]], L.coat, 0.88, 1.06).turned([[0.07, 0.53], [0.062, 0.6]], WHITE).turned([[0.15, 0.0], [0.142, 0.05]], L.apron ? WHITE : [L.coat[0] * 0.75, L.coat[1] * 0.7, L.coat[2] * 0.72], 0.9, 1.07);
  else mid.turned([[0.235, -0.28], [0.21, -0.05], [0.185, 0.12], [0.205, 0.34], [0.2, 0.46], [0.13, 0.55], [0.06, 0.59]], L.coat, 0.86, 1.1).ball(0.115, 0.4, 0, 0.08, WHITE, 0.95, 1.3, 0.55).ball(0.172, 0.44, 0, 0.022, L.tie ?? INK, 1, 1, 1.9).turned([[0.082, 0.53], [0.075, 0.61]], WHITE).ball(0.178, 0.16, 0, 0.014, INK).ball(0.182, 0.06, 0, 0.014, INK);
  body.add(mid.mesh(mat));
  // Head
  head.position.set(0, 0.7, 0);
  body.add(head);
  const face = new Mold().rod(0, -0.15, 0, 0.055, 0.06, 0.12, SKIN).ball(0, 0.04, 0, 0.135, SKIN, 0.95, 1.12, 0.9).ball(0.126, 0.025, 0, 0.02, [0.86, 0.65, 0.54], 1.1, 1.15, 0.85).ball(0, 0.03, 0.12, 0.03, SKIN, 0.7, 1.1, 0.6).ball(0, 0.03, -0.12, 0.03, SKIN, 0.7, 1.1, 0.6);
  for (const z of [-0.047, 0.047]) face.ball(0.114, 0.062, z, 0.013, INK, 0.7, 1.25, 1).ball(0.115, 0.1, z, 0.018, L.hair, 0.5, 0.3, 1.3).ball(0.1, -0.005, z * 1.45, 0.024, [0.86, 0.63, 0.53], 0.55, 0.75, 1);
  // Hair behind and at the sides
  face.ball(-0.035, 0.07, 0, 0.138, L.hair, 0.95, 1.05, 0.98);
  if (L.skirt && L.hat !== "bonnet") face.ball(-0.11, 0.02, 0, 0.075, L.hair);
  const H = L.hatColor ?? INK;
  if (L.hat === "broad") face.turned([[0, 0.0], [0.27, -0.012], [0.275, 0.004], [0.14, 0.02], [0.132, 0.12], [0.1, 0.145], [0, 0.138]], H, 1, 0.94, 0.125).turned([[0.142, 0.018], [0.138, 0.05]], INK, 1, 0.94, 0.125);
  if (L.hat === "derby") face.turned([[0, 0], [0.185, 0.012], [0.19, 0.022], [0.138, 0.018], [0.136, 0.08], [0.1, 0.135], [0, 0.155]], H, 1.04, 0.95, 0.125).turned([[0.141, 0.018], [0.14, 0.046]], INK, 1.04, 0.95, 0.125);
  if (L.hat === "straw") face.turned([[0, 0], [0.215, 0], [0.215, 0.014], [0.138, 0.016], [0.136, 0.095], [0, 0.1]], H, 1.02, 0.95, 0.125).turned([[0.141, 0.017], [0.14, 0.06]], [0.22, 0.28, 0.42], 1.02, 0.95, 0.125);
  if (L.hat === "picture") { face.turned([[0, 0.01], [0.25, -0.005], [0.255, 0.01], [0.13, 0.03], [0.12, 0.1], [0, 0.115]], H, 1, 1, 0.13); for (let i = 0; i < 9; i++) { const a = i * 0.7; face.ball(Math.cos(a) * 0.14, 0.17, Math.sin(a) * 0.14, 0.036, i % 3 ? [0.96, 0.8, 0.84] : WHITE); } }
  if (L.hat === "bonnet") face.ball(-0.05, 0.075, 0, 0.165, H, 0.95, 1.05, 1).add(new THREE.CylinderGeometry(0.19, 0.155, 0.15, 26, 1, true).rotateZ(-Math.PI / 2).translate(0.075, 0.06, 0), H).ball(-0.1, -0.09, 0, 0.12, H, 0.7, 0.75, 1.1);
  if (L.glasses) for (const z of [-0.047, 0.047]) face.add(new THREE.TorusGeometry(0.029, 0.004, 6, 18).rotateY(Math.PI / 2).translate(0.13, 0.06, z), INK);
  if (L.beard) face.ball(0.118, -0.018, 0.026, 0.03, L.hair, 0.7, 0.5, 1.25).ball(0.118, -0.018, -0.026, 0.03, L.hair, 0.7, 0.5, 1.25);
  head.add(face.mesh(mat));
  // The jaw moves when they speak.
  const chin = new Mold();
  if (L.beard === "full") chin.ball(0.055, -0.075, 0, 0.098, L.hair, 0.92, 1.05, 0.98).ball(0.075, -0.15, 0, 0.066, L.hair, 0.85, 1.25, 0.9);
  chin.ball(L.beard === "full" ? 0.128 : 0.112, -0.042, 0, 0.022, [0.55, 0.27, 0.25], 0.5, 0.34, 1.2);
  jaw.add(chin.mesh(mat));
  head.add(jaw);
  // Arms, bent at the elbow
  const arms = [1, -1].map((s) => {
    const up = new THREE.Group(), fore = new THREE.Group();
    up.position.set(0, 0.46, s * (L.skirt ? 0.18 : 0.215));
    up.add(new Mold().ball(0, 0, 0, L.skirt ? 0.085 : 0.075, L.coat).rod(0, -0.27, 0, 0.066, 0.052, 0.27, L.coat).ball(0, -0.27, 0, 0.053, L.coat).mesh(mat));
    fore.position.y = -0.27;
    fore.add(new Mold().rod(0, -0.23, 0, 0.053, 0.044, 0.23, L.coat).rod(0, -0.245, 0, 0.046, 0.046, 0.025, WHITE).ball(0, -0.29, 0, 0.046, SKIN, 0.85, 1.2, 0.8).mesh(mat));
    up.add(fore); body.add(up);
    return { up, fore, s };
  });
  const [right, left] = arms;
  if (part.holds === "spade") { const g = new Mold().rod(0, 0, 0, 0.018, 0.018, 1.15, WOOD).ball(0, 1.15, 0, 0.035, WOOD, 1, 0.7, 2.2).add(new THREE.BoxGeometry(0.03, 0.27, 0.2).translate(0, -0.05, 0), [0.45, 0.45, 0.46]).mesh(mat); g.position.set(0.32, 0.1, 0.27); group.add(g); }
  if (part.holds === "umbrella") {
    const g = new Mold().rod(0, 0, 0, 0.012, 0.012, 1.15, WOOD).turned([[0.7, 0.86], [0.55, 0.99], [0.34, 1.1], [0.13, 1.155], [0, 1.165]], [0.17, 0.17, 0.2]).mesh(mat);
    g.position.set(0.24, 1.02, 0.24); g.rotation.z = 0.06; group.add(g);
  }
  const seed = part.id.length * 1.7 + (part.x ?? 0);
  let loud = 0;
  return {
    group,
    update: (t, dt, talking) => {
      loud += ((talking ? 1 : 0) - loud) * Math.min(1, dt * 7);
      const q = t + seed, beat = Math.max(0, Math.sin(q * 17) * 0.5 + Math.sin(q * 11.3) * 0.4 + 0.25) * (Math.sin(q * 3.1) > -0.75 ? 1 : 0.1);
      jaw.position.y = -0.02 * beat * loud; jaw.rotation.z = -0.12 * beat * loud;
      head.rotation.set(Math.sin(q * 0.9) * 0.03, Math.sin(q * 0.55) * 0.12 + Math.sin(q * 1.6) * 0.1 * loud, Math.sin(q * 2.3) * 0.055 * loud - 0.02);
      body.rotation.set(Math.sin(q * 0.8) * 0.012, 0, -Math.abs(Math.sin(q * 0.7)) * 0.03 * loud);
      body.position.y = hip + Math.sin(q * 1.5) * 0.004;
      for (const { up, fore, s } of arms) {
        const wave = Math.sin(q * 1.35 + (s > 0 ? 0 : 1.9)), wide = Math.max(0, wave) * loud;
        up.rotation.set(-s * (0.1 + wide * 0.32), 0, sit ? 0.55 : 0.08 + wide * 0.45);
        fore.rotation.set(sit ? s * 0.45 : -s * wide * 0.25, 0, sit ? 0.85 : 0.28 + wide * 1.05 + Math.sin(q * 3.4) * 0.1 * wide);
      }
      if (part.holds) { right.up.rotation.set(0, 0, 0.35); right.fore.rotation.set(0, 0, part.holds === "umbrella" ? 1.5 : 0.75); }
      if (part.holds === "spade") left.up.rotation.z = 0.15 + 0.3 * loud * Math.max(0, Math.sin(q));
    },
  };
}

export const makeSkin = (shared: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { uSun: shared.uSun, uDark: shared.uDark }, side: THREE.DoubleSide });

/** The young oak of 1912. */
export function makeSapling(mat: THREE.Material) {
  const leaf: RGB[] = [[0.3, 0.42, 0.22], [0.37, 0.49, 0.26], [0.33, 0.44, 0.27]], m = new Mold().rod(0, 0, 0, 0.018, 0.032, 1.5, [0.38, 0.3, 0.24]).ball(0, 0.02, 0, 0.42, [0.36, 0.26, 0.18], 1, 0.28, 1).rod(0.16, 0, 0.1, 0.018, 0.018, 1.2, WOOD);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 0.85 + (i / 26) * 0.95, r = 0.3 * Math.sin(((i + 3) / 30) * Math.PI); m.ball(Math.cos(a) * r, h, Math.sin(a) * r, 0.105, leaf[i % 3], 1.15, 0.7, 1); }
  return m.mesh(mat);
}
