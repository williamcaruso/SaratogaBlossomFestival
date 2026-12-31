import * as THREE from "three";

/**
 * The things of the festival: horses, oxen, wagons, electric cars, automobiles, people and buildings.
 * One shape each, drawn many times. The front of anything that drives is toward -x; people face +x. Metres.
 *
 * A part can be jointed. Its `rig` is [what it is, the joint's x and y, one more number], and the
 * drawing program bends it by how far the thing has travelled, so that wheels roll and feet do not slide.
 * What we know of how these looked comes from the photographs of 1912 and the picture of the electric cars.
 */
export const COL = {
  white: [0.96, 0.94, 0.89], cream: [0.9, 0.84, 0.72], wood: [0.6, 0.48, 0.35], dark: [0.17, 0.15, 0.15], skin: [0.8, 0.6, 0.47], leaf: [0.3, 0.41, 0.22], bark: [0.33, 0.26, 0.21],
  bloom: [0.97, 0.9, 0.89], pink: [0.93, 0.7, 0.75], roof: [0.42, 0.33, 0.28], red: [0.6, 0.17, 0.17], blue: [0.22, 0.31, 0.47], gold: [0.83, 0.66, 0.3], glass: [0.4, 0.49, 0.53], straw: [0.85, 0.75, 0.52], canvas: [0.86, 0.81, 0.69], ox: [0.45, 0.27, 0.19],
  iron: [0.24, 0.23, 0.24], leather: [0.27, 0.17, 0.12], brass: [0.85, 0.68, 0.32], gear: [0.55, 0.24, 0.16], plank: [0.67, 0.54, 0.39], hoof: [0.2, 0.17, 0.15], tyre: [0.62, 0.6, 0.56], brick: [0.56, 0.3, 0.24], trim: [0.8, 0.76, 0.66], pane: [0.27, 0.34, 0.38],
} as const;
export type C = keyof typeof COL;
type Paint = C | readonly number[];
type V3 = readonly [number, number, number];

/** What a jointed part is. */
export const RIG = { still: 0, wheel: 1, fore: 2, hind: 3, neck: 4, tail: 5, mane: 6, leg: 7, arm: 8, hem: 9, rider: 10, head: 11, trunk: 13 } as const;

const spline = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

/** Builds one shape from many; `tint` 1 or 2 takes the color given to each copy instead, and 3 the skin. */
export class Kit {
  p: number[] = []; n: number[] = []; c: number[] = []; t: number[] = []; r: number[] = [];
  private j: readonly number[] = [0, 0, 0, 0];
  /** Everything added after this belongs to the joint given. */
  rig(kind: number, x = 0, y = 0, w = 0) { this.j = [kind, x, y, w]; return this; }
  add(g: THREE.BufferGeometry, color: Paint, tint = 0) {
    const f = g.index ? g.toNonIndexed() : g, a = f.attributes.position.array, b = f.attributes.normal.array, k = typeof color !== "string" ? color : tint ? [1, 1, 1] : COL[color];
    for (let i = 0; i < a.length; i++) { this.p.push(a[i]); this.n.push(b[i]); }
    for (let i = 0; i < a.length / 3; i++) { this.c.push(k[0], k[1], k[2]); this.t.push(tint); this.r.push(...this.j); }
    f.dispose(); g.dispose();
    return this;
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: Paint, tint = 0, turn = 0) { return this.add(new THREE.BoxGeometry(w, h, d).rotateY(turn).translate(x, y + h / 2, z), color, tint); }
  drum(x: number, y: number, z: number, r1: number, r0: number, h: number, color: Paint, tint = 0, seg = 7) { return this.add(new THREE.CylinderGeometry(r1, r0, h, seg).translate(x, y + h / 2, z), color, tint); }
  ball(x: number, y: number, z: number, r: number, color: Paint, tint = 0, detail = 0, sy = 1) { return this.add(new THREE.IcosahedronGeometry(r, detail).scale(1, sy, 1).translate(x, y, z), color, tint); }
  egg(x: number, y: number, z: number, a: number, b: number, c: number, color: Paint, tint = 0, seg = 12) { return this.add(new THREE.SphereGeometry(1, seg, Math.max(4, Math.round(seg * 0.7))).scale(a, b, c).translate(x, y, z), color, tint); }
  /** A round bar from one point to another. */
  bar(a: V3, b: V3, r: number, color: Paint, tint = 0, seg = 6) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), l = d.length();
    return this.add(new THREE.CylinderGeometry(r, r, l, seg).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), color, tint);
  }
  /** A flat strap round something that runs along x. */
  band(x: number, y: number, up: number, out: number, wide: number, color: Paint, lean = 0) { return this.add(new THREE.CylinderGeometry(1, 1, wide, 20, 1, true).rotateZ(Math.PI / 2).scale(1, up, out).rotateZ(lean).translate(x, y, 0), color); }
  /** One smooth skin through rings of [x, y, z, half its height, half its width]. */
  loft(rings: readonly (readonly number[])[], color: Paint, tint = 0, seg = 12, sub = 3) {
    const at = (i: number) => rings[Math.max(0, Math.min(rings.length - 1, i))], R: number[][] = [];
    for (let i = 0; i < rings.length - 1; i++) for (let s = 0; s < sub; s++) R.push(at(i).map((_, k) => spline(at(i - 1)[k], at(i)[k], at(i + 1)[k], at(i + 2)[k], s / sub)));
    R.push([...rings[rings.length - 1]]);
    const P: number[] = [], I: number[] = [], T = new THREE.Vector3(), N = new THREE.Vector3(0, 0, 1), B = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
    R.forEach((r, i) => {
      const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)];
      T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); N.copy(Z).addScaledVector(T, -Z.dot(T)).normalize(); B.crossVectors(T, N);
      for (let k = 0; k < seg; k++) { const w = (k / seg) * Math.PI * 2, u = Math.cos(w) * Math.max(0.001, r[4]), v = Math.sin(w) * Math.max(0.001, r[3]); P.push(r[0] + N.x * u + B.x * v, r[1] + N.y * u + B.y * v, r[2] + N.z * u + B.z * v); }
    });
    for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + ((k + 1) % seg); I.push(a, b, a + seg, b, b + seg, a + seg); }
    for (const [i, flip] of [[0, false], [R.length - 1, true]] as const) { const c = P.length / 3; P.push(R[i][0], R[i][1], R[i][2]); for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + ((k + 1) % seg); if (flip) I.push(a, b, c); else I.push(b, a, c); } }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    // Rings may run either way, so make sure the skin faces out.
    const n = g.attributes.normal, m = Math.floor(R.length / 2) * seg, r = R[Math.floor(R.length / 2)];
    if ((P[m * 3] - r[0]) * n.getX(m) + (P[m * 3 + 1] - r[1]) * n.getY(m) + (P[m * 3 + 2] - r[2]) * n.getZ(m) < 0) for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    return this.add(g, color, tint);
  }
  /** A lock of hair: a strip through points that narrows, looser toward its end. `across` is the way it is wide. */
  lock(pts: readonly V3[], across: V3, wide: number, out: V3, color: Paint, tint = 0) {
    const k = typeof color === "string" ? COL[color] : color, [kind, jx, jy] = this.j, last = pts.length - 1, w = (i: number) => wide * (i === 0 ? 0.8 : 1) * Math.pow(1 - i / (last + 0.25), 0.55), l = Math.hypot(...out) || 1;
    for (let i = 0; i < last; i++) {
      const a = pts[i], b = pts[i + 1], q = (p: V3, s: number, v: number) => [p[0] + across[0] * s * v, p[1] + across[1] * s * v, p[2] + across[2] * s * v], A = q(a, -1, w(i)), B = q(a, 1, w(i)), C2 = q(b, -1, w(i + 1)), D = q(b, 1, w(i + 1)), u = i / last, v = (i + 1) / last;
      for (const [p, e] of [[A, u], [B, u], [C2, v], [B, u], [D, v], [C2, v]] as const) { this.p.push(p[0], p[1], p[2]); this.n.push(out[0] / l, out[1] / l, out[2] / l); const s = 1 - 0.16 * e; this.c.push(k[0] * s, k[1] * s, k[2] * s); this.t.push(tint); this.r.push(kind, jx, jy, e); }
    }
    return this;
  }
  /** A wooden wheel with spokes, that rolls. */
  spoked(x: number, z: number, r: number, spokes = 12, rim: Paint = "gear", tyre: Paint = "iron", fat = 0.035) {
    this.rig(RIG.wheel, x, r, r);
    this.add(new THREE.TorusGeometry(r - fat, fat, 6, 28).translate(x, r, z), tyre).add(new THREE.TorusGeometry(r - fat * 2.4, fat * 0.95, 5, 28).translate(x, r, z), rim);
    this.add(new THREE.CylinderGeometry(r * 0.15, r * 0.15, 0.2, 10).rotateX(Math.PI / 2).translate(x, r, z), rim).add(new THREE.CylinderGeometry(r * 0.08, r * 0.08, 0.26, 8).rotateX(Math.PI / 2).translate(x, r, z), "iron");
    for (let i = 0; i < spokes; i++) this.add(new THREE.BoxGeometry(0.036, r - fat * 2, 0.034).translate(0, (r - fat * 2) / 2, 0).rotateZ((i / spokes) * Math.PI * 2).translate(x, r, z), rim);
    return this.rig(0);
  }
  /** A solid wheel, for things far off. */
  wheel(x: number, z: number, r: number, w = 0.12, color: Paint = "dark") { return this.add(new THREE.CylinderGeometry(r, r, w, 12).rotateX(Math.PI / 2).translate(x, r, z), color).add(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.02, 10).rotateX(Math.PI / 2).translate(x, r, z), "wood"); }
  gable(x: number, y: number, z: number, w: number, h: number, d: number, color: Paint) {
    const g = new THREE.BufferGeometry(), a = w / 2, b = d / 2;
    g.setAttribute("position", new THREE.Float32BufferAttribute([-a, 0, b, a, 0, b, a, h, 0, -a, 0, b, a, h, 0, -a, h, 0, a, 0, -b, -a, 0, -b, -a, h, 0, a, 0, -b, -a, h, 0, a, h, 0, a, 0, b, a, 0, -b, a, h, 0, -a, 0, -b, -a, 0, b, -a, h, 0], 3));
    g.computeVertexNormals();
    return this.add(g.translate(x, y, z), color);
  }
  geo() {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute("tint", new THREE.Float32BufferAttribute(this.t, 1));
    g.setAttribute("rig", new THREE.Float32BufferAttribute(this.r, 4));
    return g;
  }
}

