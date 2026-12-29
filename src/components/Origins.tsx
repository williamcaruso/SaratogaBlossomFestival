import Image from "next/image";
import { SourceList } from "./SourceList";
import type { CSSProperties } from "react";
import { photo } from "@/content/archive";
import { DAY_1902, ORIGIN, STATS } from "@/content/origins";
import { Counter } from "./Counter";
import { GalleryHeading } from "./GalleryHeading";
import { Zoomable } from "./Lightbox";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";

export function Origins() {
  const birdseye = photo("birdseye");
  const poster = photo("poster");
  const before = photo("orchard-1888");

  return (
    <section id="origins" className="relative py-28 sm:py-36">
      <GalleryHeading kicker="Inception" title={ORIGIN.title}>
        <p>{ORIGIN.lede}</p>
      </GalleryHeading>

      <div className="mx-auto mt-16 grid max-w-7xl gap-x-14 gap-y-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="prose-museum lg:col-span-6">
          {ORIGIN.story.map((p, i) => (
            <p
              key={i}
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className={
                i === 0
                  ? "text-[1.14rem] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-blossom-ink"
                  : "text-[1.14rem] text-ink-soft"
              }
            >
              {p}
            </p>
          ))}
          {ORIGIN.sources.length > 0 && (
            <p data-reveal style={{ "--i": ORIGIN.story.length } as CSSProperties} className="!mt-6 text-[0.82rem] leading-snug text-ink-faint">
              <span className="label mr-2 !text-[0.68rem]">Sources</span>
              <SourceList sources={ORIGIN.sources} />
            </p>
          )}
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal as="figure">
            <Parallax amount={18} className="bleed">
              <Zoomable plates={[birdseye]} className="w-full">
                <span data-reveal="image" className="block overflow-hidden bg-paper-deep shadow-[0_24px_60px_-30px_rgba(43,34,29,0.5)]">
                  <Image
                    src={birdseye.src}
                    width={birdseye.w}
                    height={birdseye.h}
                    alt={birdseye.alt}
                    sizes="(min-width: 1024px) 600px, 92vw"
                    className="photo h-auto w-full"
                  />
                </span>
              </Zoomable>
            </Parallax>
            <figcaption data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-4 max-w-lg text-[0.94rem] leading-snug text-ink-faint">
              {birdseye.caption} <span>· {birdseye.credit}</span>
            </figcaption>
          </Reveal>
          <Reveal as="figure" className="mt-12">
            <Zoomable plates={[before]} className="w-full">
              <span data-reveal="image" className="block overflow-hidden bg-paper-deep shadow-[0_24px_60px_-30px_rgba(43,34,29,0.5)]">
                <Image
                  src={before.src}
                  width={before.w}
                  height={before.h}
                  alt={before.alt}
                  sizes="(min-width: 1024px) 600px, 92vw"
                  className="photo h-auto w-full"
                />
              </span>
            </Zoomable>
            <figcaption data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-4 max-w-lg text-[0.94rem] leading-snug text-ink-faint">
              {before.caption} <span>· {before.credit}</span>
            </figcaption>
          </Reveal>
        </div>
      </div>

      {/* Pull quote */}
      <Reveal stop className="mx-auto mt-28 max-w-5xl px-5 text-center sm:px-8">
        <svg viewBox="-12 -12 24 24" className="mx-auto h-7 w-7" aria-hidden data-reveal="fade">
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0,0 C-5,-3 -5.5,-10.5 0,-11 C5.5,-10.5 5,-3 0,0Z" fill="#f1a9b8" stroke="#c9607c" strokeWidth="0.5" />
          ))}
          <circle r="1.8" fill="#e3a03f" />
        </svg>
        <blockquote data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-6 text-[clamp(1.9rem,4.6vw,3.6rem)] italic leading-[1.12] text-ink">
          “{ORIGIN.quote.text}”
        </blockquote>
        <p data-reveal style={{ "--i": 2 } as CSSProperties} className="label mt-6 text-ink-faint">
          {ORIGIN.quote.cite}
        </p>
      </Reveal>

      {/* Numbers */}
      <Reveal stop className="mx-auto mt-28 grid max-w-7xl grid-cols-2 gap-y-10 border-y border-rule px-5 py-12 sm:px-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} data-reveal style={{ "--i": i } as CSSProperties} className="px-2 lg:border-l lg:border-rule lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <p className="display text-[clamp(2.6rem,5.4vw,4.4rem)] text-ink">
              {s.prefix}
              {/* A year is never counted up to: a museum must not show a wrong date, even for a moment. */}
              {s.format === false ? <span className="tabular-nums">{s.value}</span> : <Counter to={s.value} from={s.from} format />}
              {s.suffix}
            </p>
            <p className="mt-2 max-w-[15rem] text-[1rem] leading-snug text-ink-soft">{s.label}</p>
          </div>
        ))}
      </Reveal>

      {/* A festival day, from the 1902 program */}
      <div data-stop className="mx-auto mt-28 grid max-w-7xl items-start gap-x-14 gap-y-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <p data-reveal className="label text-blossom-ink">
            From the 1902 program
          </p>
          <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">
            One festival day, from its program
          </h3>
          <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-5 text-ink-soft">
            {DAY_1902.intro}
          </p>
          <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-5">
            <a href="#program-1902" className="label link pb-0.5">
              Read the original program
            </a>
          </p>
          <Parallax amount={14} className="mt-10 hidden lg:block">
            <Zoomable plates={[poster]} className="w-full max-w-sm">
              <span data-reveal="image" style={{ "--i": 3 } as CSSProperties} className="block overflow-hidden shadow-[0_24px_60px_-30px_rgba(43,34,29,0.6)] transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:rotate-0">
                <Image src={poster.src} width={poster.w} height={poster.h} alt={poster.alt} sizes="384px" className="h-auto w-full" />
              </span>
            </Zoomable>
          </Parallax>
        </Reveal>

        <ol className="lg:col-span-7">
          {DAY_1902.steps.map((s, i) => (
            <Reveal as="li" key={s.time} margin="0px 0px -15% 0px" className="grid grid-cols-[5.5rem_1fr] gap-x-5 border-t border-rule py-6 last:border-b sm:grid-cols-[8rem_1fr]">
              <span data-reveal className="display text-[1.5rem] text-blossom-ink sm:text-[1.9rem]">
                {s.time}
              </span>
              <div>
                <p data-reveal style={{ "--i": 1 } as CSSProperties} className="font-display text-[1.3rem] leading-snug">
                  {s.what}
                </p>
                {s.detail && (
                  <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-1.5 text-[1.02rem] text-ink-soft">
                    {s.detail}
                  </p>
                )}
              </div>
              <span className="sr-only">Step {i + 1}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
