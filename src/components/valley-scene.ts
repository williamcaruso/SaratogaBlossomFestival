import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import META from "@/content/valley.json";
import type { P3, Shot } from "@/content/film";
import { eyeOf, makeFestival, placeOf, RADIUS, type Festival } from "./festival-scene";
import type { Mouth } from "@/content/film-mouths";

/** One unit is 100 metres. Heights are stretched so the hills read from above. */
const M = 0.01;
export const STRETCH = 1.4;
const W = META.width * M;
const D = META.depth * M;
const KX = META.width / (META.east - META.west);
const KY = META.depth / (META.north - META.south);
const [GW, GH] = META.grid;
const DIR = "/archive/valley/";

const COMMON = /* glsl */ `
  uniform float uYear;
  uniform vec3 uSun;
  uniform vec3 uSky;
  uniform vec2 uFog;
  uniform vec3 uHide; // a round of ground given over to the festival: x, z and radius
  float since(float y, float over) { return smoothstep(0.0, over, uYear - y); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  vec3 haze(vec3 c, float d) { return mix(c, uSky, smoothstep(uFog.x, uFog.y, d) * 0.88); }
`;

const GROUND_V = /* glsl */ `
  out vec2 vUv; out vec3 vN; out vec3 vP; out float vD;
#ifdef PATCH
  in vec2 own; out vec2 vOwn;
#endif
  void main() { vUv = uv; vN = normal; vP = position;
#ifdef PATCH
  vOwn = own; vP = (modelMatrix * vec4(position, 1.0)).xyz;
#endif
  vec4 m = modelViewMatrix * vec4(position, 1.0); vD = -m.z; gl_Position = projectionMatrix * m; }
`;
const GROUND_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  uniform sampler2D uGround; uniform sampler2D uLines;
  in vec2 vUv; in vec3 vN; in vec3 vP; in float vD; out vec4 o;
  const float Y0 = ${META.y0.toFixed(1)};
#ifdef PATCH
  uniform sampler2D uPaint; uniform float uDark; in vec2 vOwn;
#endif
  void main() {
    float away = distance(vP.xz, uHide.xy);
#ifdef PATCH
    if (away > uHide.z) discard;
#else
    if (away < uHide.z - 0.14) discard;
#endif
    vec3 n = normalize(vN);
    float steep = 1.0 - n.y, high = vP.y / ${(M * STRETCH).toFixed(5)};
    vec2 q = vP.xz;
    // A little wander in the edges, so the survey grid does not show.
    vec2 u = vUv + (vec2(noise(q * 9.0), noise(q * 9.0 + 40.0)) - 0.5) * 0.0011;
    u = clamp(u, 0.001, 0.999);
    vec3 g = texture(uGround, vec2(u.x, 0.5 + u.y * 0.5)).rgb * 255.0 + Y0;
    float wood = texture(uGround, vec2(u.x, u.y * 0.5)).r;
    float flat_ = (1.0 - smoothstep(0.02, 0.1, steep)) * (1.0 - smoothstep(130.0, 200.0, high));
    float mott = noise(q * 1.7) * 0.6 + noise(q * 7.0) * 0.4;
    vec3 grass = mix(vec3(0.56, 0.60, 0.31), vec3(0.72, 0.66, 0.38), mott);
    if (uHide.z > 0.0) grass = mix(vec3(0.46, 0.62, 0.30), vec3(0.62, 0.72, 0.38), mott);
    vec3 forest = mix(vec3(0.19, 0.28, 0.17), vec3(0.28, 0.36, 0.21), mott);
    vec3 c = mix(grass, forest, wood * (0.35 + 0.65 * smoothstep(0.03, 0.16, steep)));
    // Grain, in fields, between the oaks and the orchards.
    vec2 f = q * 0.34 + 0.12 * vec2(noise(q * 0.5), noise(q * 0.5 + 9.0)); vec2 id = floor(f); vec2 e = abs(fract(f) - 0.5);
    float field = flat_ * since(1848.0 + hash(id) * 26.0, 6.0) * (1.0 - wood * 0.7) * (1.0 - 0.85 * smoothstep(1935.0, 1965.0, uYear));
    vec3 grain = mix(vec3(0.83, 0.71, 0.40), vec3(0.66, 0.65, 0.36), hash(id + 3.0)) * (0.94 + 0.1 * mott);
    grain *= 1.0 - 0.18 * smoothstep(0.485, 0.497, max(e.x, e.y));
    c = mix(c, grain, field * 0.85);
    // Orchard floor: mustard and grass between the rows.
    float orch = g.r > 2004.0 ? 0.0 : since(g.r, 4.0) * (g.g > 2004.0 ? 1.0 : 1.0 - since(g.g, 1.5));
    float row = 0.5 + 0.5 * sin(q.x * 52.0);
    vec3 floor_ = mix(vec3(0.55, 0.52, 0.30), vec3(0.67, 0.63, 0.30), mott) * mix(1.0, 0.92 + 0.12 * row, 1.0 - smoothstep(6.0, 22.0, vD));
    // From far off the trees run together, so the ground itself turns the color of the blossom.
    floor_ = mix(floor_, mix(vec3(0.97, 0.90, 0.88), vec3(0.95, 0.80, 0.82), noise(q * 2.3)), smoothstep(14.0, 60.0, vD) * 0.72);
    c = mix(c, floor_, orch);
    float built = g.b > 2004.0 ? 0.0 : since(g.b, 2.0);
    c = mix(c, mix(vec3(0.60, 0.61, 0.47), vec3(0.70, 0.68, 0.57), mott), built * 0.85);
#ifdef PATCH
    c = mix(c, c * (0.9 + 0.2 * noise(q * 90.0)) * (0.93 + 0.14 * noise(q * 330.0)), 1.0);
    vec4 drawn = texture(uPaint, vOwn); c = mix(c, drawn.rgb / max(drawn.a, 0.001) * (0.96 + 0.08 * noise(q * 120.0)), drawn.a);
#else
    vec4 l = texture(uLines, vUv);
    float ry = texelFetch(uLines, ivec2(vUv * vec2(textureSize(uLines, 0))), 0).g * 255.0 + Y0;
    vec3 way = mix(vec3(0.77, 0.67, 0.50), vec3(0.56, 0.54, 0.49), smoothstep(1912.0, 1935.0, uYear));
    c = mix(c, way, l.r * (ry > Y0 + 1.0 ? since(ry, 1.5) : 0.0));
    c = mix(c, vec3(0.24, 0.42, 0.44), l.b * 0.8);
#endif
    float light = 0.52 + 0.62 * max(0.0, dot(n, uSun));
#ifdef PATCH
    light = min(light, 1.0) * uDark;
#endif
    c *= light * mix(vec3(0.93, 0.97, 1.08), vec3(1.05, 1.01, 0.93), clamp(light - 0.4, 0.0, 1.0));
    o = vec4(pow(haze(c, vD), vec3(1.0)), 1.0);
  }