/** How far each copy has gone, its gait (0 stands, 1 walks, 2 trots, 3 gallops; people 4 clap, 5 wave), the slope under it, and a number of its own. */
export const FEST_VERT = (common: string) => /* glsl */ `
  ${common}
  uniform float uTime; uniform float uShow; uniform float uDark;
  in vec3 color; in float tint; in vec4 rig; in vec4 iP; in vec4 iS; in vec3 iA; in vec3 iB; in vec4 iM;
  out vec3 vC; out float vD; out float vL;
#ifdef FACE
  in vec2 uv; out vec2 vU;
#endif
  const float TAU = 6.28318;
  vec2 spin(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
  // A leg through one step: its angle, and how far the knee is lifted. On the ground it goes back at an even pace.
  vec2 tread(float ph, float duty, float A) {
    ph = fract(ph);
    if (ph < duty) return vec2(mix(-A, A, ph / duty), 0.0);
    float q = (ph - duty) / (1.0 - duty);
    return vec2(mix(A, -A, q * q * (3.0 - 2.0 * q)), sin(q * 3.14159));
  }
  void main() {
    vec3 p = position, n = normal;
    float kind = rig.x, gait = iM.y, own = iM.w, gone = iM.x / iS.x, t = uTime;
    vec2 o = rig.yz;
    if (kind > 0.5 && kind < 1.5) { float a = mod(gone / rig.w, TAU); p.xy = o + spin(p.xy - o, a); n.xy = spin(n.xy, a); }
    else if ((kind > 1.5 && kind < 6.5) || kind > 12.5 || (kind > 9.5 && kind < 10.5)) {
      // Horses, oxen and their riders
      bool walk = gait > 0.5 && gait < 1.5, trot = gait > 1.5 && gait < 2.5, gallop = gait > 2.5;
      float stride = walk ? 1.75 : trot ? 2.7 : 4.9, P = gone / stride + own;
      if (kind > 1.5 && kind < 3.5) {
        float leg = rig.w, hind = step(2.5, kind);
        if (gait > 0.5) {
          float off = walk ? (leg < 0.5 ? 0.25 : leg < 1.5 ? 0.75 : leg < 2.5 ? 0.0 : 0.5) : trot ? (leg < 0.5 || leg > 2.5 ? 0.0 : 0.5) : (leg < 0.5 ? 0.46 : leg < 1.5 ? 0.6 : leg < 2.5 ? 0.0 : 0.13);
          float duty = walk ? 0.62 : trot ? 0.42 : 0.27, A = walk ? 0.45 : trot ? 0.52 : 0.72, K = walk ? 0.75 : trot ? 1.25 : 1.5;
          vec2 s = tread(P - off, duty, A);
          vec2 knee = o + vec2(hind * 0.13, -o.y * 0.48);
          float low = 1.0 - smoothstep(knee.y - 0.07, knee.y + 0.07, p.y), foot = 1.0 - smoothstep(0.1, 0.2, p.y);
          float fold = s.y * K * (hind > 0.5 ? 0.85 : 1.0);
          vec2 ank = vec2(knee.x - hind * 0.08, 0.17);
          p.xy = ank + spin(p.xy - ank, fold * 0.45 * foot); n.xy = spin(n.xy, fold * 0.45 * foot);
          p.xy = knee + spin(p.xy - knee, fold * low); n.xy = spin(n.xy, fold * low);
          // The knee leads as the leg comes forward.
          float a = s.x - s.y * (hind > 0.5 ? 0.35 : 0.5) * (walk ? 0.45 : 0.8), top = 1.0 - smoothstep(o.y - 0.02, o.y + 0.22, p.y);
          p.xy = o + spin(p.xy - o, a * mix(0.25, 1.0, top)); n.xy = spin(n.xy, a * top);
        }
      } else if (kind > 3.5 && kind < 6.5 && kind != 5.0) {
        // The neck reaches and dips with the stride; the mane goes with it and streams.
        float far = smoothstep(0.0, 0.6, length(p.xy - o)), nod = walk ? 0.055 * sin(TAU * P * 2.0) : trot ? 0.03 * sin(TAU * P * 2.0) : gallop ? 0.26 + 0.13 * sin(TAU * P + 2.2) : 0.07 * sin(t * 0.55 + own * 40.0) + 0.1 * smoothstep(0.75, 1.0, sin(t * 0.23 + own * 17.0));
        p.xy = o + spin(p.xy - o, nod * far); n.xy = spin(n.xy, nod * far);
        if (kind > 5.5) {
          float w = rig.w, blow = gallop ? 1.0 : trot ? 0.45 : 0.1, wave = sin(t * (3.0 + blow * 9.0) - w * 3.0 + position.x * 9.0 + own * 9.0);
          p.x += w * w * blow * (0.2 + 0.07 * wave); p.y += w * blow * (0.13 + 0.09 * wave + 0.05 * sin(TAU * P * (gallop ? 1.0 : 2.0) - w)); p.z += w * wave * (0.012 + 0.03 * blow);
        }
      } else if (kind > 4.5 && kind < 5.5) {
        float w = rig.w, blow = gallop ? 1.0 : trot ? 0.42 : walk ? 0.14 : 0.0, slow = t * (1.6 + blow * 6.0) + own * 30.0;
        float a = blow * (1.02 + 0.13 * sin(slow - w * 2.6)) * smoothstep(0.0, 0.5, w);
        p.xy = o + spin(p.xy - o, a); n.xy = spin(n.xy, a);
        p.y += w * w * blow * 0.2 * sin(slow * 1.1 - w * 3.4);
        p.z += w * (sin(slow - w * 2.0) * (0.05 + 0.06 * blow) + (blow < 0.2 ? 0.16 * smoothstep(0.6, 1.0, sin(t * 0.7 + own * 21.0)) * sin(t * 4.0) : 0.0));
      }
      // The body rises and falls, and rocks at the gallop. Feet that are down stay down.
      float lift = walk ? 0.014 * sin(TAU * P * 2.0) : trot ? 0.04 * sin(TAU * P * 2.0 + 0.7) : gallop ? 0.085 * sin(TAU * P - 1.0) : 0.004 * sin(t * 1.7 + own * 9.0), rock = gallop ? 0.075 * sin(TAU * P + 0.5) : walk ? 0.008 * sin(TAU * P * 2.0) : 0.0;
      if (kind > 9.5 && kind < 10.5) { float high = max(0.0, p.y - 1.45); p.x -= high * (gallop ? 0.26 + 0.05 * sin(TAU * P) : trot ? 0.06 : 0.0); lift *= gallop ? 1.15 : 1.35; }
      vec2 c0 = vec2(0.0, 1.2); p.xy = c0 + spin(p.xy - c0, rock); n.xy = spin(n.xy, rock);
      p.y += lift * smoothstep(0.1, 0.9, p.y);
    }
    else if (kind > 6.5 && kind < 7.5 && gait > 0.5 && gait < 3.5) {
      float run = step(1.5, gait), P = gone / mix(1.4, 2.5, run) + own; vec2 s = tread(P + rig.w, mix(0.6, 0.36, run), mix(0.42, 0.62, run)), k = vec2(o.x, o.y * 0.54);
      float low = 1.0 - smoothstep(k.y - 0.06, k.y + 0.06, p.y), fold = -s.y * mix(0.85, 1.6, run) * low, top = 1.0 - smoothstep(o.y - 0.04, o.y + 0.1, p.y), a = (-s.x + s.y * mix(0.3, 0.6, run)) * top;
      p.xy = k + spin(p.xy - k, fold); n.xy = spin(n.xy, fold); p.xy = o + spin(p.xy - o, a); n.xy = spin(n.xy, a);
    }
    else if (kind > 7.5 && kind < 8.5) {
      float side = sign(position.z), a = 0.0;
      if (gait > 0.5 && gait < 3.5) { float run = step(1.5, gait), P = gone / mix(1.4, 2.5, run) + own; a = sin(TAU * (P + rig.w) + 1.0) * mix(0.34, 0.8, run) + run * 0.35; }
      else if (gait > 3.5 && gait < 4.5) { float beat = 0.5 + 0.5 * sin(t * (8.0 + own * 3.0) + own * 20.0), far = smoothstep(0.1, 0.5, o.y - p.y); a = 1.15; p.z -= side * far * (0.13 + 0.085 * beat); }
      else if (gait > 4.5) { a = side > 0.0 ? 2.65 + 0.28 * sin(t * 5.5 + own * 9.0) : 0.06; }
      else a = 0.05 * sin(t * 0.9 + own * 20.0 + side) + 0.03;
      p.xy = o + spin(p.xy - o, a); n.xy = spin(n.xy, a);
    }
    else if (kind > 8.5 && kind < 9.5) { float P = gone / 1.4 + own, low = 1.0 - smoothstep(0.0, 0.9, p.y); if (gait > 0.5 && gait < 3.5) { p.x += sin(TAU * P * 2.0) * 0.045 * low; p.z += sin(TAU * P) * 0.05 * low; } else p.x += sin(t * 1.1 + own * 20.0) * 0.012 * low; }
    else if (kind > 10.5 && kind < 11.5) { float a = (gait > 0.5 && gait < 3.5 ? 0.12 : 0.34) * sin(t * 0.41 + own * 40.0) * sin(t * 0.17 + own * 11.0); p.xz = o.x * vec2(1.0, 0.0) + spin(p.xz - vec2(o.x, 0.0), a); n.xz = spin(n.xz, a); }

    p *= iS.xyz;
#ifdef FACE
    vU = vec2((uv.x - 0.25) * 2.0, uv.y);
#endif
    float pop = smoothstep(0.0, 1.0, clamp(uShow * 1.6 - fract(own * 7.0) * 0.6, 0.0, 1.0));
    p.y *= pop;
    // People shift their weight from foot to foot, and walkers rise at each step.
    if (iS.w > 0.0) { p.x += sin(t * 0.8 + iS.w * 3.0) * 0.012 * p.y; p.z += sin(t * 0.55 + iS.w * 5.0) * 0.02 * p.y; }
    if (kind > 6.5 && kind < 11.5 && kind != 10.0 && gait > 0.5 && gait < 3.5) p.y += abs(sin(TAU * (gone / 1.4 + own))) * 0.025;
    // Lean into a turn, then lie along the slope.
    if (iS.w < 0.0) { p.yz = spin(p.yz, -iS.w); n.yz = spin(n.yz, -iS.w); }
    p.xy = spin(p.xy, iM.z); n.xy = spin(n.xy, iM.z);
    float c = cos(iP.w), s = sin(iP.w); mat2 R = mat2(c, s, -s, c);
    p.xz = R * p.xz; n.xz = R * n.xz;
    vec4 m = modelViewMatrix * vec4(iP.xyz + p, 1.0);
    float who = fract(own * 13.0);
    vec3 skin = who < 0.7 ? mix(vec3(0.95, 0.77, 0.65), vec3(0.88, 0.68, 0.54), who / 0.7) : mix(vec3(0.80, 0.59, 0.44), vec3(0.56, 0.38, 0.28), (who - 0.7) / 0.3);
    vC = tint < 0.5 ? color : tint < 1.5 ? iA * color : tint < 2.5 ? iB * color : skin;
    float sun = max(0.0, dot(normalize(n), uSun));
    vL = (0.56 + 0.55 * sun + 0.1 * n.y) * uDark;
    if (kind > 1.5 && kind < 6.5 || kind > 12.5) vL += 0.16 * pow(sun, 5.0) * uDark; // a brushed coat
    if (tint > 2.5) vL = mix(vL, 1.0, 0.45);
    vD = -m.z; gl_Position = projectionMatrix * m;
  }
`;

