import { useEffect, useState, type CSSProperties } from "react";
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

/* ---------- Beats: small moving pictures that answer the line being spoken ---------- */

/** Where the beats play: a band across the picture, above the words. */
function Stage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={`fx-beat pointer-events-none absolute inset-x-0 top-[12%] h-[29svh] overflow-hidden sm:top-[9%] sm:h-[31svh] ${className}`}>
      {children}
    </div>
  );
}

export function Sun() {
  return (
    <Stage>
      <svg viewBox="0 0 200 200" className="fx-pop absolute left-[8%] top-0 h-[26svh] w-auto">
        <circle cx="100" cy="100" r="78" fill="#ffd27a" opacity="0.18" className="fx-pulse" />
        <g className="fx-spin" style={{ transformOrigin: "100px 100px" }}>
          {Array.from({ length: 12 }, (_, k) => (
            <path key={k} d="M100 14v26" stroke="#ffd27a" strokeWidth="5" strokeLinecap="round" transform={`rotate(${k * 30} 100 100)`} />
          ))}
        </g>
        <circle cx="100" cy="100" r="42" fill="#ffd27a" />
      </svg>
    </Stage>
  );
}

export function Rainbow() {
  const bands = ["#e98aa6", "#f4b77a", "#f3df8e", "#a9d6a3", "#9cc4e4"];
  return (
    <Stage>
      <svg viewBox="0 0 400 200" className="absolute left-1/2 top-0 h-full w-auto -translate-x-1/2" fill="none">
        {bands.map((c, k) => (
          <path key={c} className="fx-arc" pathLength={1} d={`M${30 + k * 13} 200a${170 - k * 13} ${170 - k * 13} 0 0 1 ${340 - k * 26} 0`} stroke={c} strokeWidth="9" opacity="0.6" style={{ animationDelay: `${k * 0.12}s` }} />
        ))}
      </svg>
    </Stage>
  );
}

