import type { CSSProperties } from "react";
import { Blossom, Bud, Leaf, LOOKS, type Species } from "./Blossom";

/**
 * The bough that grows across the entrance: bark draws in from the right
 * edge, twigs follow, then buds and blossoms open along it.
 */

const BARK = "#5a4336";

// [path, stroke width, delay s, duration s]
const WOOD: [string, number, number, number][] = [
  ["M1440,286 C1290,262 1180,176 1010,172", 15, 0, 1.3],
  ["M1010,172 C880,168 790,118 650,126", 10, 0.9, 1.1],
  ["M650,126 C560,131 490,100 404,74", 6, 1.7, 1.0],
  // twigs
  ["M1196,206 C1168,150 1132,104 1064,58", 4.5, 1.0, 0.9],
  ["M1320,256 C1310,322 1268,366 1206,398", 5, 0.8, 0.9],
  ["M1092,178 C1074,246 1016,290 946,318", 4.5, 1.3, 0.9],
  ["M906,160 C884,104 838,70 806,24", 4, 1.6, 0.8],
  ["M770,132 C742,186 700,218 628,236", 4, 1.9, 0.8],
  ["M612,124 C590,84 560,60 520,40", 3.2, 2.2, 0.7],
  ["M1132,112 C1108,104 1080,112 1048,128", 2.6, 1.8, 0.6],
  ["M1250,352 C1272,380 1276,410 1270,440", 2.6, 1.7, 0.6],
  ["M700,212 C690,238 692,262 706,284", 2.4, 2.5, 0.6],
];

type B = [x: number, y: number, r: number, species: Species, delay: number, turn: number, tilt?: number];

const BLOSSOMS: B[] = [
  [1064, 58, 34, "apricot", 2.0, 10],
  [1126, 108, 26, "prune", 2.2, 40, 0.86],
  [1048, 130, 22, "apricot", 2.5, -20],
  [1168, 152, 24, "prune", 2.35, 70, 0.9],
  [1206, 398, 36, "prune", 1.9, 25],
  [1270, 442, 24, "apricot", 2.4, -15, 0.85],
  [1296, 318, 26, "apricot", 2.1, 50],
  [946, 318, 38, "apricot", 2.4, -8],
  [1030, 272, 26, "prune", 2.6, 30, 0.88],
  [1076, 222, 20, "prune", 2.8, 0],
  [806, 24, 30, "prune", 2.6, 18],
  [862, 92, 25, "apricot", 2.8, -30, 0.9],
  [898, 138, 19, "prune", 3.0, 60],
  [628, 236, 34, "prune", 2.9, 12],
  [706, 286, 22, "apricot", 3.2, -22, 0.86],
  [736, 180, 22, "apricot", 3.1, 44],
  [520, 40, 28, "apricot", 3.1, -10],
  [574, 74, 20, "prune", 3.3, 35, 0.9],
  [404, 74, 30, "prune", 3.3, 20],
  [470, 96, 20, "apricot", 3.5, -40],
  [1010, 172, 22, "apricot", 2.7, 15],
  [650, 126, 20, "prune", 3.2, -12],
  [1380, 262, 26, "prune", 1.7, 0, 0.9],
];

const BUDS: [number, number, number, number, number][] = [
  [1150, 178, 9, -30, 2.0],
  [988, 300, 8, 150, 2.5],
  [832, 62, 8, -50, 2.7],
  [672, 226, 8, 120, 3.0],
  [548, 54, 7, -60, 3.2],
  [432, 60, 7, -20, 3.4],
  [1240, 382, 8, 200, 2.0],
  [786, 112, 7, 10, 2.9],
  [1310, 296, 8, 170, 1.9],
];

const LEAVES: [number, number, number, number, number][] = [
  [1100, 84, 30, 60, 2.3],
  [1232, 366, 32, 250, 2.2],
  [976, 296, 28, 210, 2.7],
  [846, 80, 26, 40, 2.9],
  [660, 222, 28, 240, 3.2],
  [500, 78, 24, 30, 3.5],
  [1344, 272, 30, 200, 1.9],
  [720, 250, 22, 130, 3.3],
];

export function HeroBranch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="330 -30 1110 520"
      className={className}
      aria-hidden
      data-in="true"
      style={{ overflow: "visible" }}
    >
      {LEAVES.map(([x, y, r, turn, delay], i) => (
        <Leaf key={i} x={x} y={y} r={r} turn={turn} delay={delay} color={i % 2 ? "#9dbba3" : "#86a98d"} />
      ))}

      {WOOD.map(([d, w, delay, dur], i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          className="draw"
          style={{ "--d": `${delay}s`, "--dur": `${dur}s` } as CSSProperties}
          fill="none"
          stroke={BARK}
          strokeWidth={w}
          strokeLinecap="round"
        />
      ))}

      {BUDS.map(([x, y, r, turn, delay], i) => (
        <Bud key={i} x={x} y={y} r={r} turn={turn} delay={delay} color="#f1a9b8" calyx="#9c3147" />
      ))}

      {BLOSSOMS.map(([x, y, r, species, delay, turn, tilt], i) => (
        <Blossom
          key={i}
          id={`hb${i}`}
          x={x}
          y={y}
          r={r}
          look={LOOKS[species]}
          delay={delay}
          turn={turn}
          tilt={tilt ?? 1}
        />
      ))}
    </svg>
  );
}