`;

const TREE_V = /* glsl */ `
  ${COMMON}
  in vec3 aAt; in vec4 aT; // from, to, size, kind (10 and up: a row of vines, and which way it runs)
  uniform float uBlossom; uniform float uBig;
  out vec3 vC; out float vD; out float vL;
  void main() {
    float grown = smoothstep(0.0, uBlossom > 0.5 ? 9.0 : 14.0, uYear - aT.x + (aT.x < ${(META.y0 + 1).toFixed(1)} ? 20.0 : 0.0));
    float gone = aT.y > 2004.5 ? 0.0 : smoothstep(0.0, 1.2, uYear - aT.y);
    // Near the festival the trees stand among people, so they shrink toward their true size.
    float s = grown * (1.0 - gone) * aT.z * uBig * (uHide.z > 0.0 ? mix(0.5, 1.0, smoothstep(uHide.z, uHide.z * 4.0, distance(aAt.xz, uHide.xy))) : 1.0);
    if (uYear < aT.x || s < 0.02 || distance(aAt.xz, uHide.xy) < uHide.z) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float r = hash(aAt.xz);
    bool vine = aT.w > 9.5;
    vec3 dim = vine ? vec3(0.066, 0.034, 0.020) : uBlossom > 0.5 ? vec3(0.105, 0.088, 0.105) : aT.w > 1.5 ? vec3(0.07, 0.09, 0.07) : aT.w > 0.5 ? vec3(0.13, 0.27, 0.13) : vec3(0.16, 0.13, 0.16);
    vec3 p = position; p.y = p.y * 0.5 + 0.5;
    if (uBlossom < 0.5 && aT.w > 0.5 && aT.w < 1.5) p.xz *= 1.25 * (1.05 - p.y);
    float a = vine ? -(aT.w - 10.0) / 32.0 * 3.14159 : r * 6.28; if (vine) p *= dim;
    p.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xz; if (!vine) p *= dim;
    vec4 m = modelViewMatrix * vec4(aAt + p * s, 1.0); p /= dim;
    vec3 n = normalize(vec3(p.x, (p.y - 0.35) * 1.3, p.z));
    vL = 0.55 + 0.55 * max(0.0, dot(n, uSun)) + 0.12 * p.y;
    vC = vine ? mix(vec3(0.42, 0.58, 0.16), vec3(0.56, 0.70, 0.22), r) : uBlossom > 0.5 ? mix(vec3(0.99, 0.95, 0.93), vec3(0.97, 0.76, 0.81), r * r) : aT.w > 1.5 ? mix(vec3(0.33, 0.44, 0.26), vec3(0.50, 0.55, 0.31), r) : aT.w > 0.5 ? mix(vec3(0.15, 0.25, 0.17), vec3(0.23, 0.33, 0.20), r) : mix(vec3(0.27, 0.36, 0.20), vec3(0.42, 0.46, 0.25), r);
    vD = -m.z; gl_Position = projectionMatrix * m;
  }