export function Birds() {
  return (
    <Stage>
      {Array.from({ length: 7 }, (_, k) => (
        <svg
          key={k}
          viewBox="0 0 40 20"
          className="fx-bird absolute text-paper/85"
          style={
            {
              top: `${(8 + hash(k, 21) * 60).toFixed(0)}%`,
              width: `${(22 + hash(k, 22) * 22).toFixed(0)}px`,
              "--t": `${(7 + hash(k, 23) * 4).toFixed(1)}s`,
              "--dl": `${(hash(k, 24) * 2.4).toFixed(2)}s`,
            } as CSSProperties
          }
        >
          <path className="fx-flap" d="M2 12Q11 0 20 11Q29 0 38 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ))}
    </Stage>
  );
}

/** The narrow-gauge train to Los Gatos. */
export function Train() {
  return (
    <Stage>
      <span className="absolute inset-x-0 bottom-3 block h-px bg-paper/45" />
      <div className="fx-cross absolute bottom-3" style={{ "--t": "11s" } as CSSProperties}>
        <svg viewBox="0 0 420 110" className="h-[5.6rem] w-auto text-paper/90 sm:h-[7rem]">
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} className="fx-puff" cx="352" cy="22" r="9" fill="currentColor" style={{ animationDelay: `${k * 0.45}s` }} />
          ))}
          {/* two cars */}
          {[10, 130].map((x) => (
            <g key={x}>
              <rect x={x} y="48" width="108" height="40" rx="4" fill="currentColor" />
              {[x + 12, x + 44, x + 76].map((w) => (
                <rect key={w} x={w} y="56" width="20" height="14" rx="2" fill="#1f1916" opacity="0.75" />
              ))}
              <circle cx={x + 24} cy="94" r="9" fill="#1f1916" stroke="currentColor" strokeWidth="3" />
              <circle cx={x + 84} cy="94" r="9" fill="#1f1916" stroke="currentColor" strokeWidth="3" />
            </g>
          ))}
          {/* the engine */}
          <path d="M252 88V44h46V30h34v14h44c10 0 22 14 22 30v14z" fill="currentColor" />
          <rect x="344" y="30" width="16" height="18" fill="currentColor" />
          <path d="M338 30h28l-4-10h-20z" fill="currentColor" />
          <rect x="262" y="52" width="24" height="16" rx="2" fill="#1f1916" opacity="0.75" />
          <path d="M398 88l18 12h-26z" fill="currentColor" />
          {[274, 312, 350].map((x) => (
            <g key={x} className="fx-wheel" style={{ transformOrigin: `${x}px 92px` }}>
              <circle cx={x} cy="92" r="13" fill="#1f1916" stroke="currentColor" strokeWidth="3" />
              <path d={`M${x - 13} 92h26M${x} 79v26`} stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
        </svg>
      </div>
    </Stage>
  );
}

/** A covered wagon behind a yoke of oxen. */
export function Wagon() {
  return (
    <Stage>
      <span className="absolute inset-x-0 bottom-3 block h-px bg-paper/45" />
      <div className="fx-cross absolute bottom-3" style={{ "--t": "17s" } as CSSProperties}>
        <svg viewBox="0 0 330 120" className="fx-bob h-[5.6rem] w-auto text-paper/90 sm:h-[7rem]">
          <path d="M20 70c0-34 22-56 60-56s60 22 60 56z" fill="#f7f1e6" />
          <path d="M44 70c0-26 6-44 18-54M80 70V14M116 70c0-26-6-44-18-54" stroke="#1f1916" strokeWidth="1.5" opacity="0.35" fill="none" />
          <rect x="14" y="68" width="134" height="18" rx="3" fill="currentColor" />
          {[44, 118].map((x) => (
            <g key={x} className="fx-wheel" style={{ transformOrigin: `${x}px 96px` }}>
              <circle cx={x} cy="96" r="19" fill="none" stroke="currentColor" strokeWidth="4" />
              <path d={`M${x - 19} 96h38M${x} 77v38M${x - 13} 83l26 26M${x - 13} 109l26-26`} stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
          <path d="M148 78h44" stroke="currentColor" strokeWidth="3" />
          {/* oxen */}
          {[196, 250].map((x) => (
            <g key={x} fill="currentColor">
              <path d={`M${x} 62c8-8 40-8 50 0l6 14v12h-6v24h-7V92h-26v20h-7V88c-6-4-10-12-10-26z`} />
              <path d={`M${x + 50} 60c6-8 14-8 18-2l-4 14h-12z`} />
              <path d={`M${x + 60} 54c2-8 8-10 12-8`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>
    </Stage>
  );
}

/** Lightning over the rain, for the storm of 1907. */
export function Storm() {
  return (
    <>
      <Rain />
      <div aria-hidden className="fx-beat fx-flash pointer-events-none absolute inset-0 bg-[#dfeaf0]" />
      <Stage>
        <svg viewBox="0 0 80 160" className="fx-bolt absolute left-[62%] top-0 h-[26svh] w-auto">
          <path d="M50 0 14 78h26L22 160l48-96H42L62 0z" fill="#fff3c4" />
        </svg>
      </Stage>
    </>
  );
}

/** Motor cars after dark, lamps lit. */
export function Cars() {
  return (
    <Stage>
      <span className="absolute inset-x-0 bottom-3 block h-px bg-paper/45" />
      <div className="fx-cross absolute bottom-3 flex items-end gap-10" style={{ "--t": "13s" } as CSSProperties}>
        {[0, 1, 2].map((n) => (
          <svg key={n} viewBox="0 0 150 90" className="fx-bob h-[4.4rem] w-auto text-paper/90 sm:h-[5.4rem]" style={{ animationDelay: `${n * -0.3}s` }}>
            <circle className="fx-pulse" cx="140" cy="52" r="16" fill="#ffd27a" opacity="0.5" />
            <path d="M18 66V44h22l10-24h42l10 24h34v22z" fill="currentColor" />
            <path d="M52 44l7-17h14v17zM79 27h12l8 17H79z" fill="#1f1916" opacity="0.7" />
            <circle cx="136" cy="52" r="5" fill="#ffd27a" />
            {[44, 112].map((x) => (
              <g key={x} className="fx-wheel" style={{ transformOrigin: `${x}px 70px` }}>
                <circle cx={x} cy="70" r="14" fill="#1f1916" stroke="currentColor" strokeWidth="3.5" />
                <path d={`M${x - 14} 70h28M${x} 56v28`} stroke="currentColor" strokeWidth="1.8" />
              </g>
            ))}
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={34 + k * 30} cy={10 + (k % 2) * 4} r="4.5" fill={["#f2a7bd", "#ffd27a", "#a9d6a3"][k]} />
            ))}
            <path d="M30 12q34 10 68 0" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        ))}
      </div>
    </Stage>
  );
}

export function Maypole() {
  const ribbons = ["#f2a7bd", "#f7f1e6", "#ffd27a", "#a9d6a3", "#f2a7bd", "#f7f1e6"];
  return (
    <Stage>
      <svg viewBox="0 0 300 240" className="fx-pop absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2">
        <rect x="147" y="20" width="6" height="220" fill="#f7f1e6" opacity="0.9" />
        <circle cx="150" cy="18" r="9" fill="#f2a7bd" />
        {ribbons.map((c, k) => (
          <path
            key={k}
            className="fx-ribbon"
            d={`M150 22Q${150 + (k - 2.5) * 30} 120 ${150 + (k - 2.5) * 52} 226`}
            fill="none"
            stroke={c}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.9"
            style={{ transformOrigin: "150px 22px", animationDelay: `${k * -0.5}s` }}
          />
        ))}
      </svg>
    </Stage>
  );
}

export function Butterflies() {
  const tint = ["#f2a7bd", "#ffd27a", "#f7f1e6", "#a9d6a3"];
  return (
    <Stage>
      {Array.from({ length: 9 }, (_, k) => (
        <span
          key={k}
          className="fx-flutter absolute"
          style={
            {
              left: `${(6 + hash(k, 31) * 86).toFixed(0)}%`,
              top: `${(20 + hash(k, 32) * 60).toFixed(0)}%`,
              "--t": `${(5 + hash(k, 33) * 4).toFixed(1)}s`,
              "--dl": `${(-hash(k, 34) * 5).toFixed(1)}s`,
              "--dx": `${((hash(k, 35) - 0.5) * 220).toFixed(0)}px`,
              "--dy": `${(-40 - hash(k, 36) * 90).toFixed(0)}px`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 40 30" width={22 + (k % 3) * 8} className="block">
            <g className="fx-wing" style={{ transformOrigin: "20px 15px" }} fill={tint[k % 4]}>
              <path d="M20 15C12 0 0 2 2 12s12 8 18 3zM20 15c8-15 20-13 18-3s-12 8-18 3z" />
              <path d="M20 16c-6 4-12 10-8 13s8-6 8-13zM20 16c6 4 12 10 8 13s-8-6-8-13z" opacity="0.8" />
            </g>
            <path d="M20 8v16" stroke="#1f1916" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </Stage>
  );
}

/** Flags strung across the top: the village dressed for company. */
export function Bunting() {
  const tint = ["#f2a7bd", "#f7f1e6", "#ffd27a", "#a9d6a3"];
  return (
    <Stage>
      <svg viewBox="0 0 600 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[42%] w-full">
        <path className="fx-arc" pathLength={1} d="M0 10Q300 90 600 10" fill="none" stroke="#f7f1e6" strokeWidth="1.5" opacity="0.8" />
      </svg>
      {Array.from({ length: 13 }, (_, k) => {
        const u = (k + 0.5) / 13;
        return (
          <svg
            key={k}
            viewBox="0 0 20 26"
            className="fx-flag absolute w-[clamp(16px,3.4vw,34px)]"
            style={{ left: `calc(${(u * 100).toFixed(1)}% - 1.2vw)`, top: `${(3 + 4 * u * (1 - u) * 26).toFixed(1)}%`, animationDelay: `${0.25 + k * 0.07}s` }}
          >
            <path d="M0 0h20L10 26z" fill={tint[k % 4]} />
          </svg>
        );
      })}
    </Stage>
  );
}

/** Rooftops rising where the trees were. */
export function Houses() {
  return (
    <Stage>
      <span className="absolute inset-x-0 bottom-3 block h-px bg-paper/45" />
      <div className="absolute inset-x-[3%] bottom-3 flex items-end justify-between">
        {Array.from({ length: 12 }, (_, k) => (
          <svg key={k} viewBox="0 0 60 60" className={`fx-rise h-[clamp(34px,7vw,74px)] w-auto text-paper/85 ${k > 6 ? "hidden sm:block" : ""}`} style={{ animationDelay: `${0.3 + hash(k, 41) * 2.6}s` }}>
            <path d="M4 30 30 8l26 22v30H4z" fill="currentColor" />
            <rect x="24" y="40" width="12" height="20" fill="#1f1916" opacity="0.7" />
            <rect x="10" y="36" width="9" height="9" fill="#ffd27a" opacity="0.9" />
            <rect x="41" y="36" width="9" height="9" fill="#ffd27a" opacity="0.9" />
          </svg>
        ))}
      </div>
    </Stage>
  );
}

/** Petals thrown from the middle of the frame. */
export function Burst() {
  return (
    <Stage>
      {Array.from({ length: 34 }, (_, k) => {
        const a = hash(k, 51) * Math.PI * 2;
        const d = 90 + hash(k, 52) * 300;
        return (
          <span
            key={k}
            className="fx-burst absolute left-1/2 top-1/2 block rounded-[60%_40%_60%_40%]"
            style={
              {
                width: `${(8 + hash(k, 53) * 10).toFixed(0)}px`,
                height: `${(6 + hash(k, 54) * 8).toFixed(0)}px`,
                background: k % 3 ? "#f2a7bd" : "#fbe9ee",
                "--dx": `${(Math.cos(a) * d).toFixed(0)}px`,
                "--dy": `${(Math.sin(a) * d * 0.55 + 60).toFixed(0)}px`,
                "--r": `${(hash(k, 55) * 540 - 270).toFixed(0)}deg`,
                animationDelay: `${(hash(k, 56) * 0.5).toFixed(2)}s`,
              } as CSSProperties
            }
          />
        );
      })}
    </Stage>
  );
}

/** A railway ticket swinging into view. */
export function Ticket({ text, small }: { text: string; small: string }) {
  return (
    <Stage>
      <div className="fx-swing absolute left-1/2 top-[8%] -ml-[7.5rem] w-60 rounded-md border-2 border-dashed border-night/40 bg-[#f3df8e] px-5 py-3 text-center text-night shadow-lg">
        <p className="label text-[0.62rem] text-night/70">{small}</p>
        <p className="display mt-1 text-[2.4rem] leading-none tabular-nums">{text}</p>
      </div>
    </Stage>
  );
}

/** A number that counts up while the narrator says it. */
export function Count({ to, label }: { to: number; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const u = Math.min(1, (t - t0) / 3200);
      setN(Math.round(to * (1 - Math.pow(1 - u, 3))));
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <Stage>
      <div className="fx-count absolute inset-x-0 top-[12%] text-center">
        <p className="display text-[clamp(2.2rem,9vw,6.5rem)] leading-none tabular-nums text-blossom drop-shadow-[0_2px_18px_rgba(31,25,22,0.8)]">
          {n.toLocaleString("en-US")}
        </p>
        <p className="label mt-3 text-paper/90">{label}</p>
      </div>
    </Stage>
  );
}
