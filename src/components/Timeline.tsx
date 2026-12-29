import Image from "next/image";
import { SourceList } from "./SourceList";
import type { CSSProperties } from "react";
import { photo, program } from "@/content/archive";
import { AFTER, ERAS, FESTIVALS } from "@/content/timeline";
import type { Festival } from "@/content/types";
import { Blossom, LOOKS, type Species } from "./Blossom";
import { GalleryHeading } from "./GalleryHeading";
import { Zoomable } from "./Lightbox";
import { ProgramOpener } from "./ProgramReader";
import { Reveal } from "./Reveal";
import { MiniTimeline } from "./MiniTimeline";
import { TimelineRail } from "./TimelineRail";

const MARKERS: Species[] = ["prune", "apricot", "peach", "cherry", "almond"];

export function Timeline() {
  const held = FESTIVALS.filter((f) => f.status === "held").length;
  const first = FESTIVALS[0].year;
  const last = FESTIVALS[FESTIVALS.length - 1].year;
  const marks = FESTIVALS.map((f) => ({
    year: f.year,
    held: f.status === "held",
    eraStart: ERAS.some((e) => e.from === f.year),
  }));

  return (
    <section id="timeline" className="relative py-28 sm:py-36">
      <GalleryHeading
        kicker="Year by year"
        title={
          <>
            Every festival, {first}–{last}
          </>
        }
      >
        <p>
          One entry for each spring. Where the record is rich the entry runs
          long; where it is thin it says so. If you hold a program, a
          clipping or a family photograph, it belongs here.
        </p>
      </GalleryHeading>

      <Reveal className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <ul data-reveal className="flex flex-wrap gap-x-2 gap-y-2">
          {ERAS.map((e) => (
            <li key={e.id}>
              <a
                href={`#era-${e.id}`}
                className="label inline-block rounded-full border border-rule px-4 py-2 text-ink-soft transition-colors duration-300 hover:border-blossom-deep hover:bg-blush hover:text-ink"
              >
                {e.from}–{e.to}
              </a>
            </li>
          ))}
          <li className="label ml-auto self-center text-ink-faint">
            {FESTIVALS.length} springs · {held} festivals held
          </li>
        </ul>
      </Reveal>

      <div className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <div className="relative">
          <MiniTimeline marks={marks} />
          <TimelineRail>
            {ERAS.map((era) => (
              <div key={era.id} id={`era-${era.id}`} className="scroll-mt-28 xl:scroll-mt-20">
                <Reveal className="relative pb-10 pl-10 pt-14 md:pl-[calc(9rem+2.5rem+1.5rem)]">
                  <p data-reveal className="label text-blossom-ink">
                    {era.from}–{era.to}
                  </p>
                  <h3
                    data-reveal
                    style={{ "--i": 1 } as CSSProperties}
                    className="display mt-2 text-[clamp(1.9rem,3.6vw,2.8rem)]"
                  >
                    {era.title}
                  </h3>
                  <p
                    data-reveal
                    style={{ "--i": 2 } as CSSProperties}
                    className="mt-3 max-w-xl text-ink-soft"
                  >
                    {era.blurb}
                  </p>
                </Reveal>
                <ol>
                  {FESTIVALS.filter(
                    (f) => f.year >= era.from && f.year <= era.to,
                  ).map((f) => (
                    <Entry key={f.year} f={f} />
                  ))}
                </ol>
              </div>
            ))}
          </TimelineRail>
        </div>

        <Reveal className="mt-20 border-t border-rule pt-10">
          <p data-reveal className="label text-blossom-ink">
            Afterwards
          </p>
          <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {AFTER.map((a, i) => (
              <li
                key={a.year}
                data-reveal
                style={{ "--i": i + 1 } as CSSProperties}
              >
                <span className="display block text-[1.7rem] text-ink">
                  {a.year}
                </span>
                <span className="mt-1 block text-[0.98rem] leading-snug text-ink-soft">
                  {a.text}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Entry({ f }: { f: Festival }) {
  const isHeld = f.status !== "undocumented";
  const took = f.status === "held";
  const ph = f.photo ? photo(f.photo) : null;
  const more = (f.photos ?? []).map(photo);
  const set = ph ? [ph, ...more] : more;
  const pr = f.program ? program(f.program) : null;

  return (
    <Reveal
      as="li"
      id={`y${f.year}`}
      margin="0px 0px -20% 0px"
      className={`relative grid scroll-mt-28 xl:scroll-mt-24 grid-cols-[28px_minmax(0,1fr)] gap-x-3 md:grid-cols-[9rem_2.5rem_1fr] md:gap-x-0 ${
        isHeld ? "py-9" : "py-4"
      }`}
    >
      {/* Year */}
      <div className="col-start-2 md:col-start-1 md:row-start-1 md:pr-6 md:text-right">
        <span
          data-reveal
          aria-hidden={isHeld && !!f.title}
          className={`display block tabular-nums ${
            isHeld
              ? "text-[2.6rem] text-ink md:text-[3.1rem]"
              : "text-[1.5rem] text-ink-faint md:text-[1.7rem]"
          }`}
        >
          {f.year}
        </span>
      </div>

      {/* Marker on the rail */}
      <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
        {took ? (
          <svg
            viewBox="-16 -16 32 32"
            className="relative z-10 mt-2 h-7 w-7 md:mt-3 md:h-9 md:w-9"
            aria-hidden
          >
            <circle r="15" fill="var(--color-paper)" />
            <Blossom
              id={`tl${f.year}`}
              r={13}
              look={LOOKS[MARKERS[f.year % MARKERS.length]]}
              delay={0.1}
              sway={false}
              turn={(f.year * 37) % 72}
            />
          </svg>
        ) : (
          <span
            aria-hidden
            className={`relative z-10 mt-[0.7rem] block h-2.5 w-2.5 rounded-full border bg-paper md:mt-[0.85rem] ${
              f.status === "not-held"
                ? "border-ink-faint"
                : "border-dashed border-ink-faint"
            }`}
          />
        )}
      </div>

      {/* Content */}
      <div className="col-start-2 md:col-start-3 md:pl-6">
        {isHeld ? (
          <>
            <p
              data-reveal
              style={{ "--i": 1 } as CSSProperties}
              className="label pt-1 text-blossom-ink md:pt-4"
            >
              {[!took && "Not held", f.ordinal, f.date].filter(Boolean).join(" · ") ||
                "Festival held"}
            </p>
            {f.title && (
              <h4
                data-reveal
                style={{ "--i": 2 } as CSSProperties}
                className="display mt-2 text-[1.75rem] leading-tight"
              >
                <span className="sr-only">{f.year}: </span>
                {f.title}
              </h4>
            )}
            {f.body?.map((p, i) => (
              <p
                key={i}
                data-reveal
                style={{ "--i": 3 + i } as CSSProperties}
                className="mt-3 max-w-2xl text-[1.06rem] text-ink-soft"
              >
                {p}
              </p>
            ))}

            {f.facts && f.facts.length > 0 && (
              <dl
                data-reveal
                style={{ "--i": 5 } as CSSProperties}
                className="mt-5 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-4 sm:grid-cols-3"
              >
                {f.facts.map((x) => (
                  <div key={x.label}>
                    <dt className="label text-ink-faint">{x.label}</dt>
                    <dd className="mt-0.5 font-display text-[1.08rem] leading-snug">
                      {x.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {f.people && f.people.length > 0 && (
              <div
                data-reveal
                style={{ "--i": 6 } as CSSProperties}
                className="mt-5 max-w-2xl border-t border-rule pt-4"
              >
                <p className="label text-ink-faint">Who ran it</p>
                <ul className="mt-2 space-y-1 text-[1rem]">
                  {f.people.map((p) => (
                    <li key={p.role}>
                      <span className="italic text-ink-faint">{p.role}:</span>{" "}
                      {p.names}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {ph && (
              <figure className="mt-6 max-w-xl">
                <Zoomable plates={set} className="bleed-entry w-full">
                  <span
                    data-reveal="image"
                    style={{ "--i": 4 } as CSSProperties}
                    className="block overflow-hidden bg-paper-deep"
                  >
                    <Image
                      src={ph.src}
                      width={ph.w}
                      height={ph.h}
                      alt={ph.alt}
                      sizes="(min-width: 768px) 576px, 90vw"
                      className="photo h-auto w-full"
                    />
                  </span>
                </Zoomable>
                <figcaption
                  data-reveal
                  style={{ "--i": 6 } as CSSProperties}
                  className="mt-2 text-[0.92rem] leading-snug text-ink-faint"
                >
                  {ph.caption} <span>· {ph.credit}</span>
                </figcaption>
                {more.length > 0 && (
                  <div
                    data-reveal
                    style={{ "--i": 6 } as CSSProperties}
                    className="mt-3 grid grid-cols-4 gap-2"
                  >
                    {more.map((m, k) => (
                      <Zoomable
                        key={m.src}
                        plates={set}
                        start={k + 1}
                        className={m.w / m.h > 2.5 ? "bleed-entry col-span-4 w-full" : "w-full"}
                      >
                        <span
                          style={m.w / m.h > 2.5 ? { aspectRatio: `${m.w} / ${m.h}` } : undefined}
                          className={`block overflow-hidden bg-paper-deep ${m.w / m.h > 2.5 ? "" : "aspect-[4/3]"}`}
                        >
                          <Image
                            src={m.src}
                            width={m.w}
                            height={m.h}
                            alt={m.alt}
                            sizes={m.w / m.h > 2.5 ? "(min-width: 768px) 576px, 90vw" : "150px"}
                            className={`photo h-full w-full object-cover ${m.h / m.w > 1.8 ? "object-top" : ""}`}
                          />
                        </span>
                      </Zoomable>
                    ))}
                  </div>
                )}
              </figure>
            )}

            {pr && (
              <figure data-reveal style={{ "--i": 6 } as CSSProperties} className="mt-6 max-w-xl">
                <figcaption className="label text-ink-faint">
                  The printed program · {pr.pages.length} {pr.pages.length === 1 ? "page" : "pages"}
                </figcaption>
                <div className={`mt-3 grid gap-2 ${pr.pages.length > 2 ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-2"}`}>
                  {pr.pages.map((pg, k) => (
                    <ProgramOpener
                      key={pg.src}
                      program={pr}
                      scan={k}
                      label={`Open page ${k + 1} of the ${pr.year} program`}
                      className="w-full self-start"
                    >
                      <span className="block overflow-hidden bg-paper-deep">
                        <Image
                          src={pg.src}
                          width={pg.w}
                          height={pg.h}
                          alt={pg.alt}
                          sizes={pr.pages.length > 2 ? "(min-width: 768px) 140px, 30vw" : "(min-width: 768px) 284px, 45vw"}
                          className="h-auto w-full"
                        />
                      </span>
                    </ProgramOpener>
                  ))}
                </div>
              </figure>
            )}

            <div
              data-reveal
              style={{ "--i": 7 } as CSSProperties}
              className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {pr && (
                <a
                  href={`#program-${pr.id}`}
                  className="label link pb-0.5 text-ink"
                >
                  About the {pr.year} program
                </a>
              )}
              {f.film && (
                <a href={`#film-${f.year}`} className="label link pb-0.5 text-ink">
                  Watch the film
                </a>
              )}
            </div>
            <Sources f={f} />
          </>
        ) : (
          <div
            data-reveal
            style={{ "--i": 1 } as CSSProperties}
            className="pt-1 md:pt-2"
          >
            <p className="text-[1rem] text-ink-faint">
              <span className="label mr-3 text-ink-faint">
                No record
              </span>
              {f.title}
            </p>
            {f.body?.map((p, i) => (
              <p
                key={i}
                className="mt-1 max-w-2xl text-[0.98rem] text-ink-faint"
              >
                {p}
              </p>
            ))}
            <Sources f={f} />
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Sources({ f }: { f: Festival }) {
  if (!f.sources?.length) return null;
  return (
    <p className="mt-3 max-w-2xl text-[0.82rem] leading-snug text-ink-faint">
      <span className="label mr-2 !text-[0.68rem]">Source</span>
      <SourceList sources={f.sources} />
    </p>
  );
}
