import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { FILMS, FOUND_PROGRAMS, PHOTOS, PROGRAMS } from "@/content/archive";
import { SITE } from "@/content/site";
import { ELSEWHERE, HELD, IN_PAPERS, WANTED } from "@/content/wanted";
import { FilmPlayer } from "./FilmPlayer";
import { GalleryHeading } from "./GalleryHeading";
import { Zoomable } from "./Lightbox";
import { Pamphlet, ProgramOpener } from "./ProgramReader";
import { Reveal } from "./Reveal";

/** The mark on anything we show but do not own. */
function NotOurs({ children }: { children?: ReactNode }) {
  return (
    <span className="label inline-block border border-dashed border-blossom-ink px-2.5 py-1.5 leading-snug text-blossom-ink">
      Not in our collection
      {children && <span className="mt-1 block normal-case tracking-normal">{children}</span>}
    </span>
  );
}

export function Archive() {
  return (
    <section id="archive" className="relative bg-paper-deep/60 py-28 sm:py-36">
      <GalleryHeading
        kicker="The archive"
        title={
          <>
            Programs, photographs and film
          </>
        }
      >
        <p>
          Four printed programs to open and leaf through, the photographs and
          three films. Open anything to look closely.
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
              <div data-reveal>
                <ProgramOpener program={p} label={`Open the ${p.year} program and turn its pages`} className={`relative mx-auto w-full ${p.id === "1901" ? "max-w-[17rem]" : "max-w-sm"}`}>
                  <Pamphlet program={p} sizes="(min-width: 768px) 384px, 90vw" />
                  <span className="label mt-12 block text-center text-ink-soft transition-colors group-hover:text-blossom-ink">
                    {p.pages.length === 2 && p.pieces[0].leaves.length === 2 ? "Pick it up and turn it over" : "Open it and turn the pages"}
                  </span>
                </ProgramOpener>
              </div>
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
              {p.holder && (
                <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-4">
                  <NotOurs>Original at the {p.holder}</NotOurs>
                </p>
              )}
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
                    {h}
                  </li>
                ))}
              </ul>
              <div data-reveal style={{ "--i": 8 } as CSSProperties} className="mt-6 flex flex-wrap gap-2">
                {p.pages.map((pg, j) => (
                  <ProgramOpener
                    key={pg.src}
                    program={p}
                    scan={j}
                    label={`Open page ${j + 1} of the ${p.year} program`}
                    className="h-16 w-12 overflow-hidden border border-rule bg-paper-soft transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-blossom-deep"
                  >
                    <Image src={pg.src} width={pg.w} height={pg.h} alt="" sizes="48px" className="h-full w-full object-cover" />
                  </ProgramOpener>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Programs known from newspapers and libraries */}
      <div id="found-programs" data-stop className="mx-auto mt-28 max-w-7xl scroll-mt-20 px-5 sm:px-8">
        <Reveal>
          <h3 data-reveal className="display text-[clamp(2.1rem,4vw,3.3rem)]">Found, but not in our collection</h3>
          <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-4 max-w-2xl text-ink-soft">
            We do not have these programs. Most are known only because a newspaper printed them; one sheet belongs to
            another museum. If you have an original, we would love to see it.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            {FOUND_PROGRAMS.filter((f) => f.plates).map((f, i) => (
              <li key={f.year} id={`found-${f.year}`} data-reveal style={{ "--i": 2 + i } as CSSProperties} className="scroll-mt-28">
                <Zoomable plates={f.plates!} label={`View the ${f.year} program, which is not in our collection`} className="w-full">
                  <span className="block aspect-[3/4] overflow-hidden border border-dashed border-ink-faint/70 bg-paper p-2">
                    <Image
                      src={f.plates![0].src}
                      width={f.plates![0].w}
                      height={f.plates![0].h}
                      alt={f.plates![0].alt}
                      sizes="(min-width: 1024px) 290px, 45vw"
                      style={f.show === "middle" ? { objectPosition: "50% 56%" } : undefined}
                      className={`h-full w-full ${f.show === "whole" ? "object-contain" : "object-cover"} ${f.show === "bottom" ? "object-bottom" : f.show === "top" ? "object-top" : ""}`}
                    />
                  </span>
                </Zoomable>
                <p className="mt-3">
                  <NotOurs />
                </p>
                <p className="mt-3 font-display text-[1.25rem] leading-snug">
                  {f.year}: {f.title}
                </p>
                <p className="mt-1 text-[0.95rem] italic leading-snug text-ink-faint">{f.where}</p>
                <p className="mt-2 text-[0.98rem] leading-snug text-ink-soft">{f.note}</p>
                <a href={f.url} target="_blank" rel="noreferrer" data-ext className="mt-2 inline-block text-[0.92rem] underline decoration-blossom-deep underline-offset-4">
                  {f.linkLabel}
                </a>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-14 max-w-2xl text-ink-soft">
            Four more were printed in local papers. We know these from transcriptions and have not yet checked the pages
            ourselves, so there is no picture here.
          </p>
          <ul className="mt-5 border-t border-dashed border-ink-faint/70">
            {FOUND_PROGRAMS.filter((f) => !f.plates).map((f) => (
              <li
                key={f.year}
                id={`found-${f.year}`}
                data-reveal
                className="grid scroll-mt-28 items-baseline gap-x-6 gap-y-1 border-b border-dashed border-ink-faint/70 py-4 md:grid-cols-[4rem_1fr_1fr_auto]"
              >
                <span className="font-display text-[1.4rem] tabular-nums">{f.year}</span>
                <span>
                  <span className="font-display text-[1.12rem]">{f.title}</span>
                  <span className="block text-[0.95rem] text-ink-soft">{f.note}</span>
                </span>
                <span className="text-[0.95rem]">
                  <span className="italic text-ink-faint">{f.where}</span>
                  <a href={f.url} target="_blank" rel="noreferrer" data-ext className="block underline decoration-blossom-deep underline-offset-4">
                    {f.linkLabel}
                  </a>
                </span>
                <span className="mt-1 md:mt-0">
                  <NotOurs />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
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
                const paper = IN_PAPERS.includes(y);
                return (
                  <li
                    key={y}
                    className={`flex h-11 items-center justify-center text-[0.86rem] tabular-nums ${
                      held
                        ? "bg-ink text-paper"
                        : known || paper
                          ? "border border-ink bg-paper text-ink"
                          : "border border-dashed border-ink-faint/60 text-ink-faint"
                    }`}
                  >
                    {held ? (
                      <a href={`#program-${y}`} className="flex h-full w-full items-center justify-center">
                        {y}
                        <span className="sr-only">: in the archive</span>
                      </a>
                    ) : paper ? (
                      <a href={`#found-${y}`} className="flex h-full w-full items-center justify-center">
                        {y}
                        <span className="sr-only">: printed in a newspaper, original wanted</span>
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
              <span className="flex items-center gap-2"><span className="h-3 w-3 border border-ink bg-paper" /> Printed in a newspaper, original wanted</span>
              {Object.keys(ELSEWHERE).length > 0 && (
                <span className="flex items-center gap-2"><span className="h-3 w-3 border border-ink bg-paper" /> Known in a library</span>
              )}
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
        <p className="label mx-auto max-w-7xl px-5 text-blossom sm:px-8">Films</p>
        {FILMS.map((film, i) => (
          <Reveal
            key={film.id}
            id={`film-${film.id}`}
            stop={i > 0}
            className={`mx-auto grid max-w-7xl scroll-mt-20 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 ${i === 0 ? "mt-10" : "mt-24 sm:mt-32"}`}
          >
            <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2" : ""}`}>
              <h3 data-reveal style={{ "--i": 1 } as CSSProperties} className="display mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)]">
                {film.heading[0]} {film.heading[1]}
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