`;
const HOUSE_V = /* glsl */ `
  ${COMMON}
  in vec3 aAt; in vec4 aS; in vec2 aY; in float roof;
  out vec3 vC; out float vD; out float vL; out vec3 vW; out float vR;
  void main() {
    float old = uHide.z > 0.0 ? 0.72 : aY.y > 2004.5 ? 1.0 : 1.35;
    float up = smoothstep(0.0, 1.4, uYear - aY.x) * (aY.y > 2004.5 ? 1.0 : 1.0 - smoothstep(0.0, 1.0, uYear - aY.y));
    if (up < 0.01 || distance(aAt.xz, uHide.xy) < uHide.z * 0.29) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float big = step(0.055, aS.x * aS.y), r = hash(aAt.xz);
    vec3 p = position; float ridge = p.y > 1.0 ? 1.0 : 0.0;
    p.y = min(p.y, 1.0) * aS.z * mix(0.72, 1.0, big) + ridge * mix(0.028, 0.0, big);
    p.x *= aS.x * old; p.z *= aS.y * old; p.y *= up * old * 1.15;
    // Metres along the wall, up it, and which house, for the boards and windows
    vW = vec3((abs(normal.x) > 0.5 ? p.z : p.x) / 0.01, p.y / 0.01, r); vR = roof;
    float c = cos(aS.w), s = sin(aS.w); mat2 R = mat2(c, -s, s, c);
    p.xz = R * p.xz; vec3 n = normal; n.xz = R * n.xz;
    vec4 m = modelViewMatrix * vec4(aAt + p, 1.0);
    vL = 0.56 + 0.6 * max(0.0, dot(n, uSun));
    vec3 wall = mix(vec3(0.95, 0.91, 0.82), vec3(0.83, 0.77, 0.68), r);
    vec3 top = r < 0.4 ? vec3(0.50, 0.42, 0.37) : r < 0.75 ? vec3(0.62, 0.47, 0.39) : vec3(0.46, 0.47, 0.49);
    vC = mix(wall, mix(top, vec3(0.78, 0.76, 0.72), big), roof);
    vD = -m.z; gl_Position = projectionMatrix * m;
  }
`;
const FLAT_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  in vec3 vC; in float vD; in float vL; out vec4 o;
  void main() { o = vec4(haze(vC * vL, vD), 1.0); }
`;

const HOUSE_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  in vec3 vC; in float vD; in float vL; in vec3 vW; in float vR; out vec4 o;
  float box(vec2 p, vec2 h, float e) { vec2 d = abs(p) - h; return 1.0 - smoothstep(-e, e, max(d.x, d.y)); }
  void main() {
    vec3 c = vC; float e = max(fwidth(vW.x), fwidth(vW.y)), near = 1.0 - smoothstep(0.12, 0.4, e);
    if (near > 0.0) {
      vec3 k = c;
      if (vR > 0.5) { float row = vW.y / 0.22, s = fract(row); k *= 0.9 + 0.14 * s; k *= 0.94 + 0.1 * hash(vec2(floor(vW.x / 0.3 + 0.5 * mod(floor(row), 2.0)), floor(row))); }
      else {
        k *= 1.0 - 0.13 * smoothstep(0.75, 1.0, fract(vW.y / 0.2));
        // Tall sashes with white frames, and a door in some of the walls
        float col = floor(vW.x / 2.3 + 0.5), lev = floor(vW.y / 2.7); vec2 q = vec2(vW.x - col * 2.3, vW.y - lev * 2.7 - 1.5);
        bool door = lev < 0.5 && hash(vec2(col, vW.z * 91.0)) > 0.78;
        if (door) q.y += 0.42;
        vec2 h = door ? vec2(0.45, 1.05) : vec2(0.4, 0.68);
        if (lev < 2.0) {
          k = mix(k, vec3(0.97, 0.95, 0.9), box(q, h + 0.13, e));
          vec3 pane = door ? mix(vec3(0.34, 0.27, 0.2), vec3(0.27, 0.36, 0.3), step(0.5, vW.z)) : mix(vec3(0.27, 0.34, 0.38), vec3(0.45, 0.53, 0.56), smoothstep(-0.5, 0.6, q.y + q.x));
          k = mix(k, pane, box(q, h, e)); if (!door) k = mix(k, vec3(0.95, 0.93, 0.88), max(box(q, vec2(0.4, 0.035), e), box(q, vec2(0.025, 0.68), e)));
        }
      }
      c = mix(c, k, near);
    }
    o = vec4(haze(c * vL, vD), 1.0);
  }
