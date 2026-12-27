import type { CSSProperties } from "react";
import { BLOSSOMS } from "@/content/blossoms";
import { GalleryHeading } from "./GalleryHeading";
import { Reveal } from "./Reveal";
import { Sprig } from "./Sprig";

const MONTHS = ["February", "March", "April"];

export function Orchard() {
  return (
    <section id="blossoms" className="relative py-28 sm:py-36">
      <GalleryHeading
        number="II"
        kicker="The orchard in bloom"
        title={
          <>
            Six trees, <em className="text-blossom-ink">one long spring</em>
          </>
        }
      >
        <p>
          The festival had no fixed date. It was held when the orchards said so, and
          they spoke in sequence, one species after another, from the first almond in
          February to the last pear in April. Click any sprig to watch it open.
        </p>
      </GalleryHeading>

      <div data-stop className="mx-auto mt-16 grid max-w-7xl gap-x-6 gap-y-14 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {BLOSSOMS.map((b, i) => (
          <Reveal
            as="article"
            key={b.species}
            className="group flex flex-col"
            margin="0px 0px -18% 0px"
          >
            <div
              data-reveal="fade"
              className="relative overflow-hidden rounded-[2px] px-10 pb-2 pt-8 transition-colors duration-700"
              style={{ background: b.tint }}
            >
              <span className="label absolute left-5 top-5 text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Sprig species={b.species} name={b.name} />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display text-[2rem]">
                {b.name}
              </h3>
              <span data-reveal style={{ "--i": 2 } as CSSProperties} className="text-[0.98rem] italic text-ink-faint">
                {b.latin}
              </span>
            </div>

            <p data-reveal style={{ "--i": 2 } as CSSProperties} className="label mt-2 text-blossom-ink">
              {b.when}
            </p>
            <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-3 text-[1.04rem] leading-relaxed text-ink-soft">
              {b.note}
            </p>
            <p data-reveal style={{ "--i": 4 } as CSSProperties} className="mt-3 text-[0.95rem] text-ink-faint">
              {b.color}
            </p>
          </Reveal>
        ))}
      </div>

      {/* Bloom calendar */}
      <Reveal stop className="mx-auto mt-24 max-w-5xl px-5 sm:px-8">
        <div className="label flex items-center gap-4 text-ink-faint" data-reveal="fade">
          <span>Bloom calendar</span>
          <span data-reveal="rule" className="h-px flex-1 bg-rule" />
          <span>Typical year</span>
        </div>

        <div className="mt-8">
          <div className="ml-[7.5rem] grid grid-cols-3 sm:ml-40">
            {MONTHS.map((m) => (
              <span key={m} className="label border-l border-rule pl-2 text-ink-faint">
                {m}
              </span>
            ))}
          </div>
          <ul className="mt-3 space-y-2.5">
            {BLOSSOMS.map((b, i) => (
              <li key={b.species} className="flex items-center">
                <span className="w-[7.5rem] shrink-0 font-display text-[1.05rem] sm:w-40">{b.name}</span>
                <span className="relative h-3 flex-1 border-l border-rule">
                  <span className="absolute inset-y-0 left-1/3 border-l border-rule" />
                  <span className="absolute inset-y-0 left-2/3 border-l border-rule" />
                  <span
                    data-reveal="rule"
                    className="absolute inset-y-[1px] rounded-full"
                    style={
                      {
                        "--i": 2 + i * 1.6,
                        left: `${b.window[0] * 100}%`,
                        width: `${(b.window[1] - b.window[0]) * 100}%`,
                        background:
                          b.species === "peach"
                            ? "#eb93ad"
                            : b.species === "almond"
                              ? "#f3bccb"
                              : b.species === "apricot"
                                ? "#f5cfd0"
                                : "#ffffff",
                        boxShadow: "inset 0 0 0 1px rgba(90,67,54,0.22)",
                      } as CSSProperties
                    }
                  />
                </span>
              </li>
            ))}
          </ul>
          <p data-reveal style={{ "--i": 12 } as CSSProperties} className="mt-6 max-w-2xl text-[0.98rem] text-ink-faint">
            Windows are approximate for the Santa Clara Valley and shift by weeks with
            the weather. The surviving programs show it: the festival fell on April 8 in
            1902, March 23 in 1912, March 29 in 1913 and April 5 in 1919.
          </p>
        </div>
      </Reveal>
      <p className="mx-auto mt-16 max-w-7xl px-5 text-[1.05rem] text-ink-soft sm:px-8">
        Whose trees were they?{" "}
        <a href="/orchards" className="text-blossom-ink underline decoration-blossom/60 underline-offset-4 hover:text-ink">
          See the orchards on the map, and the families who grew them →
        </a>
      </p>
    </section>
  );
}
