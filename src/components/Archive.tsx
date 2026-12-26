import Image from "next/image";
import type { CSSProperties } from "react";
import { FILMS, PHOTOS, PROGRAMS } from "@/content/archive";
import { SITE } from "@/content/site";
import { ELSEWHERE, HELD, WANTED } from "@/content/wanted";
import { FilmPlayer } from "./FilmPlayer";
import { GalleryHeading } from "./GalleryHeading";
import { Zoomable } from "./Lightbox";
import { Reveal } from "./Reveal";

export function Archive() {
  return (
    <section id="archive" className="relative bg-paper-deep/60 py-28 sm:py-36">
      <GalleryHeading
        number="V"
        kicker="The archive"
        title={
          <>
            Paper, silver <em className="text-blossom-ink">&amp; celluloid</em>
          </>
        }
      >
        <p>
          Three original programs, a handful of photographs and one reel of film. Open
          anything to look closely. The programs can be read page by page.
        </p>
      </GalleryHeading>

      {/* Programs */}
      <div className="mx-auto mt-20 max-w-7xl space-y-24 px-5 sm:px-8">
        {PROGRAMS.map((p, i) => (
          <Reveal
            key={p.id}
            id={`program-${p.id}`}
            as="article"
            className="grid scroll-mt-24 items-center gap-10 md:grid-cols-12 md:gap-14"
          >
            <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
              <Zoomable plates={p.pages} label={`Open the ${p.year} program`} className="relative mx-auto w-full max-w-md">
                {/* the pages behind the cover */}
                <span
                  aria-hidden
                  className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] bg-paper-soft shadow-sm transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:translate-x-5 group-hover:rotate-[4.5deg]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[1.2deg] bg-paper-soft shadow-sm transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:translate-x-2.5 group-hover:rotate-[2.2deg]"
                />
                <span
                  data-reveal="image"
                  className="relative block overflow-hidden bg-paper-soft shadow-[0_18px_40px_-18px_rgba(43,34,29,0.45)] transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:-translate-y-1 group-hover:-rotate-[0.6deg]"
                >
                  <Image
                    src={p.pages[0].src}
                    width={p.pages[0].w}
                    height={p.pages[0].h}
                    alt={p.pages[0].alt}
                    sizes="(min-width: 768px) 420px, 90vw"
                    className="h-auto w-full"
                  />
                </span>
                <span className="label absolute bottom-4 right-4 flex items-center gap-2 bg-ink px-3 py-2 text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  Read all {p.pages.length} pages
                </span>
              </Zoomable>
            </div>

            <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
              <p data-reveal className="label text-blossom-ink">
                {p.ordinal} · {p.publisher}
              </p>
              <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)]">
                The {p.year} program
              </h3>
              <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-1 italic text-ink-faint">
                {p.date}
              </p>
              <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-5 text-ink-soft">
                {p.summary}
              </p>
              <ul className="mt-6 border-t border-rule">
                {p.highlights.map((h, j) => (
                  <li
                    key={h}
                    data-reveal
                    style={{ "--i": 4 + j } as CSSProperties}
                    className="flex gap-4 border-b border-rule py-3 text-[1.02rem]"
                  >
                    <span className="label mt-1.5 text-ink-faint">{String(j + 1).padStart(2, "0")}</span>
                    {h}
                  </li>
                ))}
              </ul>
              <div data-reveal style={{ "--i": 8 } as CSSProperties} className="mt-6 flex flex-wrap gap-2">
                {p.pages.map((pg, j) => (
                  <Zoomable
                    key={pg.src}
                    plates={p.pages}
                    start={j}
                    label={`Open page ${j + 1} of the ${p.year} program`}
                    className="h-16 w-12 overflow-hidden border border-rule bg-paper-soft transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-blossom-deep"
                  >
                    <Image src={pg.src} width={pg.w} height={pg.h} alt="" sizes="48px" className="h-full w-full object-cover" />
                  </Zoomable>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* The call for records */}
      <div id="wanted" data-stop className="mx-auto mt-28 max-w-7xl scroll-mt-20 px-5 sm:px-8">
        <Reveal className="grid gap-12 border border-rule bg-blush/60 p-7 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p data-reveal className="label text-blossom-ink">
              Wanted for the archive
            </p>
            <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-3 text-[clamp(2.1rem,4vw,3.3rem)]">
              {WANTED.title}
            </h3>
            <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-5 text-ink-soft">
              {WANTED.lede}
            </p>
            {SITE.contactEmail && (
              <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-7">
                <a
                  href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent(WANTED.subject)}`}
                  className="label inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper transition-colors duration-500 hover:bg-blossom-ink"
                >
                  Send us a record
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                    <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </a>
                <span className="mt-3 block text-[0.98rem] text-ink-soft">
                  or write to{" "}
                  <a href={`mailto:${SITE.contactEmail}`} className="underline decoration-blossom-deep underline-offset-4">
                    {SITE.contactEmail}
                  </a>
                </span>
              </p>
            )}
            <p data-reveal style={{ "--i": 4 } as CSSProperties} className="mt-6 text-[0.95rem] text-ink-faint">
              {WANTED.note}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p data-reveal className="label text-ink-faint">
              Programs, 1900–1941
            </p>
            <ul data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-7">
              {Array.from({ length: 42 }, (_, k) => 1900 + k).map((y) => {
                const held = HELD.includes(y);
                const known = ELSEWHERE[y];
                return (
                  <li
                    key={y}
                    className={`flex h-11 items-center justify-center text-[0.86rem] tabular-nums ${
                      held
                        ? "bg-ink text-paper"
                        : known
                          ? "border border-ink bg-paper text-ink"
                          : "border border-dashed border-ink-faint/60 text-ink-faint"
                    }`}
                  >
                    {held ? (
                      <a href={`#program-${y}`} className="flex h-full w-full items-center justify-center">
                        {y}
                        <span className="sr-only">: in the archive</span>
                      </a>
                    ) : (
                      <>
                        {y}
                        <span className="sr-only">: {known ? "known in a library, not yet here" : "wanted"}</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
            <p data-reveal style={{ "--i": 2 } as CSSProperties} aria-hidden className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.86rem] text-ink-soft">
              <span className="flex items-center gap-2"><span className="h-3 w-3 bg-ink" /> In the archive</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 border border-ink bg-paper" /> Known in a library</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 border border-dashed border-ink-faint" /> Wanted</span>
            </p>
            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {WANTED.asks.map((a, k) => (
                <div key={a.title} data-reveal style={{ "--i": 3 + k } as CSSProperties} className="border-t border-ink/20 pt-3">
                  <dt className="font-display text-[1.15rem]">{a.title}</dt>
                  <dd className="mt-1 text-[0.98rem] text-ink-soft">{a.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* Photographs */}
      <div data-stop className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <Reveal className="label flex items-center gap-4 text-ink-faint">
          <span data-reveal="fade">Photographs</span>
          <span data-reveal="rule" className="h-px flex-1 bg-rule" />
          <span data-reveal="fade">{PHOTOS.length} plates</span>
        </Reveal>

        <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {PHOTOS.map((ph, i) => (
            <Reveal key={ph.id} as="figure" className="mb-8 break-inside-avoid" margin="0px 0px -8% 0px">
              <Zoomable plates={PHOTOS} start={i} className="bleed w-full">
                <span data-reveal="image" className="block overflow-hidden bg-paper-deep">
                  <Image
                    src={ph.src}
                    width={ph.w}
                    height={ph.h}
                    alt={ph.alt}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="photo h-auto w-full"
                  />
                </span>
              </Zoomable>
              <figcaption data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-3">
                <span className="font-display text-[1.12rem] leading-snug">{ph.title}</span>
                <span className="label mt-1 block text-ink-faint">{ph.date}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Film */}
      <div id="film" className="mt-28 scroll-mt-16 bg-night py-24 text-paper sm:py-32">
        <p className="label mx-auto max-w-7xl px-5 text-blossom sm:px-8">The screening room · {FILMS.length} reels</p>
        {FILMS.map((film, i) => (
          <Reveal
            key={film.id}
            id={`film-${film.id}`}
            stop={i > 0}
            className={`mx-auto grid max-w-7xl scroll-mt-20 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 ${i === 0 ? "mt-10" : "mt-24 sm:mt-32"}`}
          >
            <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2" : ""}`}>
              <p data-reveal className="label text-paper/65">
                Reel {i + 1}
              </p>
              <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)]">
                {film.heading[0]} <em className="text-blossom">{film.heading[1]}</em>
              </h3>
              <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-5 text-paper/75">
                {film.description}
              </p>
              <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-6 text-[0.95rem] leading-relaxed text-paper/65">
                {film.credit}
                {film.url && (
                  <>
                    {" "}
                    <a href={film.url} target="_blank" rel="noreferrer" data-ext className="text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-blossom">
                      {film.host}
                    </a>
                  </>
                )}
              </p>
            </div>
            <div data-reveal="image" style={{ "--i": 2 } as CSSProperties} className="bleed lg:col-span-8">
              <FilmPlayer src={film.src} poster={film.poster} title={film.title} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
