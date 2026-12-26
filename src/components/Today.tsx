import Image from "next/image";
import type { CSSProperties } from "react";
import { LINKS, ORCHARD_PHOTOS, ORCHARD_URL, TODAY } from "@/content/today";
import { Zoomable } from "./Lightbox";
import { Blossom, LOOKS } from "./Blossom";
import { GalleryHeading } from "./GalleryHeading";
import { Parallax } from "./Parallax";
import { Petals } from "./Petals";
import { Reveal } from "./Reveal";

export function Today() {
  const [lead, ...rest] = ORCHARD_PHOTOS;

  return (
    <section id="today" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-paper)_0%,#e6efe9_40%,#d6e8e6_100%)] py-28 sm:py-36">
      <Petals count={10} seed={11} className="opacity-70" />

      <div className="relative">
        <GalleryHeading number="VI" kicker="Today" title={TODAY.title}>
          <p>{TODAY.lede}</p>
        </GalleryHeading>

        <div className="mx-auto mt-16 grid max-w-7xl gap-x-14 gap-y-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="prose-museum lg:col-span-6">
            {TODAY.story.map((p, i) => (
              <p key={i} data-reveal style={{ "--i": i } as CSSProperties} className="text-[1.14rem] text-ink-soft">
                {p}
              </p>
            ))}

            {TODAY.facts.length > 0 && (
              <dl data-reveal style={{ "--i": TODAY.story.length } as CSSProperties} className="!mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-ink/15 pt-6">
                {TODAY.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="label text-ink-faint">{f.label}</dt>
                    <dd className="mt-1 font-display text-[1.25rem] leading-snug">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>

          <Reveal as="figure" className="lg:col-span-6">
            <Parallax amount={18} className="bleed">
              <Zoomable plates={ORCHARD_PHOTOS} start={0} className="w-full">
                <span data-reveal="image" className="block overflow-hidden shadow-[0_24px_60px_-30px_rgba(43,34,29,0.5)]">
                  <Image src={lead.src} width={lead.w} height={lead.h} alt={lead.alt} sizes="(min-width: 1024px) 600px, 92vw" className="photo h-auto w-full" />
                </span>
              </Zoomable>
            </Parallax>
            <figcaption data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-4 text-[0.94rem] text-ink-faint">
              {lead.caption} {lead.credit}.
            </figcaption>
          </Reveal>
        </div>

        {/* The orchard now */}
        <div data-stop className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
          <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            {rest.map((ph, i) => (
              <Zoomable key={ph.src} plates={ORCHARD_PHOTOS} start={i + 1} className="w-full">
                <span data-reveal="image" style={{ "--i": i } as CSSProperties} className="block aspect-[4/5] overflow-hidden bg-paper-deep">
                  <Image src={ph.src} width={ph.w} height={ph.h} alt={ph.alt} sizes="(min-width: 640px) 20vw, 46vw" className="photo h-full w-full object-cover" />
                </span>
              </Zoomable>
            ))}
          </Reveal>
          <Reveal className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p data-reveal className="text-[0.94rem] text-ink-faint">
              The Heritage Orchard through the year. Photographs by Somesh Kumar.
            </p>
            <a
              data-reveal
              style={{ "--i": 1 } as CSSProperties}
              href={ORCHARD_URL}
              target="_blank"
              rel="noreferrer"
              data-ext
              className="label inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper transition-colors duration-500 hover:bg-blossom-ink"
            >
              Visit the Heritage Orchard · City of Saratoga
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </a>
          </Reveal>
        </div>

        {/* Links out */}
        <div data-stop className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
          <Reveal className="label flex items-center gap-4 text-ink-faint">
            <span data-reveal="fade">Visit, read, take part</span>
            <span data-reveal="rule" className="h-px flex-1 bg-ink/20" />
          </Reveal>

          <ul className="mt-8 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l, i) => (
              <Reveal as="li" key={l.url} margin="0px 0px -6% 0px" className="bg-paper-soft">
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                  style={{ "--i": i % 4 } as CSSProperties}
                  className="group relative flex h-full flex-col p-7 transition-colors duration-500 hover:bg-blush"
                >
                  <svg viewBox="-16 -16 32 32" className="absolute right-5 top-5 h-8 w-8 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden data-in="true">
                    <Blossom id={`lk${i}`} r={13} look={LOOKS[i % 2 ? "apricot" : "peach"]} sway={false} />
                  </svg>
                  <span className="label text-blossom-ink">{l.kind}</span>
                  <span className="display mt-3 pr-8 text-[1.55rem] leading-tight">{l.name}</span>
                  <span className="mt-3 flex-1 text-[1rem] leading-relaxed text-ink-soft">{l.blurb}</span>
                  <span className="label mt-6 flex items-center gap-2 break-all text-ink">
                    {l.host}
                    <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-[var(--ease-bloom)] group-hover:translate-x-1 group-hover:-translate-y-1">
                      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