const W: readonly number[] = [1, 1, 1];
const shade = (k: number): readonly number[] => [k, k, k];

/** A horse. Tint 1 is the coat; 2 is the mane, the tail and the lower legs. */
function horse(k = new Kit()) {
  k.rig(RIG.trunk).loft([[0.9, 1.36, 0, 0.05, 0.05], [0.82, 1.29, 0, 0.23, 0.17], [0.6, 1.25, 0, 0.325, 0.27], [0.3, 1.2, 0, 0.325, 0.285], [0, 1.165, 0, 0.33, 0.3], [-0.3, 1.18, 0, 0.35, 0.28], [-0.54, 1.22, 0, 0.36, 0.25], [-0.75, 1.21, 0, 0.29, 0.19], [-0.88, 1.2, 0, 0.13, 0.1]], W, 1, 16);
  k.egg(0.56, 1.22, 0.13, 0.3, 0.3, 0.16, W, 1).egg(0.56, 1.22, -0.13, 0.3, 0.3, 0.16, W, 1).egg(-0.62, 1.16, 0.13, 0.17, 0.29, 0.13, W, 1).egg(-0.62, 1.16, -0.13, 0.17, 0.29, 0.13, W, 1);
  k.rig(RIG.neck, -0.55, 1.32).loft([[-0.44, 1.26, 0, 0.32, 0.17], [-0.7, 1.5, 0, 0.245, 0.13], [-0.9, 1.75, 0, 0.185, 0.098], [-1.05, 1.96, 0, 0.145, 0.082], [-1.12, 2.06, 0, 0.1, 0.07]], W, 1, 14);
  k.loft([[-1.02, 2.12, 0, 0.07, 0.06], [-1.12, 2.06, 0, 0.13, 0.095], [-1.26, 1.93, 0, 0.13, 0.095], [-1.39, 1.78, 0, 0.093, 0.068], [-1.49, 1.66, 0, 0.078, 0.06], [-1.56, 1.575, 0, 0.066, 0.058], [-1.59, 1.535, 0, 0.025, 0.03]], W, 1, 14);
  for (const s of [-1, 1]) {
    k.egg(-1.15, 1.95, s * 0.055, 0.115, 0.125, 0.055, W, 1).egg(-1.225, 2.01, s * 0.088, 0.03, 0.026, 0.016, "dark", 0, 8).egg(-1.235, 2.018, s * 0.101, 0.008, 0.008, 0.005, "white", 0, 5).egg(-1.555, 1.6, s * 0.05, 0.02, 0.014, 0.012, "dark", 0, 6);
    k.add(new THREE.ConeGeometry(0.036, 0.16, 7).scale(1, 1, 0.55).rotateZ(-0.12).rotateX(s * 0.16).translate(-1.055, 2.24, s * 0.058), W, 1).add(new THREE.ConeGeometry(0.022, 0.11, 6).scale(1, 1, 0.4).rotateZ(-0.12).rotateX(s * 0.16).translate(-1.075, 2.225, s * 0.058), shade(0.55), 1);
  }
  // The mane, lock by lock down the crest, and a forelock between the ears
  k.rig(RIG.mane, -0.55, 1.32);
  for (let i = 0; i < 52; i++) {
    const u = i / 51, s = i % 2 ? -1 : 1, x = -1.05 + 0.56 * u, y = 2.185 - 0.6 * u ** 1.12 + 0.02 * Math.sin(u * Math.PI), l = 0.25 + 0.09 * Math.sin(u * 3.1) + 0.05 * (((i * 7) % 5) / 5), dx = 0.045;
    k.lock([[x, y, s * 0.012], [x + dx * 0.4, y + 0.012, s * 0.075], [x + dx, y - l * 0.38, s * (0.115 + 0.03 * u)], [x + dx * 1.5, y - l * 0.75, s * (0.125 + 0.05 * u)], [x + dx * 2.2, y - l, s * (0.12 + 0.055 * u)]], [0.68, -0.73, 0], 0.037, [-0.2, 0.55, s], shade(0.88 + ((i * 3) % 4) * 0.07), 2);
  }
  for (const s of [-1, 0, 1]) k.lock([[-1.06, 2.19, s * 0.02], [-1.15, 2.17, s * 0.035], [-1.22, 2.08, s * 0.045], [-1.265, 1.99, s * 0.04]], [0, 0, 1], 0.026, [-1, 0.6, 0], W, 2);
  // The tail
  k.rig(RIG.tail, 0.88, 1.42);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.35 + 0.65 * (((i * 5) % 9) / 9), z = Math.sin(a) * r, o = Math.cos(a) * r, l = 0.86 + 0.16 * (((i * 3) % 7) / 7); k.lock([[0.87, 1.43, z * 0.03], [0.985 + o * 0.03, 1.38, z * 0.05], [1.05 + o * 0.05, 1.18, z * 0.085], [1.06 + o * 0.06, 1.43 - l * 0.55, z * 0.1], [1.045 + o * 0.055, 1.43 - l * 0.8, z * 0.085], [1.02 + o * 0.03, 1.43 - l, z * 0.05]], i % 2 ? [0, 0, 1] : [0.8, 0, 0.6], 0.036, [Math.max(0.2, o + 0.4), 0.25, z], shade(0.84 + ((i * 5) % 4) * 0.08), 2); }
  // Legs, each above and below the knee
  for (const [id, s] of [[0, 1], [1, -1]] as const) {
    const z = s * 0.165;
    k.rig(RIG.fore, -0.58, 1.14, id).loft([[-0.55, 1.24, z * 0.9, 0.17, 0.09], [-0.565, 1.02, z, 0.125, 0.088], [-0.58, 0.8, z, 0.085, 0.064], [-0.58, 0.62, z, 0.064, 0.052], [-0.58, 0.55, z, 0.058, 0.05]], W, 1, 10);
    k.loft([[-0.58, 0.63, z, 0.05, 0.044], [-0.58, 0.55, z, 0.061, 0.051], [-0.572, 0.45, z, 0.044, 0.036], [-0.57, 0.28, z, 0.041, 0.034], [-0.578, 0.19, z, 0.054, 0.044], [-0.605, 0.1, z, 0.049, 0.045]], W, 2, 9).add(new THREE.CylinderGeometry(0.056, 0.078, 0.11, 11).scale(1.1, 1, 0.95).translate(-0.62, 0.055, z), "hoof");
    k.rig(RIG.hind, 0.6, 1.14, id + 2).loft([[0.53, 1.3, z * 0.85, 0.27, 0.11], [0.57, 1.06, z, 0.21, 0.115], [0.65, 0.86, z, 0.12, 0.074], [0.72, 0.68, z, 0.082, 0.056], [0.735, 0.58, z, 0.07, 0.05]], W, 1, 10);
    k.loft([[0.728, 0.66, z, 0.062, 0.046], [0.738, 0.58, z, 0.071, 0.052], [0.705, 0.46, z, 0.05, 0.04], [0.672, 0.29, z, 0.045, 0.036], [0.655, 0.19, z, 0.055, 0.044], [0.625, 0.1, z, 0.049, 0.045]], W, 2, 9).add(new THREE.CylinderGeometry(0.056, 0.078, 0.11, 11).scale(1.1, 1, 0.95).translate(0.61, 0.055, z), "hoof");
  }
  return k.rig(0);
}
/** Bridle leather on the head. */
function bridle(k: Kit, blinders: boolean) {
  k.rig(RIG.neck, -0.55, 1.32);
  for (const s of [-1, 1]) { k.bar([-1.05, 2.13, s * 0.082], [-1.42, 1.72, s * 0.08], 0.01, "leather", 0, 5).egg(-1.44, 1.695, s * 0.075, 0.024, 0.024, 0.01, "brass", 0, 8); if (blinders) k.add(new THREE.BoxGeometry(0.11, 0.1, 0.012).rotateY(s * 0.22).rotateZ(0.7).translate(-1.225, 2.02, s * 0.122), "leather"); }
  return k.add(new THREE.CylinderGeometry(1, 1, 0.02, 14, 1, true).rotateZ(Math.PI / 2).scale(1, 0.093, 0.075).rotateZ(0.86).translate(-1.4, 1.765, 0), "leather").add(new THREE.CylinderGeometry(1, 1, 0.02, 14, 1, true).rotateZ(Math.PI / 2).scale(1, 0.14, 0.102).rotateZ(1.0).translate(-1.12, 2.06, 0), "leather");
}
/** A farm horse in harness, as in the photographs of 1912. */
function team() {
  const k = bridle(horse(), true);
  k.rig(RIG.trunk).add(new THREE.TorusGeometry(1, 0.13, 8, 24).rotateY(Math.PI / 2).scale(0.55, 0.4, 0.235).rotateZ(-0.5).translate(-0.67, 1.36, 0), "leather");
  for (const s of [-1, 1]) k.bar([-0.8, 1.02, s * 0.2], [-0.56, 1.78, s * 0.06], 0.02, "brass", 0, 6).bar([-0.72, 1.2, s * 0.285], [0.98, 0.98, s * 0.27], 0.017, "leather", 0, 5).bar([0.05, 1.5, s * 0.16], [0.86, 1.42, s * 0.1], 0.013, "leather", 0, 5).bar([0.62, 1.52, s * 0.14], [0.8, 1.12, s * 0.23], 0.013, "leather", 0, 5);
  return k.band(-0.12, 1.17, 0.343, 0.312, 0.06, "leather").box(-0.12, 1.5, 0, 0.12, 0.05, 0.2, "leather").band(0.74, 1.27, 0.12, 0.262, 0.05, "leather", 1.45).rig(0);
}
/** A saddle horse; its rider is a shape of its own that goes with it. */
function mount() {
  const k = bridle(horse(), false);
  k.rig(RIG.trunk).add(new THREE.CylinderGeometry(1, 1, 0.62, 18, 1, true, -1.3, 2.6).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, 0.352, 0.325).translate(0, 1.18, 0), "cream").band(-0.12, 1.17, 0.345, 0.314, 0.05, "leather");
  k.loft([[0.27, 1.62, 0, 0.05, 0.13], [0.2, 1.57, 0, 0.055, 0.17], [0, 1.535, 0, 0.05, 0.17], [-0.17, 1.57, 0, 0.055, 0.13], [-0.25, 1.65, 0, 0.03, 0.05]], "leather", 0, 10).bar([-0.24, 1.6, 0], [-0.27, 1.72, 0], 0.022, "leather").ball(-0.275, 1.73, 0, 0.035, "leather", 0, 1);
  return k.rig(0);
}
/** A rider in the dress of early California: a wide hat, a short jacket and a sash. Tint 1 is the jacket, 2 the sash. */
function rider(plain = false) {
  const k = new Kit().rig(RIG.rider), dark: readonly number[] = [0.23, 0.19, 0.19], hat: readonly number[] = plain ? [0.42, 0.35, 0.28] : [0.3, 0.23, 0.19], q = plain ? 0.66 : 1;
  k.loft([[0.06, 1.58, 0, 0.13, 0.17], [0.05, 1.74, 0, 0.115, 0.15], [0.03, 1.92, 0, 0.13, 0.18], [0.02, 2.06, 0, 0.115, 0.185], [0.01, 2.14, 0, 0.06, 0.09]], W, 1, 12);
  k.add(new THREE.CylinderGeometry(1, 1, 0.09, 16, 1, true).scale(0.122, 1, 0.162).translate(0.05, 1.71, 0), plain ? "leather" : W, plain ? 0 : 2).add(new THREE.BoxGeometry(0.02, 0.34, 0.09).translate(-0.095, 1.94, 0), "white");
  if (!plain) k.egg(-0.103, 2.24, 0, 0.022, 0.015, 0.045, dark, 0, 8).lock([[0.1, 1.72, 0.14], [0.13, 1.55, 0.18], [0.16, 1.38, 0.19], [0.18, 1.25, 0.18]], [1, 0, 0], 0.045, [0, 0, 1], W, 2);
  k.drum(0, 2.12, 0, 0.05, 0.06, 0.08, W, 3, 10).egg(-0.01, 2.29, 0, 0.115, 0.135, 0.105, W, 3, 14).egg(-0.125, 2.28, 0, 0.024, 0.026, 0.02, W, 3, 7).egg(0.035, 2.3, 0, 0.1, 0.125, 0.108, dark, 0, 10);
  for (const s of [-1, 1]) k.egg(-0.112, 2.31, s * 0.042, 0.012, 0.016, 0.012, "dark", 0, 6);
  k.add(new THREE.CylinderGeometry(0.33 * q, 0.29 * q, 0.03, 24).translate(0.01, 2.385, 0), hat).add(new THREE.TorusGeometry(0.325 * q, plain ? 0.008 : 0.022, 6, 28).rotateX(Math.PI / 2).translate(0.01, plain ? 2.4 : 2.41, 0), hat).add(new THREE.CylinderGeometry(plain ? 0.1 : 0.06, 0.125, plain ? 0.13 : 0.2, 16).translate(0.01, plain ? 2.455 : 2.49, 0), hat).add(new THREE.CylinderGeometry(0.127, 0.128, 0.035, 16).translate(0.01, 2.41, 0), plain ? "dark" : "red");
  for (const s of [-1, 1]) {
    k.loft([[0.03, 1.62, s * 0.1, 0.11, 0.09], [-0.12, 1.5, s * 0.27, 0.1, 0.075], [-0.27, 1.3, s * 0.36, 0.075, 0.062], [-0.2, 1.1, s * 0.375, 0.07, 0.06], [-0.12, 0.86, s * 0.37, 0.075, 0.066]], dark, 0, 9).loft([[-0.16, 1.02, s * 0.372, 0.066, 0.056], [-0.12, 0.84, s * 0.37, 0.055, 0.05], [-0.15, 0.78, s * 0.37, 0.05, 0.05], [-0.29, 0.76, s * 0.375, 0.035, 0.045]], "leather", 0, 9);
    k.bar([0.0, 1.5, s * 0.3], [-0.19, 0.8, s * 0.42], 0.012, "leather", 0, 5).add(new THREE.TorusGeometry(0.075, 0.014, 5, 12).rotateY(Math.PI / 2).translate(-0.19, 0.78, s * 0.375), "wood");
    k.loft([[0.01, 2.06, s * 0.17, 0.07, 0.062], [0.03, 1.93, s * 0.25, 0.058, 0.054], [0.01, 1.8, s * 0.27, 0.05, 0.048], [-0.14, 1.75, s * 0.19, 0.045, 0.042], [-0.29, 1.77, s * 0.09, 0.036, 0.034]], W, 1, 9).egg(-0.325, 1.78, s * 0.075, 0.042, 0.034, 0.032, W, 3, 8).bar([-0.34, 1.78, s * 0.06], [-1.4, 1.72, s * 0.085], 0.008, "leather", 0, 4);
  }
  return k.rig(0);
}
/** An ox under a yoke. Two walk side by side, and their half beams meet. */
function ox() {
  const k = new Kit().rig(RIG.trunk), horn: readonly number[] = [0.88, 0.82, 0.7];
  k.loft([[0.95, 1.2, 0, 0.06, 0.06], [0.86, 1.12, 0, 0.26, 0.2], [0.62, 1.08, 0, 0.36, 0.3], [0.28, 1.02, 0, 0.38, 0.345], [-0.08, 1.0, 0, 0.4, 0.36], [-0.42, 1.06, 0, 0.43, 0.32], [-0.68, 1.1, 0, 0.37, 0.25], [-0.88, 1.08, 0, 0.25, 0.16]], W, 1, 16);
  k.rig(RIG.neck, -0.62, 1.2).loft([[-0.55, 1.14, 0, 0.36, 0.2], [-0.82, 1.22, 0, 0.27, 0.16], [-1.05, 1.3, 0, 0.19, 0.13], [-1.14, 1.33, 0, 0.14, 0.12]], W, 1, 14);
  k.loft([[-1.08, 1.45, 0, 0.09, 0.11], [-1.18, 1.38, 0, 0.14, 0.13], [-1.31, 1.25, 0, 0.125, 0.115], [-1.43, 1.11, 0, 0.095, 0.09], [-1.52, 1.01, 0, 0.09, 0.1], [-1.56, 0.97, 0, 0.04, 0.06]], W, 1, 14).egg(-1.545, 0.985, 0, 0.035, 0.055, 0.075, "dark", 0, 9);
  for (const s of [-1, 1]) {
    k.egg(-1.26, 1.34, s * 0.118, 0.028, 0.026, 0.016, "dark", 0, 8).add(new THREE.SphereGeometry(1, 9, 7).scale(0.05, 0.035, 0.13).rotateX(s * 0.35).translate(-1.13, 1.38, s * 0.23), W, 1);
    k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.12, 1.47, 0.08], [-1.12, 1.52, 0.24], [-1.17, 1.62, 0.36], [-1.2, 1.78, 0.38]].map(([x, y, z]) => new THREE.Vector3(x, y, z * s))), 9, 0.032, 7), horn).add(new THREE.ConeGeometry(0.032, 0.14, 7).rotateX(s * 0.05).translate(-1.205, 1.84, s * 0.38), "iron");
  }
  k.rig(RIG.trunk).bar([-0.84, 1.55, -0.62], [-0.84, 1.55, 0.62], 0.062, "wood", 0, 8).add(new THREE.TorusGeometry(0.21, 0.022, 6, 16, Math.PI).rotateZ(Math.PI).scale(1, 2.1, 1).rotateY(Math.PI / 2).translate(-0.84, 1.52, 0), "plank");
  k.rig(RIG.tail, 0.93, 1.25).add(new THREE.CylinderGeometry(0.018, 0.028, 0.62, 6).translate(0.99, 0.95, 0), W, 1);
  for (let i = 0; i < 8; i++) { const z = Math.sin(i * 2.4) * 0.035, o = Math.cos(i * 2.4) * 0.035; k.lock([[0.99 + o * 0.3, 0.68, z * 0.3], [1.0 + o, 0.58, z], [0.99 + o, 0.48, z], [0.985, 0.4, z * 0.4]], [0, 0, 1], 0.024, [1, 0.2, z], "dark"); }
  for (const [id, s] of [[0, 1], [1, -1]] as const) {
    const z = s * 0.2;
    k.rig(RIG.fore, -0.58, 1.0, id).loft([[-0.55, 1.05, z * 0.9, 0.2, 0.11], [-0.57, 0.82, z, 0.135, 0.1], [-0.58, 0.6, z, 0.088, 0.075], [-0.58, 0.5, z, 0.078, 0.068], [-0.575, 0.32, z, 0.056, 0.052], [-0.58, 0.17, z, 0.066, 0.06], [-0.6, 0.09, z, 0.06, 0.06]], W, 1, 9).drum(-0.61, 0, z, 0.068, 0.088, 0.1, "hoof", 0, 9);
    k.rig(RIG.hind, 0.62, 1.0, id + 2).loft([[0.56, 1.1, z * 0.85, 0.29, 0.13], [0.6, 0.86, z, 0.2, 0.12], [0.69, 0.68, z, 0.115, 0.08], [0.745, 0.54, z, 0.088, 0.066], [0.71, 0.36, z, 0.06, 0.053], [0.68, 0.17, z, 0.066, 0.06], [0.66, 0.09, z, 0.06, 0.06]], W, 1, 9).drum(0.65, 0, z, 0.068, 0.088, 0.1, "hoof", 0, 9);
  }
  return k.rig(0);
}

