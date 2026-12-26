import type { CSSProperties } from "react";

/**
 * A parametric fruit-tree blossom, drawn in SVG.
 *
 * Every petal is authored pointing "up" from the flower's centre (0,0) and
 * rotated into place by its parent <g>, so the opening animation (see
 * `.petal` in globals.css) can scale each one out from the centre.
 *
 * Place it inside an <svg>; an ancestor with data-in="true" makes it bloom.
 */

export type PetalShape = "round" | "notched" | "pointed" | "cupped";

export type BlossomStyle = {
  petals?: number;
  shape: PetalShape;
  /** Petal color at the tip and at the throat. */
  petal: string;
  throat: string;
  /** Faint vein / outline color. */
  vein: string;
  /** Calyx showing between the petals, if the species has a visible one. */
  sepal?: string;
  filament: string;
  anther: string;
  center: string;
  stamens?: number;
  /** Petal width as a fraction of its length. */
  width?: number;
};

function petalPath(shape: PetalShape, L: number, w: number) {
  const f = (n: number) => n.toFixed(2);
  switch (shape) {
    case "notched":
      return `M0,0 C${f(-w * 0.9)},${f(-L * 0.25)} ${f(-w * 1.15)},${f(-L * 0.9)} ${f(-w * 0.2)},${f(-L)} Q0,${f(-L * 0.88)} ${f(w * 0.2)},${f(-L)} C${f(w * 1.15)},${f(-L * 0.9)} ${f(w * 0.9)},${f(-L * 0.25)} 0,0Z`;
    case "pointed":
      return `M0,0 C${f(-w * 1.05)},${f(-L * 0.3)} ${f(-w * 0.85)},${f(-L * 0.78)} 0,${f(-L)} C${f(w * 0.85)},${f(-L * 0.78)} ${f(w * 1.05)},${f(-L * 0.3)} 0,0Z`;
    case "cupped":
      return `M0,0 C${f(-w * 1.25)},${f(-L * 0.2)} ${f(-w * 1.2)},${f(-L * 1.02)} 0,${f(-L * 0.96)} C${f(w * 1.2)},${f(-L * 1.02)} ${f(w * 1.25)},${f(-L * 0.2)} 0,0Z`;
    default:
      return `M0,0 C${f(-w)},${f(-L * 0.28)} ${f(-w * 1.1)},${f(-L * 0.98)} 0,${f(-L)} C${f(w * 1.1)},${f(-L * 0.98)} ${f(w)},${f(-L * 0.28)} 0,0Z`;
  }
}

type Props = {
  x?: number;
  y?: number;
  /** Petal length in user units. */
  r: number;
  look: BlossomStyle;
  /** Unique id prefix for this blossom's gradient. */
  id: string;
  /** Seconds before it starts to open. */
  delay?: number;
  /** Rotation of the whole flower, degrees. */
  turn?: number;
  sway?: boolean;
  /** Squash on the y axis to suggest a flower seen at an angle (0–1). */
  tilt?: number;
};

export function Blossom({
  x = 0,
  y = 0,
  r,
  look,
  id,
  delay = 0,
  turn = 0,
  sway = true,
  tilt = 1,
}: Props) {
  const n = look.petals ?? 5;
  const w = r * (look.width ?? 0.46);
  const d = petalPath(look.shape, r, w);
  const stamenCount = look.stamens ?? 14;
  const gid = `${id}-g`;

  // Deterministic "randomness" so server and client render the same flower.
  const seed = Math.round(r * 7 + x * 3 + y * 5);
  const rand = (i: number) => {
    let h = (Math.imul(i + 1, 374761393) + Math.imul(seed, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };

  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(1 ${tilt})`}>
      <g
        className={sway ? "sway" : undefined}
        style={
          {
            "--sway-dur": `${(6 + rand(3) * 4).toFixed(1)}s`,
            "--sway-delay": `${(-rand(5) * 6).toFixed(1)}s`,
          } as CSSProperties
        }
      >
        <defs>
          <radialGradient id={gid} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}>
            <stop offset="0.08" stopColor={look.throat} />
            <stop offset="0.62" stopColor={look.petal} />
            <stop offset="1" stopColor={look.petal} />
          </radialGradient>
        </defs>

        {look.sepal &&
          Array.from({ length: n }, (_, i) => (
            <g key={`s${i}`} transform={`rotate(${(360 / n) * (i + 0.5)})`}>
              <path
                className="sepal"
                style={{ "--d": `${delay}s` } as CSSProperties}
                d={petalPath("pointed", r * 0.5, r * 0.16)}
                fill={look.sepal}
              />
            </g>
          ))}

        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`rotate(${(360 / n) * i})`}>
            <g className="petal" style={{ "--d": `${delay + i * 0.07}s` } as CSSProperties}>
              <path d={d} fill={`url(#${gid})`} stroke={look.vein} strokeWidth={r * 0.018} />
              <path
                d={`M0,${(-r * 0.2).toFixed(2)} L0,${(-r * 0.72).toFixed(2)}`}
                stroke={look.vein}
                strokeWidth={r * 0.016}
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>
          </g>
        ))}

        <g className="stamens" style={{ "--d": `${delay + n * 0.07}s` } as CSSProperties}>
          {Array.from({ length: stamenCount }, (_, i) => {
            const a = (360 / stamenCount) * i + rand(i) * 14;
            const len = r * (0.3 + rand(i + 20) * 0.2);
            return (
              <g key={i} transform={`rotate(${a.toFixed(1)})`}>
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={(-len).toFixed(2)}
                  stroke={look.filament}
                  strokeWidth={r * 0.022}
                  strokeLinecap="round"
                />
                <circle cx="0" cy={(-len).toFixed(2)} r={r * 0.045} fill={look.anther} />
              </g>
            );
          })}
          <circle r={r * 0.1} fill={look.center} />
        </g>
      </g>
    </g>
  );
}

