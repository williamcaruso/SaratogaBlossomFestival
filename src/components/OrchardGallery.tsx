"use client";

import Image from "next/image";
import { DURACCIA, FRUIT, LABELS, SPORT, type MediaPlate } from "@/content/orchard-media";
import GROWERS from "@/content/growers.json";
import { Zoomable } from "./Lightbox";

const Credit = ({ p }: { p: MediaPlate }) => (
  <>
    {p.caption} <span className="text-ink-faint">{p.credit}.</span>
  </>
);

/** A portrait of each fruit, and the way to the orchards that grew it. */
export function FruitWall({ counts }: { counts: Record<string, number> }) {
  const plates = FRUIT.map((f) => f.plate);
  return (
    <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {FRUIT.map((f, i) => (
        <li key={f.cat} className="w-[68vw] shrink-0 snap-center sm:w-auto">
          <Zoomable plates={plates} start={i} label={`View larger: ${f.plate.title}`} className="w-full">
            <span className="block aspect-[3/4] overflow-hidden bg-[#f7efdc] shadow-[0_18px_44px_-28px_rgba(43,34,29,0.6)]">
              <Image
                src={f.plate.src}
                width={f.plate.w}
                height={f.plate.h}
                alt={f.plate.alt}
                sizes="(min-width: 1024px) 290px, (min-width: 640px) 31vw, 68vw"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-bloom)] group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </span>
          </Zoomable>
          <h3 className="display mt-4 text-[1.6rem] leading-none">{f.name}</h3>
          <p className="mt-2 text-[0.98rem] leading-snug text-ink-soft">{f.line}</p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("orchard:fruit", { detail: f.cat }))}
            className="label link mt-3 pb-0.5 text-left text-blossom-ink"
          >
            {counts[f.cat]} orchards grew them
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The two fruits with a Saratoga story of their own. */
export function LocalFruit() {
  const both = [DURACCIA, SPORT];
  return (
    <div className="mt-16 grid items-start gap-x-14 gap-y-12 lg:grid-cols-12">
      <figure className="lg:col-span-5">
        <Zoomable plates={both} start={0} label={`View larger: ${DURACCIA.title}`} className="w-full">
          <Image src={DURACCIA.src} width={DURACCIA.w} height={DURACCIA.h} alt={DURACCIA.alt} sizes="(min-width: 1024px) 500px, 92vw" className="h-auto w-full shadow-[0_24px_60px_-30px_rgba(43,34,29,0.6)]" />
        </Zoomable>
      </figure>
      <div className="lg:col-span-7 lg:pt-8">
        <h3 className="display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-tight">The cherry sent from El Quito</h3>
        <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
          For half a century the government paid artists to paint fruit that growers sent to
          Washington. One sheet names a grower on our own map: E. E. Goodrich, of the Quito
          olive farm near Saratoga Avenue. Goodrich grew this Italian cherry from cuttings
          sent from Lucca, and in July 1894 it sat for its portrait.
        </p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("orchard:open", { detail: "Quito Olive and Vine Farm (Quito Olive Farm)" }))}
          className="label link mt-4 pb-0.5 text-blossom-ink"
        >
          Read about the Quito farm
        </button>
        <p className="mt-4 max-w-xl text-[0.88rem] leading-snug text-ink-soft">
          <Credit p={DURACCIA} />
        </p>
        <figure className="mt-10 grid max-w-xl grid-cols-[7.5rem_1fr] gap-5 border-t border-rule pt-8 sm:grid-cols-[10rem_1fr]">
          <Zoomable plates={both} start={1} label={`View larger: ${SPORT.title}`} className="w-full">
            <Image src={SPORT.src} width={SPORT.w} height={SPORT.h} alt={SPORT.alt} sizes="160px" className="h-auto w-full" />
          </Zoomable>
          <figcaption className="text-[0.95rem] leading-snug text-ink-soft">
            <strong className="display mb-2 block text-[1.3rem] font-normal leading-tight text-ink">A prune that began near Saratoga</strong>
            <Credit p={SPORT} />
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/** The growers' faces. Each opens that family's entry in the registry. */
export function GrowerWall() {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 lg:grid-cols-6">
      {GROWERS.map((g) => (
        <li key={g.src} className={g.w > g.h ? "col-span-2" : undefined}>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("orchard:open", { detail: g.ranch }))}
            className="group block w-full text-left"
          >
            <span className={`block overflow-hidden bg-paper-deep ${g.w > g.h ? "aspect-[4/3]" : "aspect-[3/5]"}`}>
              <Image
                src={g.src}
                width={g.w}
                height={g.h}
                alt={`Portrait of ${g.name}`}
                sizes={g.w > g.h ? "(min-width: 1024px) 400px, 92vw" : "(min-width: 1024px) 195px, (min-width: 640px) 23vw, 45vw"}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </span>
            <span className="display mt-3 block text-[1.12rem] leading-tight group-hover:text-blossom-ink">{g.name}</span>
            <span className="mt-1 block text-[0.88rem] leading-snug text-ink-soft">{g.line}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Pictures at their own shapes, in columns. */
export function PlateWall({ plates, title: Title = "h3" }: { plates: MediaPlate[]; title?: "h3" | "h4" }) {
  return (
    <ul className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
      {plates.map((p, i) => (
        <li key={p.src} className="mb-9 break-inside-avoid">
          <Zoomable plates={plates} start={i} label={`View larger: ${p.title}`} className="w-full">
            <Image
              src={p.src}
              width={p.w}
              height={p.h}
              alt={p.alt}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
              className="h-auto w-full shadow-[0_18px_44px_-28px_rgba(43,34,29,0.6)] transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:-translate-y-1 motion-reduce:transition-none"
            />
          </Zoomable>
          <Title className="display mt-3 text-[1.25rem] leading-tight">{p.title}</Title>
          <p className="mt-1.5 text-[0.88rem] leading-snug text-ink-soft">
            <Credit p={p} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export const LabelWall = () => <PlateWall plates={LABELS} />;