/** A farm wagon: high rear wheels, plank sides, a tongue and an evener. Tint 1 is the paint on the box. */
function wagon(benches: boolean) {
  const k = new Kit(), side = 0.66;
  for (const [x, r] of [[-1.12, 0.52], [1.12, 0.66]] as const) { k.spoked(x, 0.86, r, 12, "gear", "iron").spoked(x, -0.86, r, 12, "gear", "iron").bar([x, r, -0.84], [x, r, 0.84], 0.05, "gear").box(x, r + 0.04, 0, 0.16, 0.86 - r - 0.02, 1.1, "gear"); }
  k.bar([-1.1, 0.62, 0], [1.1, 0.7, 0], 0.045, "gear").box(0, 0.88, 0, 3.3, 0.07, side * 2, "plank");
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) k.box(0, 0.95 + i * 0.165, s * side, 3.3, 0.155, 0.04, shade(1 - 0.05 * (i % 2)), 1); for (const x of [-1.55, -0.5, 0.5, 1.55]) k.box(x, 0.86, s * (side + 0.035), 0.07, 0.62, 0.035, "gear"); k.box(0, 1.445, s * side, 3.34, 0.035, 0.06, "gear"); }
  for (const x of [-1.63, 1.63]) for (let i = 0; i < 3; i++) k.box(x, 0.95 + i * 0.165, 0, 0.04, 0.155, side * 2, shade(1 - 0.05 * (i % 2)), 1);
  // The driver's seat on its springs, planks for the guests, the brake lever
  k.box(-1.15, 1.66, 0, 0.42, 0.05, 1.24, "plank").box(-0.95, 1.71, 0, 0.04, 0.24, 1.24, "plank");
  for (const s of [-1, 1]) k.add(new THREE.TorusGeometry(0.17, 0.016, 5, 14).scale(1.2, 0.55, 1).translate(-1.15, 1.57, s * 0.55), "iron");
  if (benches) for (const x of [-0.15, 0.85]) k.box(x, 1.44, 0, 0.36, 0.05, 1.42, "plank");
  k.bar([-0.6, 0.75, 0.78], [-0.75, 1.75, 0.8], 0.018, "iron");
  k.bar([-1.3, 0.62, 0], [-4.0, 0.86, 0], 0.045, "gear").bar([-1.98, 0.75, -0.85], [-1.98, 0.75, 0.85], 0.035, "gear");
  for (const s of [-1, 1]) k.bar([-2.1, 0.8, s * 0.2], [-2.1, 0.8, s * 0.78], 0.028, "wood");
  return k;
}
/** The canvas of a prairie schooner on its bows, higher at each end, as photographed in 1912. */
function hood() {
  const k = new Kit(), g = new THREE.CylinderGeometry(1, 1, 1, 26, 24, true, Math.PI / 2, Math.PI).rotateX(Math.PI / 2), p = g.attributes.position;
  g.rotateY(Math.PI / 2);
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, a = Math.atan2(p.getY(i), p.getZ(i)), e = u * u, near = Math.abs(Math.sin((u + 1) * Math.PI * 2)), r = 0.79 * (1 - 0.022 * near) + 0.03 * e;
    p.setXYZ(i, 0.48 + u * (1.24 + 0.2 * Math.max(0, Math.sin(a))), 1.36 + Math.max(0, Math.sin(a)) * (0.98 + 0.2 * e - 0.03 * near) + 0.02, Math.cos(a) * r);
  }
  g.computeVertexNormals();
  k.add(g, "canvas");
  for (let i = 0; i < 5; i++) { const u = i / 2 - 1; k.add(new THREE.TorusGeometry(0.775, 0.018, 5, 22, Math.PI).rotateY(Math.PI / 2).scale(1, 1.24 + 0.24 * u * u, 1).translate(0.48 + u * 1.24, 1.36, 0), "wood"); }
  // Puckered canvas and things from home at the back; a water barrel and a bucket on the outside
  k.box(0.95, 0.96, 0, 1.1, 0.5, 1.1, "plank").box(0.7, 1.46, 0.2, 0.6, 0.18, 0.6, "blue").egg(0.2, 1.1, 0.25, 0.3, 0.22, 0.3, "cream").box(0.2, 0.96, -0.3, 0.5, 0.4, 0.5, "leather");
  k.drum(0.2, 0.72, 0.92, 0.19, 0.17, 0.55, "wood", 0, 12); for (const y of [0.8, 1.12]) k.add(new THREE.CylinderGeometry(0.193, 0.193, 0.035, 12, 1, true).translate(0.2, y, 0.92), "iron");
  return k.drum(1.85, 0.42, 0.35, 0.13, 0.1, 0.24, "tyre", 0, 10).bar([1.7, 0.86, 0.35], [1.85, 0.7, 0.35], 0.01, "iron");
}