/** A closed bud on a short stalk, pointing up from (x,y) before `turn`. */
export function Bud({
  x,
  y,
  r,
  turn = 0,
  color,
  calyx,
  delay = 0,
}: {
  x: number;
  y: number;
  r: number;
  turn?: number;
  color: string;
  calyx: string;
  delay?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <g className="bud" style={{ "--d": `${delay}s` } as CSSProperties}>
        <ellipse cx="0" cy={-r * 0.9} rx={r * 0.55} ry={r * 0.8} fill={color} />
        <path
          d={`M${-r * 0.5},${-r * 0.55} Q0,${-r * 1.0} ${r * 0.5},${-r * 0.55} Q${r * 0.3},${r * 0.1} 0,${r * 0.15} Q${-r * 0.3},${r * 0.1} ${-r * 0.5},${-r * 0.55}Z`}
          fill={calyx}
        />
      </g>
    </g>
  );
}

/** A young leaf, pointing up from (x,y) before `turn`. */
export function Leaf({
  x,
  y,
  r,
  turn = 0,
  color,
  delay = 0,
}: {
  x: number;
  y: number;
  r: number;
  turn?: number;
  color: string;
  delay?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <g className="leaf" style={{ "--d": `${delay}s` } as CSSProperties}>
        <path
          d={`M0,0 C${-r * 0.42},${-r * 0.3} ${-r * 0.36},${-r * 0.8} 0,${-r} C${r * 0.36},${-r * 0.8} ${r * 0.42},${-r * 0.3} 0,0Z`}
          fill={color}
        />
        <path d={`M0,0 L0,${-r * 0.85}`} stroke="rgba(255,255,255,0.35)" strokeWidth={r * 0.03} />
      </g>
    </g>
  );
}

/* ---------- Species looks ---------- */

export const LOOKS = {
  prune: {
    shape: "round",
    petal: "#ffffff",
    throat: "#eef3dc",
    vein: "#d9dccb",
    filament: "#f4f1e2",
    anther: "#e2b54a",
    center: "#b9cf8a",
    stamens: 18,
    width: 0.5,
  },
  apricot: {
    shape: "cupped",
    petal: "#fff6f4",
    throat: "#f7cdd2",
    vein: "#ecc9cc",
    sepal: "#9c3147",
    filament: "#fbeff0",
    anther: "#e7b74f",
    center: "#c7556c",
    stamens: 20,
    width: 0.5,
  },
  cherry: {
    shape: "notched",
    petal: "#ffffff",
    throat: "#f6f4ea",
    vein: "#dedccf",
    filament: "#f1eedd",
    anther: "#d9a93f",
    center: "#a9c47c",
    stamens: 20,
    width: 0.46,
  },
  almond: {
    shape: "notched",
    petal: "#fdeef1",
    throat: "#e77f9d",
    vein: "#f0c3cf",
    filament: "#f6d6de",
    anther: "#e9bd58",
    center: "#c2456b",
    stamens: 18,
    width: 0.48,
  },
  peach: {
    shape: "pointed",
    petal: "#f6a6bb",
    throat: "#d85d85",
    vein: "#e58aa5",
    sepal: "#8f3550",
    filament: "#f9c9d5",
    anther: "#b5475f",
    center: "#b33d63",
    stamens: 16,
    width: 0.46,
  },
  pear: {
    shape: "round",
    petal: "#ffffff",
    throat: "#f2f5e6",
    vein: "#d8dccd",
    filament: "#f3f1e4",
    anther: "#8e2f4b",
    center: "#b6cc86",
    stamens: 18,
    width: 0.54,
  },
} satisfies Record<string, BlossomStyle>;

export type Species = keyof typeof LOOKS;
