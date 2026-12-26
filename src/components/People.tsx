import type { CSSProperties } from "react";
import { SourceList } from "./SourceList";
import { PEOPLE, ROLLS } from "@/content/people";
import type { Person } from "@/content/types";
import { GalleryHeading } from "./GalleryHeading";
import { Reveal } from "./Reveal";
import { RollCall } from "./RollCall";

export function People() {
  return (
    <section id="people" className="relative bg-blush/50 py-28 sm:py-36">
      <GalleryHeading
        number="IV"
        kicker="Cast of characters"
        title={
          <>
            The people <em className="text-blossom-ink">behind the bloom</em>
          </>
        }
      >
        <p>
          A minister with a nickname, a senator with a villa, a hall-keeper, a
          schoolteacher, a Welsh tenor — and, behind them, most of the village. The
          festival was never one person&rsquo;s work.
        </p>
      </GalleryHeading>

      <div data-stop className="mx-auto mt-16 grid max-w-7xl gap-x-8 gap-y-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {PEOPLE.map((p, i) => (
          <Card key={p.name} p={p} i={i} />
        ))}
      </div>

      <div data-stop className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="label flex items-center gap-4 text-ink-faint" data-reveal="fade">
            <span>Roll call</span>
            <span data-reveal="rule" className="h-px flex-1 bg-ink/20" />
            <span>From the printed programs</span>
          </div>
          <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-8 max-w-3xl text-[clamp(1.9rem,3.6vw,2.8rem)]">
            It took a village — and the programs list it, name by name.
          </h3>
          <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-4 max-w-2xl text-ink-soft">
            Transcribed from the originals in the archive. Spellings follow the printed
            page, including its inconsistencies. Is your family here?
          </p>
          <div data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-10">
            <RollCall rolls={ROLLS} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function initials(name: string) {
  const parts = name
    .replace(/“[^”]+”/g, "")
    .replace(/(Rev\.|Dr\.|Mrs\.|Mr\.|Hon\.|Gov\.|Capt\.|\bMiss\b|\bCaptain\b|\bSenator\b|\bThe\b)/g, "")
    .trim()
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w));
  if (parts.length === 0) return "✿";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function Card({ p, i }: { p: Person; i: number }) {
  return (
    <Reveal as="article" className="group flex gap-5" margin="0px 0px -10% 0px">
      <div data-reveal style={{ "--i": i % 3 } as CSSProperties} className="shrink-0">
        <svg viewBox="-40 -40 80 80" className="h-20 w-20" aria-hidden>
          <g className="spin-slow [animation-play-state:paused] group-hover:[animation-play-state:running]" style={{ animationDuration: "14s" }}>
            {Array.from({ length: 10 }, (_, k) => (
              <path
                key={k}
                transform={`rotate(${k * 36})`}
                d="M0,-27 C-7,-31 -7,-39 0,-39.5 C7,-39 7,-31 0,-27Z"
                fill={p.featured ? "#f1a9b8" : "#ffffff"}
                stroke="#d98fa3"
                strokeWidth="0.7"
              />
            ))}
          </g>
          <circle r="27" fill="var(--color-paper-soft)" stroke="#d98fa3" strokeWidth="0.7" />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="20"
            style={{ fontFamily: "var(--font-display)" }}
            fill="var(--color-ink)"
          >
            {initials(p.name)}
          </text>
        </svg>
      </div>
      <div>
        <p data-reveal style={{ "--i": (i % 3) + 1 } as CSSProperties} className="label text-blossom-ink">
          {p.role}
        </p>
        <h3 data-reveal style={{ "--i": (i % 3) + 2 } as CSSProperties} className="display mt-1.5 text-[1.65rem] leading-tight">
          {p.name}
        </h3>
        <p data-reveal style={{ "--i": (i % 3) + 2 } as CSSProperties} className="mt-0.5 text-[0.95rem] italic text-ink-faint">
          {p.years}
        </p>
        <p data-reveal style={{ "--i": (i % 3) + 3 } as CSSProperties} className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">
          {p.bio}
        </p>
        {p.sources && p.sources.length > 0 && (
          <p data-reveal style={{ "--i": (i % 3) + 4 } as CSSProperties} className="mt-2 text-[0.82rem] text-ink-faint">
            <SourceList sources={p.sources} />
          </p>
        )}
      </div>
    </Reveal>
  );
}