const CLOTHES: readonly (readonly number[])[] = [[0.22, 0.21, 0.24], [0.88, 0.85, 0.78], [0.3, 0.26, 0.23], [0.55, 0.6, 0.7], [0.72, 0.5, 0.5], [0.2, 0.25, 0.33]];
/** An electric car, after the one photograph we have: a long car with a raised roof, open ends and two trucks. Its color is a guess. */
function trolley() {
  const k = new Kit(), red: readonly number[] = [0.52, 0.16, 0.15], deep: readonly number[] = [0.4, 0.12, 0.12], L = 5.35, Z = 1.2;
  // Two trucks of four wheels
  for (const c of [-4, 4]) {
    for (const x of [c - 0.92, c + 0.92]) for (const s of [-1, 1]) {
      k.rig(RIG.wheel, x, 0.42, 0.42).add(new THREE.CylinderGeometry(0.42, 0.42, 0.11, 22).rotateX(Math.PI / 2).translate(x, 0.42, s * 0.72), "iron").add(new THREE.CylinderGeometry(0.33, 0.33, 0.125, 18).rotateX(Math.PI / 2).translate(x, 0.42, s * 0.72), [0.4, 0.37, 0.36]);
      for (let i = 0; i < 6; i++) k.add(new THREE.BoxGeometry(0.07, 0.3, 0.14).translate(0, 0.17, 0).rotateZ((i / 6) * 6.283).translate(x, 0.42, s * 0.72), "iron");
      k.rig(0).box(x, 0.3, s * 0.86, 0.24, 0.26, 0.1, "iron");
    }
    for (const s of [-1, 1]) { k.box(c, 0.5, s * 0.88, 2.5, 0.1, 0.09, "dark").add(new THREE.TorusGeometry(0.24, 0.035, 5, 16).scale(1.5, 0.55, 1).translate(c, 0.38, s * 0.88), "iron"); }
    k.box(c, 0.55, 0, 0.4, 0.3, 1.7, "dark");
  }
  k.box(0, 0.42, 0, 2.6, 0.42, 1.5, "dark").box(0, 0.86, 0, 13.2, 0.16, 2.36, "dark");
  // Sides: boards below, posts and windows above
  for (const s of [-1, 1]) {
    k.box(0, 1.0, s * Z, L * 2, 0.86, 0.07, red); for (let i = 0; i <= 42; i++) k.box(-L + (i / 42) * L * 2, 1.06, s * (Z + 0.037), 0.02, 0.74, 0.02, deep);
    k.box(0, 1.84, s * (Z + 0.02), L * 2 + 0.04, 0.09, 0.12, "cream").box(0, 1.0, s * (Z + 0.02), L * 2 + 0.04, 0.07, 0.1, "cream").box(0, 2.78, s * Z, L * 2, 0.24, 0.08, red).box(0, 2.74, s * (Z + 0.02), L * 2, 0.035, 0.1, "gold").box(0, 2.98, s * (Z + 0.02), L * 2, 0.035, 0.1, "gold");
    for (let i = 0; i <= 12; i++) { const x = -L + (i / 12) * L * 2; k.box(x, 1.9, s * Z, i % 2 ? 0.07 : 0.15, 0.9, 0.09, i % 2 ? "wood" : red); if (i < 12) k.box(x + L / 12, 2.5, s * (Z - 0.01), L / 6 - 0.08, 0.24, 0.02, [0.62, 0.72, 0.7]).box(x + L / 12, 2.47, s * Z, L / 6, 0.04, 0.05, "wood"); }
  }
  // Bulkheads, then the open ends: a dash, posts, steps and grab rails
  for (const e of [-1, 1]) {
    k.box(e * L, 1.0, 0.82, 0.07, 1.98, 0.76, red).box(e * L, 1.0, -0.82, 0.07, 1.98, 0.76, red).box(e * L, 2.72, 0, 0.07, 0.3, 2.3, red).box(e * (L + 0.04), 1.95, 0.8, 0.03, 0.7, 0.42, "pane").box(e * (L + 0.04), 1.95, -0.8, 0.03, 0.7, 0.42, "pane");
    const dash = new THREE.CylinderGeometry(1.19, 1.19, 1.0, 18, 1, true, Math.PI * 0.12, Math.PI * 0.76).scale(0.62, 1, 1); if (e < 0) dash.rotateY(Math.PI); k.add(dash.translate(e * 6.0, 1.42, 0), red);
    for (const z of [-0.72, 0, 0.72]) k.bar([e * (6.02 + 0.6 * Math.sqrt(1 - (z / 1.19) ** 2)), 1.9, z], [e * (6.0 + 0.58 * Math.sqrt(1 - (z / 1.19) ** 2)), 3.0, z], 0.035, "wood");
    for (const s of [-1, 1]) k.bar([e * 6.1, 0.95, s * 1.14], [e * 6.1, 3.0, s * 1.14], 0.03, "brass").bar([e * 5.5, 1.2, s * 1.2], [e * 5.5, 2.4, s * 1.2], 0.02, "brass").box(e * 5.78, 0.42, s * 1.18, 0.6, 0.05, 0.34, "wood").box(e * 5.78, 0.68, s * 1.06, 0.6, 0.04, 0.3, "wood").box(e * 5.47, 0.4, s * 1.12, 0.04, 0.5, 0.42, "iron").box(e * 6.09, 0.4, s * 1.12, 0.04, 0.5, 0.42, "iron");
    k.box(e * 6.75, 0.72, 0, 0.12, 0.14, 1.5, "dark");
  }
  // The roof: a rounded deck, a raised middle with small windows, and a cap
  k.loft([[-6.72, 3.0, 0, 0.02, 0.7], [-6.5, 3.02, 0, 0.17, 1.12], [-5.9, 3.03, 0, 0.23, 1.3], [0, 3.03, 0, 0.24, 1.32], [5.9, 3.03, 0, 0.23, 1.3], [6.5, 3.02, 0, 0.17, 1.12], [6.72, 3.0, 0, 0.02, 0.7]], "tyre", 0, 18, 2);
  k.loft([[-5.7, 3.36, 0, 0.03, 0.4], [-5.45, 3.38, 0, 0.1, 0.62], [-5, 3.38, 0, 0.12, 0.7], [5, 3.38, 0, 0.12, 0.7], [5.45, 3.38, 0, 0.1, 0.62], [5.7, 3.36, 0, 0.03, 0.4]], "tyre", 0, 14, 2).box(0, 3.17, 0, 10.6, 0.22, 1.16, red);
  for (const s of [-1, 1]) for (let i = 0; i < 12; i++) k.box(-4.85 + i * 0.88, 3.24, s * 0.585, 0.66, 0.12, 0.02, "pane");
  // The headlight, the fender, and the pole that reaches back to the wire
  k.add(new THREE.CylinderGeometry(0.17, 0.13, 0.2, 14).rotateZ(Math.PI / 2).translate(-6.75, 2.1, 0), "brass").add(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 14).rotateZ(Math.PI / 2).translate(-6.86, 2.1, 0), [1, 0.97, 0.82]);
  for (let i = -4; i <= 4; i++) k.bar([-6.7, 0.6, i * 0.2], [-7.4, 0.2, i * 0.22], 0.018, "iron", 0, 4); k.bar([-7.4, 0.2, -0.9], [-7.4, 0.2, 0.9], 0.025, "iron");
  k.box(0.4, 3.5, 0, 0.7, 0.1, 0.4, "dark").bar([0.4, 3.6, 0], [5.0, 5.93, 0], 0.032, "iron").add(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12).rotateX(Math.PI / 2).translate(5.02, 5.95, 0), "brass");
  // Passengers on both sides of the aisle, and the motorman
  k.box(0, 1.0, 0, L * 2, 0.03, 2.3, "wood");
  for (let r = 0; r < 12; r++) for (const z of [-0.88, -0.42, 0.42, 0.88]) {
    const x = -4.9 + r * 0.88, i = r * 4 + Math.round(z * 4) + 9, c = CLOTHES[(i * 5) % 6], lady = (i * 7) % 5 < 2; k.box(x + 0.24, 1.4, z, 0.06, 0.55, 0.44, "straw"); if ((i * 11) % 7 === 0) continue;
    k.drum(x, 1.38, z, 0.12, 0.17, 0.52, c, 0, 8).egg(x - 0.01, 2.06, z, 0.1, 0.125, 0.095, [0.88, 0.69, 0.56], 0, 8).add(new THREE.CylinderGeometry(lady ? 0.25 : 0.17, lady ? 0.25 : 0.17, 0.025, 12).translate(x, 2.14, z), lady ? "cream" : i % 3 ? "dark" : "straw").add(new THREE.CylinderGeometry(0.1, 0.11, lady ? 0.08 : 0.12, 10).translate(x, 2.2, z), lady ? CLOTHES[(i * 3) % 6] : i % 3 ? "dark" : "straw");
  }
  k.drum(-5.95, 0.95, 0.3, 0.14, 0.15, 0.85, "blue", 0, 9).drum(-5.95, 1.75, 0.3, 0.12, 0.2, 0.55, "blue", 0, 9).egg(-5.96, 2.45, 0.3, 0.1, 0.125, 0.095, [0.88, 0.69, 0.56], 0, 9).egg(-6.055, 2.47, 0.265, 0.01, 0.014, 0.01, "dark", 0, 6).egg(-6.055, 2.47, 0.335, 0.01, 0.014, 0.01, "dark", 0, 6).drum(-5.96, 2.52, 0.3, 0.12, 0.115, 0.09, "blue", 0, 10).bar([-6.3, 1.0, 0.3], [-6.3, 1.95, 0.3], 0.09, "dark", 0, 8).bar([-6.3, 1.98, 0.3], [-6.18, 2.0, 0.12], 0.015, "brass").bar([-5.98, 2.2, 0.1], [-6.22, 2.0, 0.14], 0.045, "blue");
  return k;
}

