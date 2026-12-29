"use client";

import { useState, type CSSProperties } from "react";
import { Blossom, Bud, Leaf, LOOKS, type Species } from "./Blossom";

/**
 * A botanical sprig for one species, drawn in full flower. Select it to
 * watch it open.
 */

type Layout = {
  wood: [d: string, width: number, delay: number][];
  /** Green flower stalks, for species that carry blossoms in clusters. */
  stalks?: [d: string, delay: number][];
  blossoms: [x: number, y: number, r: number, turn: number, tilt?: number][];
  buds: [x: number, y: number, r: number, turn: number][];
  leaves: [x: number, y: number, r: number, turn: number][];
};

const UPRIGHT: Layout = {
  wood: [
    ["M140,345 C150,262 120,202 150,132 C165,96 160,62 175,34", 7, 0],
    ["M134,238 C105,222 90,202 78,178", 3.6, 0.5],
    ["M150,132 C180,122 205,120 228,102", 3.2, 0.7],
  ],
  blossoms: [
    [78, 176, 38, 12],
    [176, 32, 33, -14],
    [228, 100, 31, 30, 0.9],
    [132, 276, 25, 48, 0.86],
    [158, 86, 23, 6],
  ],
  buds: [
    [116, 210, 8, -70],
    [198, 114, 8, 30],
    [144, 180, 7, -100],
    [146, 310, 7, 80],
  ],
  leaves: [
    [108, 224, 30, -110],
    [204, 122, 28, 100],
    [150, 300, 26, 60],
  ],
};

const ARCHING: Layout = {
  wood: [
    ["M36,326 C90,254 110,174 190,124 C230,98 255,74 270,44", 7, 0],
    ["M118,216 C140,228 170,226 196,240", 3.4, 0.5],
    ["M190,124 C180,94 165,74 140,56", 3.2, 0.7],
  ],
  blossoms: [
    [140, 54, 36, -10],
    [198, 242, 35, 20],
    [270, 42, 30, 26, 0.9],
    [80, 268, 25, -30, 0.88],
    [226, 100, 23, 50],
  ],
  buds: [
    [160, 82, 8, -40],
    [158, 232, 8, 150],
    [250, 78, 7, 40],
    [104, 232, 7, -60],
  ],
  leaves: [
    [172, 110, 28, -60],
    [150, 226, 30, 200],
    [62, 292, 26, -80],
  ],
};

const CLUSTER: Layout = {
  wood: [["M148,345 C144,286 160,236 152,170", 7.5, 0]],
  stalks: [
    ["M152,170 Q120,130 84,96", 0.45],
    ["M152,170 Q150,116 152,62", 0.5],
    ["M152,170 Q186,134 222,98", 0.55],
    ["M152,172 Q118,160 96,168", 0.6],
    ["M156,240 Q200,236 238,222", 0.7],
    ["M154,244 Q112,246 72,250", 0.75],
  ],
  blossoms: [
    [152, 60, 34, 0],
    [82, 94, 33, -24],
    [224, 96, 32, 22],
    [94, 168, 24, -60, 0.88],
    [240, 220, 30, 40],
    [70, 250, 28, -40, 0.9],
  ],
  buds: [
    [186, 160, 8, 50],
    [128, 206, 7, -80],
  ],
  leaves: [
    [176, 190, 34, 70],
    [132, 262, 32, -100],
    [168, 290, 28, 110],
  ],
};

const SPRIGS: Record<
  Species,
  { layout: Layout; mirror?: boolean; bark: string; bud: string; calyx: string; leaf: string; leaves: boolean }
> = {
  almond: { layout: ARCHING, bark: "#62493b", bud: "#f3b6c6", calyx: "#a8405f", leaf: "#8fb096", leaves: false },
  apricot: { layout: UPRIGHT, bark: "#7a4035", bud: "#f6c9cf", calyx: "#9c3147", leaf: "#8fb096", leaves: false },
  peach: { layout: ARCHING, mirror: true, bark: "#77493a", bud: "#e77f9f", calyx: "#8f3550", leaf: "#8fb096", leaves: true },
  cherry: { layout: CLUSTER, bark: "#6b5048", bud: "#ffffff", calyx: "#93b071", leaf: "#b08a5f", leaves: true },
  prune: { layout: UPRIGHT, mirror: true, bark: "#54403a", bud: "#ffffff", calyx: "#a9c47c", leaf: "#8cb38f", leaves: true },
  pear: { layout: CLUSTER, mirror: true, bark: "#5b4a3e", bud: "#fbe9ec", calyx: "#a9c47c", leaf: "#84ab86", leaves: true },
};

export function Sprig({ species, name }: { species: Species; name: string }) {
  const [run, setRun] = useState(0);
  const s = SPRIGS[species];
  const L = s.layout;
  const look = LOOKS[species];

  return (
    <button
      type="button"
      onClick={() => setRun((n) => n + 1)}
      aria-label={`Watch the ${name} blossom open`}
      className="block w-full cursor-pointer"
    >
      {/* Drawn finished. It opens only when selected. */}
      <svg
        key={run}
        viewBox="0 0 300 350"
        data-in={run > 0 ? "true" : undefined}
        className={`h-auto w-full ${run === 0 ? "finished" : ""}`}
        style={{ overflow: "visible" }}
      >
        <g transform={s.mirror ? "translate(300 0) scale(-1 1)" : undefined}>
          {s.leaves &&
            L.leaves.map(([x, y, r, turn], i) => (
              <Leaf key={i} x={x} y={y} r={r} turn={turn} color={s.leaf} delay={0.7 + i * 0.12} />
            ))}

          {L.wood.map(([d, w, delay], i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className="draw"
              style={{ "--d": `${delay}s`, "--dur": "1.1s" } as CSSProperties}
              fill="none"
              stroke={s.bark}
              strokeWidth={w}
              strokeLinecap="round"
            />
          ))}

          {L.stalks?.map(([d, delay], i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className="draw"
              style={{ "--d": `${delay}s`, "--dur": "0.8s" } as CSSProperties}
              fill="none"
              stroke="#8fae6f"
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          ))}

          {L.buds.map(([x, y, r, turn], i) => (
            <Bud key={i} x={x} y={y} r={r} turn={turn} color={s.bud} calyx={s.calyx} delay={0.8 + i * 0.1} />
          ))}

          {L.blossoms.map(([x, y, r, turn, tilt], i) => (
            <Blossom
              key={i}
              id={`sp-${species}-${i}`}
              x={x}
              y={y}
              r={r}
              look={look}
              turn={turn}
              tilt={tilt ?? 1}
              delay={0.9 + i * 0.16}
            />
          ))}
        </g>
      </svg>
    </button>
  );
}
