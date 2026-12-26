import type { CSSProperties } from "react";
import { Blossom, LOOKS, type Species } from "./Blossom";

/** Small animated vignettes laid over a story scene. All decorative. */

const hash = (i: number, seed: number) => {
  let h = (Math.imul(i + 1, 374761393) + Math.imul(seed, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

export function Rain() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 70 }, (_, i) => (
        <span
          key={i}
          className="fx-rain"
          style={
            {
              left: `${(hash(i, 1) * 115 - 5).toFixed(1)}%`,
              height: `${(40 + hash(i, 2) * 70).toFixed(0)}px`,
              opacity: (0.18 + hash(i, 3) * 0.4).toFixed(2),
              "--t": `${(0.7 + hash(i, 4) * 0.7).toFixed(2)}s`,
              "--dl": `${(-hash(i, 5) * 2).toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** An electric interurban car crossing the bottom of the frame. */
export function Tram() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[14%] h-24 overflow-hidden sm:top-[33%]">
      <span className="absolute inset-x-0 top-0 block h-px bg-paper/25" />
      <span className="absolute inset-x-0 bottom-3 block h-px bg-paper/45" />
      <svg viewBox="0 0 220 80" className="fx-tram absolute bottom-3 h-[4.6rem] w-auto text-paper/85">
        <path d="M150 22 118 2" stroke="currentColor" strokeWidth="1.6" fill="none" />
        <circle cx="118" cy="2" r="2.2" fill="currentColor" />
        <path d="M14 26c0-5 4-8 9-8h174c5 0 9 3 9 8v38H14z" fill="currentColor" opacity="0.9" />
        <path d="M8 22h204v4H8z" fill="currentColor" />
        {[24, 50, 76, 102, 128, 154, 180].map((x) => (
          <rect key={x} x={x} y="32" width="18" height="15" rx="2" fill="#1f1916" opacity="0.75" />
        ))}
        <rect x="6" y="62" width="208" height="5" rx="2" fill="currentColor" />
        {[46, 70, 150, 174].map((x) => (
          <circle key={x} cx={x} cy="72" r="7" fill="#1f1916" stroke="currentColor" strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
}

/** Notes rising, for the chorus and the symphony. */
export function Notes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 14 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 28"
          className="fx-note absolute bottom-[38%] text-blossom"
          style={
            {
              left: `${(8 + hash(i, 7) * 84).toFixed(1)}%`,
              width: `${(16 + hash(i, 8) * 16).toFixed(0)}px`,
              "--t": `${(6 + hash(i, 9) * 5).toFixed(1)}s`,
              "--dl": `${(-hash(i, 10) * 9).toFixed(1)}s`,
              "--dx": `${((hash(i, 11) - 0.5) * 80).toFixed(0)}px`,
            } as CSSProperties
          }
        >
          {i % 2 ? (
            <path d="M7 22a4 3 0 1 1-2-2.6V4l12-3v15a4 3 0 1 1-2-2.6V6L7 8z" fill="currentColor" />
          ) : (
            <path d="M9 22a4 3 0 1 1-2-2.6V2h2c0 4 6 5 6 10-1-3-4-4-6-4z" fill="currentColor" />
          )}
        </svg>
      ))}
    </div>
  );
}

/** A sprig that blossoms in the corner as each scene opens. */
export function CornerSprig({ id, species = "apricot" }: { id: string; species?: Species }) {
  const look = LOOKS[species];
  return (
    <svg
      aria-hidden
      data-in="true"
      viewBox="0 0 300 220"
      className="pointer-events-none absolute -right-4 top-14 w-[min(46vw,420px)] opacity-95 sm:right-2"
    >
      <path className="draw" pathLength={1} d="M310 18C250 30 190 52 150 96c-22 24-40 58-58 104" fill="none" stroke="#5a4038" strokeWidth="5" strokeLinecap="round" />
      <path className="draw" pathLength={1} d="M196 58c-10-18-28-30-52-34" fill="none" stroke="#5a4038" strokeWidth="3" strokeLinecap="round" />
      <path className="draw" pathLength={1} d="M126 128c20 2 40 14 52 34" fill="none" stroke="#5a4038" strokeWidth="3" strokeLinecap="round" />
      {[
        [246, 34, 20, 0],
        [142, 24, 23, 1],
        [176, 74, 17, 2],
        [180, 164, 21, 3],
        [118, 138, 16, 4],
        [92, 198, 19, 5],
      ].map(([x, y, r, k]) => (
        <Blossom key={k} id={`${id}-${k}`} x={x} y={y} r={r} look={look} delay={0.5 + k * 0.22} turn={k * 31} />
      ))}
    </svg>
  );
}
