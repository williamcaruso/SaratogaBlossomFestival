import Image from "next/image";
import { Zoomable } from "./Lightbox";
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
        kicker="Cast of characters"
        title={
          <>
            The people who ran it
          </>
        }
      >
        <p>
          A minister with a nickname, a senator with a villa, a hall-keeper, a
          schoolteacher, a Welsh tenor and, in the printed committee lists, most of
          the village.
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
            The committees, name by name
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

function Card({ p, i }: { p: Person; i: number }) {
  return (
    <Reveal as="article" className="group flex gap-5" margin="0px 0px -10% 0px">
      <div>
        {p.portrait && (
          <Zoomable plates={[p.portrait]} label={`View the photograph of ${p.name}`} className="mb-4 w-28">
            <span data-reveal="image" className="block aspect-[4/5] overflow-hidden bg-paper-deep">
              <Image
                src={p.portrait.src}
                width={p.portrait.w}
                height={p.portrait.h}
                alt={p.portrait.alt}
                sizes="112px"
                className="h-full w-full object-cover object-top"
              />
            </span>
          </Zoomable>
        )}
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