`;

export type Scene = {
  /** `soft` lets the years run on to the one asked for. */
  setYear: (y: number, soft?: boolean) => void;
  fly: (i: number, now?: boolean) => void;
  /** Goes to a named place and frames it. */
  visit: (i: number) => void;
  zoom: (by: number) => void;
  wheel: (on: boolean) => void;
  /** Stages the festival of a year and goes there, or clears it away. */
  festival: (year: number | null) => void;
  /** Puts up one shot of the film, and then moves along it from 0 to 1. */
  shot: (s: Shot, secs: number) => void;
  along: (u: number, speaker: string | null, mouth?: Mouth) => void;
  /** Glides to a point between two views. */
  glide: (a: View, b: View, t: number) => void;
  /** Lets the visitor turn the land, or leaves the pointer to the page. */
  hold: (on: boolean) => void;
  /** Sways gently when left alone. */
  drift: (on: boolean) => void;
  dispose: () => void;
};

type View = { readonly at: readonly [number, number, number]; readonly from: readonly [number, number, number] };

export async function makeScene(
  host: HTMLElement,
  opts: { views: readonly View[]; places: { lon: number; lat: number; near?: number }[]; onPlace: (i: number, x: number, y: number, shown: boolean) => void; small: boolean; still: boolean; progress: (n: number) => void },
): Promise<Scene> {
  let got = 0;
  const step = <T,>(p: Promise<T>) => p.then((v) => (opts.progress(++got / 6), v));
  const bin = (f: string) => step(fetch(DIR + f).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(f)))));
  const img = (f: string) => step(new THREE.TextureLoader().loadAsync(DIR + f));
  const [hills, houses, orchard, trees, vines, ground, lines] = await Promise.all([bin("hills.bin"), bin("houses.bin"), bin("orchard.bin"), bin("trees.bin"), bin("vines.bin"), img("ground.png"), img("lines.webp")]);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  let ratio = Math.min(window.devicePixelRatio, opts.small ? 1.75 : 2);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";
  const sky = new THREE.Color("#dfe6e2");
  const scene = new THREE.Scene();
  const cv = document.createElement("canvas");
  cv.width = 2;
  cv.height = 256;
  const cx = cv.getContext("2d")!;
  const gr = cx.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#9fc3d2");
  gr.addColorStop(0.55, "#dfe6e2");
  gr.addColorStop(1, "#dfe6e2");
  cx.fillStyle = gr;
  cx.fillRect(0, 0, 2, 256);
  scene.background = new THREE.CanvasTexture(cv);

  ground.minFilter = ground.magFilter = THREE.NearestFilter;
  ground.generateMipmaps = false;
  lines.anisotropy = 4;
  const shared = {
    uYear: { value: 1920 },
    uSun: { value: new THREE.Vector3(0.62, 0.6, 0.5).normalize() },
    uSky: { value: new THREE.Vector3(sky.r, sky.g, sky.b).set(0.875, 0.902, 0.886) },
    uFog: { value: new THREE.Vector2(55, 175) },
    uHide: { value: new THREE.Vector3(0, 0, 0) },
  };
  const mat = (vertexShader: string, fragmentShader: string, more: Record<string, THREE.IUniform> = {}) =>
    new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader, fragmentShader, uniforms: { ...shared, ...more } });

  // The land
  const H = new Uint16Array(hills);
  const height = (x: number, z: number) => {
    const i = Math.max(0, Math.min(GW - 1.001, (x / W + 0.5) * (GW - 1)));
    const j = Math.max(0, Math.min(GH - 1.001, (z / D + 0.5) * (GH - 1)));
    const a = i | 0, b = j | 0, u = i - a, v = j - b, g = (p: number, q: number) => H[q * GW + p];
    return ((g(a, b) * (1 - u) + g(a + 1, b) * u) * (1 - v) + (g(a, b + 1) * (1 - u) + g(a + 1, b + 1) * u) * v) * (M * STRETCH) / 40;
  };
  const land = new THREE.PlaneGeometry(W, D, (opts.small ? 260 : GW - 1), (opts.small ? 275 : GH - 1));
  land.rotateX(-Math.PI / 2);
  const lp = land.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < lp.count; i++) lp.setY(i, height(lp.getX(i), lp.getZ(i)));
  land.computeVertexNormals();
  scene.add(new THREE.Mesh(land, mat(GROUND_V, GROUND_F, { uGround: { value: ground }, uLines: { value: lines } })));
  // A cut edge, like a model on a table.
  const skirt: number[] = [];
  const edge = (ax: number, az: number, bx: number, bz: number) => {
    const n = 120;
    for (let i = 0; i < n; i++) {
      const p = (t: number) => [ax + (bx - ax) * t, az + (bz - az) * t] as const;
      const [x0, z0] = p(i / n), [x1, z1] = p((i + 1) / n), h0 = height(x0, z0), h1 = height(x1, z1), b = -2.2;
      skirt.push(x0, h0, z0, x0, b, z0, x1, h1, z1, x1, h1, z1, x0, b, z0, x1, b, z1);
    }
  };
  edge(-W / 2, D / 2, W / 2, D / 2); edge(W / 2, D / 2, W / 2, -D / 2); edge(W / 2, -D / 2, -W / 2, -D / 2); edge(-W / 2, -D / 2, -W / 2, D / 2);
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.Float32BufferAttribute(skirt, 3));
  scene.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: "#8d7a63", side: THREE.DoubleSide })));

  // Trees and houses: one shape each, drawn many times
  const meshes: { g: THREE.InstancedBufferGeometry; n: number }[] = [];
  const add = (base: THREE.BufferGeometry, n: number, material: THREE.Material) => {
    const g = base as THREE.InstancedBufferGeometry;
    g.instanceCount = n;
    const mesh = new THREE.Mesh(g, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    meshes.push({ g, n });
  };
  const inst = (from: THREE.BufferGeometry) => {
    const g = new THREE.InstancedBufferGeometry();
    g.index = from.index;
    for (const k of Object.keys(from.attributes)) g.setAttribute(k, from.attributes[k] as THREE.BufferAttribute);
    return g;
  };
  const place = (v: DataView, at: number, out: Float32Array, i: number) => {
    const x = (v.getUint16(at, true) / 65535 - 0.5) * W, z = (0.5 - v.getUint16(at + 2, true) / 65535) * D;
    out.set([x, height(x, z) - 0.004, z], i * 3);
  };
  const share = opts.small ? 0.5 : 1;
  const forest = (buf: ArrayBuffer, shape: THREE.BufferGeometry, blossom: number, part = share) => {
    const v = new DataView(buf), n = Math.floor((buf.byteLength / 8) * part), at = new Float32Array(n * 3), t = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const o = i * 8;
      place(v, o, at, i);
      t.set([v.getUint8(o + 4) + META.y0, v.getUint8(o + 5) + META.y0, v.getUint8(o + 6) / 150, v.getUint8(o + 7)], i * 4);
    }
    const g = inst(shape);
    g.setAttribute("aAt", new THREE.InstancedBufferAttribute(at, 3));
    g.setAttribute("aT", new THREE.InstancedBufferAttribute(t, 4));
    add(g, n, mat(TREE_V, FLAT_F, { uBlossom: { value: blossom }, uBig: { value: opts.small ? 1.25 : 1 } }));
  };
  forest(orchard, new THREE.OctahedronGeometry(1, opts.small ? 0 : 1), 1);
  forest(trees, new THREE.IcosahedronGeometry(1, 0), 0);
  forest(vines, new THREE.IcosahedronGeometry(1, 0), 0, 1);
  {
    const v = new DataView(houses), n = houses.byteLength / 10, at = new Float32Array(n * 3), s = new Float32Array(n * 4), y = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const o = i * 10;
      place(v, o, at, i);
      s.set([(v.getUint8(o + 4) / 3) * M, (v.getUint8(o + 5) / 3) * M, (v.getUint8(o + 7) / 10) * M * STRETCH, (v.getUint8(o + 6) / 255) * Math.PI], i * 4);
      y.set([v.getUint8(o + 8) + META.y0, v.getUint8(o + 9) + META.y0], i * 2);
    }
    // Four walls and a pitched roof; y above 1 is the ridge.
    const P: number[] = [], N: number[] = [], R: number[] = [];
    const face = (pts: number[][], nrm: number[], roof: number) => { for (const k of pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) { P.push(...pts[k]); N.push(...nrm); R.push(roof); } };
    const h = 0.5;
    face([[-h, 0, h], [h, 0, h], [h, 1, h], [-h, 1, h]], [0, 0, 1], 0);
    face([[h, 0, -h], [-h, 0, -h], [-h, 1, -h], [h, 1, -h]], [0, 0, -1], 0);
    face([[h, 0, h], [h, 0, -h], [h, 1, -h], [h, 1, h]], [1, 0, 0], 0);
    face([[-h, 0, -h], [-h, 0, h], [-h, 1, h], [-h, 1, -h]], [-1, 0, 0], 0);
    face([[-h, 1, h], [h, 1, h], [h, 2, 0], [-h, 2, 0]], [0, 0.83, 0.55], 1);
    face([[h, 1, -h], [-h, 1, -h], [-h, 2, 0], [h, 2, 0]], [0, 0.83, -0.55], 1);
    face([[h, 1, h], [h, 1, -h], [h, 2, 0]], [1, 0, 0], 0);
    face([[-h, 1, -h], [-h, 1, h], [-h, 2, 0]], [-1, 0, 0], 0);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute("roof", new THREE.Float32BufferAttribute(R, 1));
    g.setAttribute("aAt", new THREE.InstancedBufferAttribute(at, 3));
    g.setAttribute("aS", new THREE.InstancedBufferAttribute(s, 4));
    g.setAttribute("aY", new THREE.InstancedBufferAttribute(y, 2));
    add(g, n, mat(HOUSE_V, HOUSE_F));
  }

  // The camera
  const cam = new THREE.PerspectiveCamera(38, 1, 0.2, 400);
  const ctl = new OrbitControls(cam, renderer.domElement);
  ctl.enableDamping = true;
  ctl.dampingFactor = 0.07;
  ctl.minDistance = 3;
  ctl.maxDistance = 150;
  ctl.maxPolarAngle = 1.42;
  ctl.enableZoom = opts.small;
  // On a touch screen an up-and-down swipe still scrolls the page; sideways turns the land, two fingers do the rest.
  if (opts.small) renderer.domElement.style.touchAction = "pan-y";
  const spot = (p: readonly [number, number, number]) => new THREE.Vector3((p[0] - META.west) * KX * M - W / 2, p[2] * M * STRETCH, D / 2 - (p[1] - META.south) * KY * M);
  let goal: { p: THREE.Vector3; t: THREE.Vector3 } | null = null, sway = false, fest: Festival | null = null, on = false, spotted = "";
  let jump = false, yearGoal = 1920;
  let trip: { a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; d: THREE.Vector3; t: number } | null = null;
 let dirty = 3;
  // Dissolves: the last picture is held on top and fades while the next one is already moving below.
  const veil = document.createElement("canvas");
  veil.setAttribute("aria-hidden", "true");
  Object.assign(veil.style, { position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0", pointerEvents: "none" });
  host.appendChild(veil);
  let fade = 0, drawn = false, cut = false, rail: { shot: Shot; u: number } | null = null, settle = 3.2;
  const dissolve = (secs: number) => {
    if (!drawn) return;
    const src = renderer.domElement;
    renderer.render(scene, cam);
    const k = Math.min(1, 1600 / Math.max(src.width, src.height));
    veil.width = Math.round(src.width * k); veil.height = Math.round(src.height * k);
    veil.getContext("2d")!.drawImage(src, 0, 0, veil.width, veil.height);
    veil.style.transition = "none"; veil.style.opacity = "1";
    fade = opts.still ? 0.25 : secs; cut = true;
  };
  const pull = () => (cam.aspect < 0.9 ? 1.45 : 1);
  const fly = (i: number, now = false) => {
    const v = opts.views[i], to = spot(v.at), from = spot(v.from).sub(to).multiplyScalar(pull()).add(to);
    if (now || opts.still) { cam.position.copy(from); ctl.target.copy(to); ctl.update(); trip = null; dirty = 3; return; }
    trip = { a: cam.position.clone(), b: from, c: ctl.target.clone(), d: to, t: 0 };
  };
  const visit = (i: number) => {
    const p = opts.places[i], to = spot([p.lon, p.lat, 0]), far = (p.near ?? 800) * M * pull(), g = 250 * M;
    to.y = height(to.x, to.z);
    // Look up the slope at places in the hills. On level ground keep the direction the visitor has.
    const sx = height(to.x + g, to.z) - height(to.x - g, to.z), sz = height(to.x, to.z + g) - height(to.x, to.z - g);
    const way = Math.hypot(sx, sz) / (2 * g) > 0.08 ? Math.atan2(-sz, -sx) : Math.atan2(cam.position.z - ctl.target.z, cam.position.x - ctl.target.x);
    const from = new THREE.Vector3();
    // Rise until no hill stands in between.
    for (let up = 0.6; up < 1.35; up += 0.08) {
      from.set(to.x + Math.cos(way) * Math.cos(up) * far, to.y + Math.sin(up) * far, to.z + Math.sin(way) * Math.cos(up) * far);
      let clear = true;
      for (let k = 0.12; k <= 1; k += 0.04) if (height(to.x + (from.x - to.x) * k, to.z + (from.z - to.z) * k) + 0.1 > to.y + (from.y - to.y) * k) clear = false;
      if (clear) break;
    }
    if (opts.still) { cam.position.copy(from); ctl.target.copy(to); ctl.update(); trip = null; dirty = 3; return; }
    trip = { a: cam.position.clone(), b: from, c: ctl.target.clone(), d: to, t: 0 }; dirty = 3;
  };
  ctl.addEventListener("start", () => { trip = null; goal = null; });
  ctl.addEventListener("change", () => (dirty = 2));
  /** At the festival the panel covers the foot of the picture, so the middle of the scene is moved up. */
  const frame = () => { const w = host.clientWidth, h = host.clientHeight; if (on && !rail) cam.setViewOffset(w, h, 0, Math.round(h * (cam.aspect < 0.9 ? 0.16 : 0.13)), w, h); else cam.clearViewOffset(); };
  /** Sets the camera for the film. */
  const aim = () => {
    const { shot: s, u } = rail!, e = u + 0.09 * Math.sin(u * Math.PI * 2 - Math.PI) * -1 * 0.6, c = s.cam, tall = cam.aspect < 0.9;
    const v = opts.still ? 0.6 : e;
    shared.uYear.value = s.to ? s.year + (s.to - s.year) * u * u * (3 - 2 * u) : s.year;
    if (c.kind === "valley") {
      const t = spot(c.a.at).lerp(spot(c.b.at), v), p = spot(c.a.from).lerp(spot(c.b.from), v);
      cam.position.copy(p.sub(t).multiplyScalar(pull()).add(t)); ctl.target.copy(t);
    } else {
      const mid = (a: P3, b: P3): P3 => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, a[2] + (b[2] - a[2]) * v];
      const who = c.kind === "person" ? c.on : undefined, see = mid(c.look, c.lookB ?? c.look), t = fest!.point(tall && who ? [see[0] * 0.4, see[1] * 0.25, see[2] - 0.22] : see, who), p = fest!.point(mid(c.a, c.b), who);
      // On an upright phone, stand further back.
      if (tall) p.sub(t).multiplyScalar(who ? 1.3 : 1.45).add(t);
      cam.position.copy(p); ctl.target.copy(t);
    }
    cam.lookAt(ctl.target);
  };
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    cam.aspect = w / h;
    frame();
    cam.updateProjectionMatrix();
    shared.uFog.value.set(55, 175).multiplyScalar(pull());
    dirty = 3;
  };
  size();
  fly(0, true);
  const ro = new ResizeObserver(size);
  ro.observe(host);
  let seen = true;
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; dirty = 2; });
  io.observe(host);

  const marks = opts.places.map((p) => { const v = spot([p.lon, p.lat, 0]); v.y = height(v.x, v.z) + 0.55; return v; });
  const up = new THREE.Vector3(0, 1, 0);
  let raf = 0, last = performance.now(), slow = 0;
  const tmp = new THREE.Vector3();
  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (t - last) / 1000);
    last = t;
    if (!seen) return;
    if (fest && on && fest.update(t / 1000, dt)) dirty = 2;
    if (rail) { aim(); dirty = 2; }
    if (!on && !rail && Math.abs(yearGoal - shared.uYear.value) > 0.02) { shared.uYear.value += (yearGoal - shared.uYear.value) * (1 - Math.exp(-dt * 5)); dirty = 2; }
    if (goal && !rail) {
      settle = Math.min(3.2, settle + dt * 0.9);
      const k = opts.still ? 1 : 1 - Math.exp(-dt * settle), to = goal.p.clone();
      if (sway && !opts.still) to.sub(goal.t).applyAxisAngle(up, Math.sin(t / 9000) * 0.16).add(goal.t);
      if (cam.position.distanceToSquared(to) + ctl.target.distanceToSquared(goal.t) > 1e-7) dirty = 2;
      cam.position.lerp(to, k);
      ctl.target.lerp(goal.t, k);
    }
    if (trip) {
      trip.t = Math.min(1, trip.t + dt / 2.2);
      const k = trip.t < 0.5 ? 4 * trip.t ** 3 : 1 - (-2 * trip.t + 2) ** 3 / 2;
      cam.position.lerpVectors(trip.a, trip.b, k);
      ctl.target.lerpVectors(trip.c, trip.d, k);
      if (trip.t === 1) trip = null;
      dirty = 2;
    }
    if (!rail) ctl.update();
    // Stay above the ground, and over the model.
    ctl.target.x = Math.max(-W / 2, Math.min(W / 2, ctl.target.x));
    ctl.target.z = Math.max(-D / 2, Math.min(D / 2, ctl.target.z));
    const under = height(cam.position.x, cam.position.z) + (on ? 0.07 : 0.6);
    if (cam.position.y < under && !rail) cam.position.y = under;
    const near = Math.max(rail ? 0.004 : 0.03, Math.min(0.2, cam.position.distanceTo(ctl.target) * 0.05));
    if (Math.abs(near - cam.near) > (rail ? 0.0005 : 0.004)) { cam.near = near; cam.updateProjectionMatrix(); }
    if (dirty <= 0) return;
    dirty--;
    renderer.render(scene, cam);
    drawn = true;
    if (cut) { cut = false; requestAnimationFrame(() => { veil.style.transition = `opacity ${fade}s cubic-bezier(0.45, 0, 0.4, 1)`; veil.style.opacity = "0"; }); }
    const w = host.clientWidth, h = host.clientHeight;
    marks.forEach((v, i) => { tmp.copy(v).project(cam); opts.onPlace(i, ((tmp.x + 1) / 2) * w, ((1 - tmp.y) / 2) * h, tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05); });
    // On a slow machine, draw fewer pixels and then fewer trees.
    slow = dirty > 0 && dt > 0.045 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 14) {
      slow = 0;
      if (ratio > 1) renderer.setPixelRatio((ratio = Math.max(1, ratio * 0.75)));
      else if (!on) for (const m of meshes.slice(0, 2)) m.g.instanceCount = Math.max(m.n * 0.35, m.g.instanceCount * 0.8) | 0;
    }
  };
  raf = requestAnimationFrame(tick);

  const festive = () => { fest ??= makeFestival({ common: COMMON, shared, flat: FLAT_F, ground: GROUND_F, groundVert: GROUND_V, textures: { uGround: { value: ground }, uLines: { value: lines } }, M, stretch: STRETCH, W, D, world: (lon, lat) => { const v = spot([lon, lat, 0]); return [v.x, v.z]; }, height, orchard, trees, y0: META.y0, small: opts.small, still: opts.still }); };

  return {
    setYear: (y, soft) => { yearGoal = y; if (!soft || jump || opts.still) shared.uYear.value = y; dirty = 2; },
    fly,
    visit,
    zoom: (by) => { trip = null; const d = cam.position.clone().sub(ctl.target); d.setLength(Math.max(ctl.minDistance, Math.min(ctl.maxDistance, d.length() * by))); cam.position.copy(ctl.target).add(d); dirty = 3; },
    wheel: (v) => { ctl.enableZoom = v; },
    hold: (v) => { ctl.enabled = v; renderer.domElement.style.touchAction = "pan-y"; },
    drift: (v) => { sway = v; },
    glide: (a, b, t) => {
      const mix = (p: readonly [number, number, number], q: readonly [number, number, number]) => spot(p).lerp(spot(q), t), to = mix(a.at, b.at);
      const from = goal;
      goal = { p: mix(a.from, b.from).sub(to).multiplyScalar(pull()).add(to), t: to };
      // After the festival, start from the wide view and not from the middle of the crowd.
      if (jump) { jump = false; settle = 3.2; cam.position.copy(goal.p).sub(goal.t).multiplyScalar(0.86).add(goal.t); ctl.target.copy(goal.t); }
      else if (!from) settle = 1.2;
      trip = null; dirty = 2;
    },
    festival: (year) => {
      if (year === null) {
        if (on) { dissolve(1.1); jump = true; on = false; spotted = ""; scene.remove(fest!.group); shared.uHide.value.z = 0; ctl.minDistance = 3; frame(); dirty = 3; }
        return;
      }
      festive();
      if (!fest) return;
      const arriving = !on;
      dissolve(arriving ? 1.2 : 0.8);
      if (arriving) { scene.add(fest.group); on = true; frame(); }
      fest.show(year);
      shared.uYear.value = year;
      const g = fest.site(), at = placeOf(g), c = spot([at.lon, at.lat, 0]);
      c.y = height(c.x, c.z);
      shared.uHide.value.set(c.x, c.z, RADIUS * M);
      ctl.minDistance = 0.35;
      if (g !== spotted) {
        spotted = g;
        const a = eyeOf(g), far = cam.aspect < 0.9 ? 1.3 : 0.98;
        c.y += 0.05;
        goal = { t: c, p: new THREE.Vector3(c.x + Math.cos(a) * far, c.y + 0.235 * (far / 0.98), c.z + Math.sin(a) * far) };
        trip = null;
        // Come down from above, or closer in, once the picture has begun to change.
        const start = goal.p.clone().sub(c).multiplyScalar(arriving ? 2.1 : 1.22);
        if (arriving) start.y *= 1.25;
        if (!opts.still) { cam.position.copy(c).add(start); ctl.target.copy(c); settle = arriving ? 0.5 : 0.9; }
      }
      dirty = 3;
    },
    shot: (s, secs) => {
      dissolve(s.scene ? 1.3 : 0.55);
      void secs;
      ctl.enabled = false; goal = null; trip = null; spotted = "";
      if (s.festival) {
        festive();
        if (!on) { scene.add(fest!.group); on = true; }
        fest!.show(s.year, { cast: s.cast ?? [], planting: s.planting, rain: s.rain });
        fest!.update(performance.now() / 1000, 9);
        const at = placeOf(fest!.site()), c = spot([at.lon, at.lat, 0]);
        shared.uHide.value.set(c.x, c.z, RADIUS * M);
      } else if (on) { on = false; scene.remove(fest!.group); shared.uHide.value.z = 0; }
      rail = { shot: s, u: 0 };
      frame(); aim(); dirty = 3;
    },
    along: (u, speaker, mouth) => { if (rail) rail.u = Math.max(0, Math.min(1, u)); fest?.talk(speaker, mouth); },
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      ctl.dispose();
      fest?.dispose();
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
      ground.dispose();
      lines.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      veil.remove();
    },
  };
}