/** The fenders, running boards and lamps that every early car had. */
function fender(k: Kit, x: number, r: number, wide: number, z: number, color: Paint, tint: number) { for (const s of [-1, 1]) k.add(new THREE.CylinderGeometry(r, r, wide, 14, 1, true, -Math.PI * 0.02, Math.PI * 0.98).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).scale(1.05, 0.95, 1).translate(x, 0.43, s * z), color, tint); }
/** An open touring car with brass lamps, as in the photographs of 1912. Tint 1 is the paint, 2 the folded top. */
function auto(far = false) {
  const k = new Kit(), seat: readonly number[] = [0.3, 0.17, 0.12];
  for (const x of [-1.3, 1.25]) for (const s of [-1, 1]) if (far) k.wheel(x, s * 0.7, 0.42, 0.11, "tyre"); else k.spoked(x, s * 0.7, 0.42, 12, "straw", "tyre", 0.048);
  if (!far) for (const x of [-1.3, 1.25]) k.bar([x, 0.42, -0.68], [x, 0.42, 0.68], 0.035, "iron");
  k.box(0, 0.5, 0, 3.3, 0.12, 0.8, "dark");
  // Hood and radiator, cowl and the open body
  k.loft([[-1.66, 0.88, 0, 0.27, 0.29], [-1.4, 0.89, 0, 0.29, 0.31], [-0.72, 0.92, 0, 0.32, 0.37], [-0.5, 0.95, 0, 0.36, 0.48]], W, 1, far ? 8 : 12, far ? 1 : 2);
  k.box(-1.68, 0.6, 0, 0.07, 0.6, 0.58, "brass").box(-1.725, 0.66, 0, 0.02, 0.46, 0.46, "dark").drum(-1.68, 1.2, 0, 0.04, 0.04, 0.07, "brass", 0, 8);
  for (const s of [-1, 1]) { k.box(0.5, 0.6, s * 0.62, 2.1, 0.55, 0.06, W, 1).box(0.5, 1.14, s * 0.62, 2.1, 0.04, 0.09, "leather"); if (!far) for (const x of [-0.05, 0.62, 0.72, 1.3]) k.box(x, 0.64, s * 0.655, 0.015, 0.48, 0.01, shade(0.55), 1); }
  k.box(1.55, 0.6, 0, 0.08, 0.68, 1.26, W, 1).box(0.5, 0.58, 0, 2.1, 0.05, 1.2, "dark");
  for (const x of [0.12, 1.16]) k.box(x, 0.66, 0, 0.52, 0.24, 1.14, seat).box(x + 0.27, 0.8, 0, 0.13, 0.56, 1.16, seat);
  fender(k, -1.3, 0.53, 0.26, 0.72, W, 1); fender(k, 1.25, 0.53, 0.26, 0.72, W, 1);
  for (const s of [-1, 1]) {
    k.box(0, 0.43, s * 0.75, 1.55, 0.04, 0.26, "dark");
    k.add(new THREE.CylinderGeometry(0.13, 0.09, 0.15, far ? 8 : 14).rotateZ(Math.PI / 2).translate(-1.82, 0.9, s * 0.36), "brass").add(new THREE.CylinderGeometry(0.11, 0.11, 0.02, far ? 8 : 14).rotateZ(Math.PI / 2).translate(-1.9, 0.9, s * 0.36), [0.97, 0.95, 0.85]);
    k.bar([-0.52, 1.25, s * 0.56], [-0.42, 1.78, s * 0.56], 0.018, "brass", 0, 5);
  }
  k.bar([-0.42, 1.78, -0.56], [-0.42, 1.78, 0.56], 0.018, "brass", 0, 5).bar([-0.47, 1.52, -0.56], [-0.47, 1.52, 0.56], 0.012, "brass", 0, 5);
  if (far) return k.box(0.75, 1.92, 0, 2.1, 0.07, 1.36, W, 2).box(1.76, 1.3, 0, 0.05, 0.62, 1.3, W, 2).bar([-0.25, 1.9, 0.6], [0.4, 1.15, 0.62], 0.02, "wood", 0, 4).bar([-0.25, 1.9, -0.6], [0.4, 1.15, -0.62], 0.02, "wood", 0, 4);
  k.loft([[1.5, 1.3, 0, 0.08, 0.66], [1.66, 1.36, 0, 0.13, 0.69], [1.9, 1.34, 0, 0.11, 0.69], [2.02, 1.3, 0, 0.04, 0.64]], W, 2, 12, 2);
  return k.add(new THREE.TorusGeometry(0.19, 0.016, 6, 20).rotateY(Math.PI / 2).rotateZ(-0.7).translate(-0.26, 1.24, 0.3), "wood").bar([-0.55, 0.95, 0.3], [-0.26, 1.24, 0.3], 0.016, "brass").add(new THREE.TorusGeometry(0.33, 0.055, 7, 20).translate(-0.35, 0.9, -0.84), "tyre").bar([0.62, 0.85, 0.72], [0.5, 1.2, 0.74], 0.02, "brass").rig(0);
}
/** A closed car of the late 1920s and 1930s. */
function sedan(far = false) {
  const k = new Kit();
  for (const x of [-1.4, 1.35]) for (const s of [-1, 1]) if (far) k.wheel(x, s * 0.72, 0.38, 0.15, "dark"); else k.spoked(x, s * 0.72, 0.38, 10, "cream", "dark", 0.062);
  k.box(0, 0.42, 0, 3.7, 0.16, 1.1, "dark").loft([[-1.85, 0.86, 0, 0.27, 0.27], [-1.5, 0.89, 0, 0.3, 0.34], [-0.75, 0.93, 0, 0.33, 0.48], [-0.55, 0.95, 0, 0.35, 0.6]], W, 1, far ? 8 : 12, far ? 1 : 2);
  k.box(-1.88, 0.58, 0, 0.06, 0.58, 0.52, "tyre").box(-1.915, 0.63, 0, 0.02, 0.46, 0.42, "dark");
  k.box(0.6, 0.55, 0, 2.35, 0.68, 1.42, W, 1).box(0.6, 1.23, 0, 2.2, 0.46, 1.34, "pane").box(0.6, 1.2, 0, 2.37, 0.05, 1.46, shade(0.75), 1);
  for (const x of [-0.52, 0.2, 0.98, 1.7]) k.box(x, 1.2, 0, 0.09, 0.5, 1.4, W, 1);
  k.loft([[-0.62, 1.7, 0, 0.03, 0.6], [-0.4, 1.73, 0, 0.09, 0.71], [0.6, 1.75, 0, 0.11, 0.73], [1.6, 1.73, 0, 0.09, 0.71], [1.82, 1.7, 0, 0.03, 0.6]], W, 2, 12, 2);
  fender(k, -1.4, 0.5, 0.28, 0.76, shade(0.7), 1); fender(k, 1.35, 0.5, 0.28, 0.76, shade(0.7), 1);
  for (const s of [-1, 1]) k.box(0, 0.38, s * 0.8, 1.8, 0.04, 0.26, "dark").egg(-1.8, 0.95, s * 0.5, 0.11, 0.12, 0.12, "tyre", 0, 8).add(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 10).rotateZ(Math.PI / 2).translate(-1.905, 0.95, s * 0.5), [0.98, 0.96, 0.86]).box(0.62, 0.95, s * 0.72, 0.12, 0.03, 0.02, "tyre");
  return k.add(new THREE.TorusGeometry(0.3, 0.08, 7, 16).rotateY(Math.PI / 2).translate(1.9, 0.85, 0), "dark").box(-2.0, 0.42, 0, 0.05, 0.08, 1.5, "tyre").box(2.02, 0.42, 0, 0.05, 0.08, 1.5, "tyre");
}

