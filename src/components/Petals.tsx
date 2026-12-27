import type { CSSProperties } from "react";

/** Loose petals drifting down through a section. Purely decorative. */
export function Petals({
  count = 16,
  seed = 1,
  colors = ["#ffffff", "#fbe6e8", "#f6c3cd", "#f1a9b8"],
  className = "",
}: {
  count?: number;
  seed?: number;
  colors?: string[];
  className?: string;
}) {
  const rand = (i: number) => {
    let h = (Math.imul(i + 1, 374761393) + Math.imul(seed, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };

  return (
    <div
      aria-hidden
      className={`petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {Array.from({ length: count }, (_, i) => {
        const t = 14 + rand(i) * 14;
        const style = {
          "--x": `${(rand(i + 100) * 100).toFixed(1)}%`,
          "--s": `${(13 + rand(i + 200) * 14).toFixed(0)}px`,
          "--t": `${t.toFixed(1)}s`,
          "--dl": `${(-rand(i + 300) * t).toFixed(1)}s`,
          "--dx": `${((rand(i + 400) - 0.5) * 26).toFixed(1)}vw`,
          "--o": (0.55 + rand(i + 500) * 0.4).toFixed(2),
        } as CSSProperties;
        return (
          <span key={i} className="drift" style={style}>
            <svg viewBox="-10 -20 20 22">
              <path
                d="M0,0 C-8,-5 -9,-17 0,-19 C9,-17 8,-5 0,0Z"
                fill={colors[i % colors.length]}
                stroke="#e9b9c3"
                strokeWidth="0.5"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
