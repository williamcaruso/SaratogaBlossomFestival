import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InteractiveMap } from "@/components/InteractiveMap";
import { OrchardRegistry, type OrchardEntry } from "@/components/OrchardRegistry";
import { OVERLAYS } from "@/content/overlays";
import ORCHARDS from "@/content/orchards.json";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "The Orchard Map: who grew what, and where",
  description:
    "Historic maps and aerial photographs of Saratoga, California, and a registry of its orchards: the families who owned them and the fruit they grew.",
  alternates: { canonical: "/orchards" },
};

const FRUITS = ["prunes", "apricots", "cherries", "peaches", "pears", "apples", "plums", "grapes", "walnuts", "almonds", "olives"];

const M = "/archive/orchards/media/";
const DOORS = [
  ["/orchards/valley", "The valley in 3D", "Watch the orchards come and go", "/archive/valley/view-1920.jpg"],
  ["/orchards/fruit", "Fruit & labels", "What the blossom became", `${M}prune-imperiale-1897.jpg`],
  ["/orchards/work", "The work", "From tree to tray, with two films", `${M}work-cutting-shed.jpg`],
  ["/orchards/people", "The people", "Faces behind the names", "/archive/orchards/1922_portrait-warner-hutton_historyofsantacl00sawy-n527.jpg"],
  ["/orchards/maps", "Old maps", "Every sheet at full size", "/archive/maps/1914-mcmillan-sm.jpg"],
] as const;

export default function OrchardsPage() {
  const entries = ORCHARDS as OrchardEntry[];
  const landowners = entries.filter((e) => e.kind === "landowner").length;
  const fruits = FRUITS.filter((f) => entries.some((e) => e.cats.includes(f)));
  const mail = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent("For the orchard registry")}`;
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">Who grew what, and where</h1>
      <p className="mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        Tap a pink marker to meet an orchard, or tap any lot to see what stood there. Gold
        markers are landowners of 1914 whose crops we do not know.
      </p>
      <div className="mt-8">
        <InteractiveMap overlays={OVERLAYS} orchards={entries} />
      </div>
      <details className="mt-6 max-w-3xl text-[0.86rem] leading-snug text-ink-soft">
        <summary className="label cursor-pointer text-ink hover:text-blossom-ink">How the map was made, and credits</summary>
        <p className="mt-3">
          The government surveyors printed orchards as rows of green dots, so each of
          today&rsquo;s lots can be checked against their maps of 1953, 1961, 1968 and 1973.
        </p>
        <p className="mt-3">
          Lot lines: County of Santa Clara, public parcel data, 2026. Survey sections: U.S.
          Bureau of Land Management. Present-day imagery and the survey maps of 1895 to 1991:
          U.S. Geological Survey. Aerial photographs of 1939, 1948 and 1956: UC Santa Barbara
          Library, Special Research Collections. Sanborn map of 1918: Library of Congress. Lot
          lines are shown for comparison only and carry no owner information.
        </p>
      </details>

      <section aria-labelledby="registry" className="mt-20">
        <h2 id="registry" className="display scroll-mt-6 text-[clamp(1.9rem,4vw,3rem)]">
          Find an orchard
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          {entries.length - landowners} orchards and ranches, and {landowners} landowners of 1914. Tap a name to open it.
        </p>
        <div className="mt-8">
          <OrchardRegistry entries={entries} fruits={fruits} />
        </div>
        <details className="mt-8 max-w-2xl text-[0.95rem] leading-snug text-ink-soft">
          <summary className="label cursor-pointer text-ink hover:text-blossom-ink">Where this list comes from</summary>
          <p className="mt-3">
            Owners&rsquo; maps, Brainard&rsquo;s farm-by-farm tree counts, the county histories of 1888
            and 1922, the farm press and directories of the day, and the city&rsquo;s heritage
            inventory. Each entry shows the passages it rests on. Names and figures read off
            old maps may be misread.
          </p>
          <p className="mt-3">
            Entries marked &ldquo;Landowner&rdquo; come from the 1914 county map, which names owners but
            not crops. We list those whose ground was largely orchard on the 1953 survey.
          </p>
          <p className="mt-3">
            It is a beginning, not a census. The sources favour large ranches and families who
            paid for a biography, and the growers of the 1920s to 1950s are thinly covered.
          </p>
        </details>
      </section>

      <section aria-labelledby="add" className="mt-16 max-w-2xl border-t border-rule pt-10">
        <h2 id="add" className="display text-[clamp(1.6rem,3vw,2.2rem)]">
          Did your family have an orchard here?
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Tell us the name, the place and what it grew. A deed, a label, a photograph or a
          memory all help:{" "}
          <a href={mail} className="text-blossom-ink underline underline-offset-2">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </section>

      <nav aria-label="More about the orchards" className="mt-20">
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {DOORS.map(([href, name, line, src]) => (
            <li key={href} className="first:col-span-2 lg:first:col-span-1">
              <Link href={href} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden bg-paper-deep">
                  <Image src={src} fill alt="" sizes="(min-width: 1024px) 300px, 46vw" className="object-cover object-top transition-transform duration-700 ease-[var(--ease-bloom)] group-hover:scale-[1.04] motion-reduce:transition-none" />
                </span>
                <span className="display mt-3 block text-[1.3rem] leading-tight group-hover:text-blossom-ink">{name}</span>
                <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft">{line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