/** The school house: white boards, tall sashes, a shingled roof and a bell. Its look is a guess from others of its day. */
function school() {
  const k = new Kit(), wall = COL.white, line: readonly number[] = [0.84, 0.82, 0.77], sash = (x: number, y: number, z: number, h: number, turn: number) => {
    const c = Math.cos(turn), s = Math.sin(turn), b = (u: number, v: number, o: number, w: number, t: number, d: number, col: Paint) => k.box(x + u * c + o * s, y + v, z - u * s + o * c, w, t, d, col, 0, turn);
    b(0, -0.12, 0.05, 1.62, h + 0.28, 0.1, "trim"); b(0, 0, 0.09, 1.24, h, 0.08, "pane"); b(0, 0, 0.12, 0.05, h, 0.08, wall); for (const v of [0.25, 0.5, 0.75]) b(0, h * v - 0.025, 0.12, 1.24, v === 0.5 ? 0.08 : 0.045, 0.08, wall); b(0, -0.2, 0.1, 1.8, 0.1, 0.24, wall); b(0, h + 0.14, 0.08, 1.84, 0.12, 0.2, wall);
  };
  k.box(0, 0, 0, 22.3, 0.7, 13.3, "brick").box(0, 0.6, 0, 22, 6.6, 13, wall);
  for (let y = 0.8; y < 7; y += 0.27) { k.box(0, y, 0, 22.07, 0.035, 13.07, line); if (y > 0.7) k.box(0, y, 7.6, 5.07, 0.035, 2.67, line); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(a * 11, 0.6, b * 6.5, 0.32, 6.6, 0.32, wall);
  k.box(0, 6.95, 0, 23.1, 0.3, 14.1, wall); for (let i = 0; i < 28; i++) for (const s of [-1, 1]) k.box(-11 + i * 0.815, 6.65, s * 6.75, 0.12, 0.3, 0.4, wall);
  k.gable(0, 7.25, 0, 23, 4, 14.1, "roof"); const tilt = Math.atan2(4, 7.05), slope = Math.hypot(4, 7.05);
  for (const s of [-1, 1]) for (let i = 0; i < 15; i++) { const u = (i + 0.5) / 15; k.add(new THREE.BoxGeometry(23.3, 0.05, slope / 15 + 0.05).rotateX(s * tilt).translate(0, 7.31 + 4 * (1 - u), s * 7.05 * u), i % 2 ? [0.45, 0.36, 0.3] : [0.39, 0.31, 0.27]); }
  k.box(6.5, 9.2, -2.5, 0.9, 3.4, 0.9, "brick").box(6.5, 12.5, -2.5, 1.1, 0.2, 1.1, "brick");
  for (const x of [-9.3, -6.9, -4.5, 4.5, 6.9, 9.3]) { sash(x, 1.5, 6.52, 2.3, 0); sash(x, 1.5, -6.52, 2.3, Math.PI); sash(x, 4.6, 6.52, 1.7, 0); sash(x, 4.6, -6.52, 1.7, Math.PI); }
  for (const z of [-4, -1.4, 1.4, 4]) for (const s of [-1, 1]) { sash(s * 11.02, 1.5, z, 2.3, (s * Math.PI) / 2); sash(s * 11.02, 4.6, z, 1.7, (s * Math.PI) / 2); }
  // The bell tower over the door
  k.box(0, 0.6, 7.6, 5, 7.6, 2.6, wall).box(0, 8.2, 7.6, 5.5, 0.25, 3.1, wall).box(0, 8.4, 7.6, 3.4, 1.2, 2.9, wall).box(0, 9.55, 7.6, 3.7, 0.16, 3.2, wall); sash(0, 4.7, 8.92, 1.9, 0);
  for (const x of [-1.5, 1.5]) for (const z of [-1.2, 1.2]) k.box(x, 9.6, 7.6 + z, 0.34, 2.3, 0.34, wall);
  k.box(0, 9.65, 7.6 - 1.24, 3, 0.45, 0.06, line).box(0, 9.65, 7.6 + 1.24, 3, 0.45, 0.06, line).box(0, 11.85, 7.6, 3.8, 0.28, 3.3, wall).add(new THREE.CylinderGeometry(0.16, 0.46, 0.62, 14).translate(0, 10.75, 7.6), "brass").bar([-1.4, 11.2, 7.6], [1.4, 11.2, 7.6], 0.05, "iron").add(new THREE.ConeGeometry(2.75, 3, 4).rotateY(Math.PI / 4).scale(1, 1, 0.88).translate(0, 13.6, 7.6), "roof").bar([0, 15, 7.6], [0, 16.6, 7.6], 0.04, "iron");
  // Double doors, a small porch on turned posts, and steps
  k.box(0, 0.7, 8.93, 2.3, 3.3, 0.12, "trim").box(-0.48, 0.75, 8.99, 0.9, 2.4, 0.1, [0.32, 0.36, 0.3]).box(0.48, 0.75, 8.99, 0.9, 2.4, 0.1, [0.32, 0.36, 0.3]).box(0, 3.2, 8.99, 1.9, 0.6, 0.1, "pane").ball(0.12, 1.85, 9.07, 0.05, "brass").box(0, 0, 9.8, 3.6, 0.7, 1.9, "plank");
  for (let i = 0; i < 4; i++) k.box(0, 0, 10.85 + i * 0.32, 3.2, 0.7 - (i + 1) * 0.15, 0.34, "plank");
  for (const x of [-1.6, 1.6]) { k.drum(x, 0.7, 10.5, 0.07, 0.09, 2.8, wall, 0, 8).ball(x, 2.3, 10.5, 0.13, wall, 0, 1).box(x, 1.55, 10.0, 0.06, 0.06, 1.1, wall); for (let i = 0; i < 5; i++) k.box(x, 0.7, 9.4 + i * 0.24, 0.045, 0.9, 0.045, wall); }
  return k.box(0, 3.5, 9.85, 3.9, 0.2, 2.1, wall).gable(0, 3.7, 9.85, 4.1, 0.9, 2.3, "roof");
}

/** People far off. Tint 1 is the clothes, 2 the hat. */
const farMan = (sit = false) => {
  const k = new Kit(), y = sit ? -0.42 : 0;
  if (sit) k.box(0.2, 0.3, 0, 0.5, 0.16, 0.34, [0.27, 0.25, 0.27]).box(0.42, 0, 0, 0.14, 0.4, 0.32, [0.27, 0.25, 0.27]);
  else for (const s of [-1, 1]) k.rig(RIG.leg, 0, 0.88, s > 0 ? 0 : 0.5).drum(0, 0.06, s * 0.095, 0.1, 0.075, 0.82, [0.27, 0.25, 0.27], 0, 6).box(0.05, 0, s * 0.1, 0.26, 0.08, 0.1, "dark").rig(0);
  k.drum(0, 0.74 + y, 0, 0.16, 0.23, 0.68, W, 1, 8).box(0.155, 1.12 + y, 0, 0.05, 0.3, 0.1, "white");
  for (const s of [-1, 1]) k.rig(RIG.arm, 0, 1.36 + y, s > 0 ? 0.5 : 0).bar([0, 1.36 + y, s * 0.18], [0.03, 1.06 + y, s * 0.255], 0.056, W, 1, 6).bar([0.03, 1.06 + y, s * 0.255], sit ? [0.24, 0.94 + y, s * 0.12] : [0.07, 0.8 + y, s * 0.24], 0.047, W, 1, 6).ball(sit ? 0.27 : 0.075, sit ? 0.93 + y : 0.75 + y, s * (sit ? 0.11 : 0.24), 0.05, W, 3);
  return k.rig(RIG.head).ball(0, 1.62 + y, 0, 0.145, W, 3, 1, 1.12).ball(-0.035, 1.645 + y, 0, 0.14, [0.3, 0.22, 0.18], 0, 1).drum(0, 1.71 + y, 0, 0.25, 0.25, 0.025, W, 2, 12).drum(0, 1.73 + y, 0, 0.135, 0.15, 0.13, W, 2, 10).drum(0, 1.735 + y, 0, 0.153, 0.155, 0.045, "dark", 0, 10).rig(0);
};
const farWoman = (sit = false) => {
  const k = new Kit(), y = sit ? -0.46 : 0;
  if (sit) k.drum(0.16, 0, 0, 0.24, 0.38, 0.48, W, 1, 9); else k.rig(RIG.hem).drum(0, 0, 0, 0.27, 0.4, 0.42, W, 1, 10).drum(0, 0.42, 0, 0.13, 0.27, 0.54, W, 1, 10).drum(0, 0.03, 0, 0.387, 0.397, 0.05, shade(0.7), 1, 10).rig(0);
  k.drum(0, 0.94 + y, 0, 0.17, 0.125, 0.3, shade(1.05), 1, 9).drum(0, 1.22 + y, 0, 0.09, 0.17, 0.2, shade(1.05), 1, 9).drum(0, 0.93 + y, 0, 0.135, 0.135, 0.05, "leather", 0, 9).drum(0, 1.38 + y, 0, 0.055, 0.065, 0.1, "white", 0, 7);
  for (const s of [-1, 1]) k.rig(RIG.arm, 0, 1.32 + y, s > 0 ? 0.5 : 0).egg(0, 1.27 + y, s * 0.19, 0.085, 0.12, 0.075, shade(1.05), 1, 7).bar([0, 1.24 + y, s * 0.2], [0.05, 1.02 + y, s * 0.225], 0.045, shade(1.05), 1, 6).bar([0.05, 1.02 + y, s * 0.225], sit ? [0.25, 0.92 + y, s * 0.08] : [0.17, 0.86 + y, s * 0.13], 0.036, shade(1.05), 1, 6).ball(sit ? 0.27 : 0.19, sit ? 0.91 + y : 0.84 + y, s * (sit ? 0.07 : 0.11), 0.042, W, 3);
  return k.rig(RIG.head).ball(0, 1.555 + y, 0, 0.135, W, 3, 1, 1.12).ball(-0.04, 1.585 + y, 0, 0.14, [0.36, 0.24, 0.17], 0, 1).ball(-0.13, 1.56 + y, 0, 0.065, [0.36, 0.24, 0.17]).drum(0, 1.64 + y, 0, 0.29, 0.3, 0.028, W, 2, 13).drum(0, 1.66 + y, 0, 0.11, 0.15, 0.1, W, 2, 10).ball(0.1, 1.71 + y, 0.09, 0.05, "pink").ball(0.02, 1.72 + y, 0.13, 0.045, "bloom").ball(0.14, 1.7 + y, 0, 0.045, "bloom").rig(0);
};

export const DRIVEN: Record<string, () => Kit> = {
  team, mount, rider: () => rider(), horseman: () => rider(true), ox, trolley, school, hood,
  wagon: () => wagon(true), schooner: () => wagon(false),
  auto: () => auto(), autoFar: () => auto(true), sedan: () => sedan(), sedanFar: () => sedan(true),
  man: () => farMan(), woman: () => farWoman(), seated: () => farMan(true), seatedW: () => farWoman(true),
  reins: () => { const k = new Kit(); for (const s of [-1, 1]) k.bar([-1.42, 2.02, s * 0.1], [-3.4, 1.62, s * 0.48], 0.009, "leather", 0, 4); return k; },
  // The line itself: ties, rails, wire, and poles with cross-arms and a bracket over the track
  tie: () => new Kit().box(0, -0.02, 0, 0.2, 0.09, 2.3, [0.38, 0.3, 0.24]),
  rail: () => new Kit().box(0, 0.06, 0.7175, 1, 0.11, 0.07, [0.47, 0.42, 0.39]).box(0, 0.06, -0.7175, 1, 0.11, 0.07, [0.47, 0.42, 0.39]),
  wire: () => new Kit().box(0, 0, 0, 1, 0.03, 0.03, "dark"),
  pole: () => { const k = new Kit().drum(0, 0, 0, 0.11, 0.16, 8.6, "bark", 0, 8); for (const y of [7.3, 8.0]) { k.box(0, y, 0, 0.1, 0.12, 2.1, "bark"); for (const z of [-0.95, -0.5, 0.5, 0.95]) k.drum(0, y + 0.12, z, 0.035, 0.05, 0.14, [0.45, 0.6, 0.55], 0, 6); } return k.bar([0, 6.35, 0], [0, 6.35, -3.7], 0.045, "iron").bar([0, 7.1, 0], [0, 6.38, -2.6], 0.015, "iron"); },
};
