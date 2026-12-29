import type { Metadata } from "next";
import Link from "next/link";
import { FilmPlayer } from "@/components/FilmPlayer";
import { InteractiveMap } from "@/components/InteractiveMap";
import { MapViewer } from "@/components/MapViewer";
import { MotionPrefs } from "@/components/MotionPrefs";
import { FruitWall, GrowerWall, LabelWall, LocalFruit, PlateWall } from "@/components/OrchardGallery";
import { OrchardRegistry, type OrchardEntry } from "@/components/OrchardRegistry";
import { WORK, WORK_FILMS } from "@/content/orchard-media";
import { MAPS } from "@/content/maps";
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

export default function OrchardsPage() {
  const entries = ORCHARDS as OrchardEntry[];
  const landowners = entries.filter((e) => e.kind === "landowner").length;
  const fruits = FRUITS.filter((f) => entries.some((e) => e.cats.includes(f)));
  const counts = Object.fromEntries(FRUITS.map((f) => [f, entries.filter((e) => e.cats.includes(f)).length]));
  const mail = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent("For the orchard registry")}`;
  return (
    <MotionPrefs>
      <a href="#main" className="skip-link label">
        Skip to the maps
      </a>
      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-display text-[1.02rem] tracking-tight">
            Saratoga Blossom Festival
            <span className="ml-2 hidden text-ink-faint sm:inline">· Virtual Museum</span>
          </Link>
          <Link href="/" className="label link pb-0.5 text-ink">
            ← Back to the museum
          </Link>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-28 pt-16 outline-none sm:px-8 sm:pt-24">
        <p className="label text-blossom-ink">The Orchard Map</p>
        <h1 className="display mt-3 max-w-4xl text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02]">
          Who grew what, and where
        </h1>
        <p className="mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-ink-soft">
          The blossoms the festival celebrated belonged to somebody. These maps and aerial
          photographs show the orchards around Saratoga from the first plantings to the
          first subdivisions, and the registry below records what we can document so far
          about each one: the family, the acreage and the fruit.
        </p>
        <p className="label mt-6 text-ink-faint">
          {MAPS.length} maps and aerials · {entries.length - landowners} orchards and ranches · {landowners} landowners of 1914
        </p>

        <section aria-labelledby="then-now" className="mt-14">
          <h2 id="then-now" className="display text-[clamp(1.9rem,4vw,3rem)]">
            Then, over now
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Start with the ground itself. The government surveyors printed orchards as
            rows of green dots, so each of today&rsquo;s lots can be checked against their
            maps: which stood in an orchard in 1953, and which still did in 1961, 1968 and
            1973. Then lay any of {OVERLAYS.length} old maps, from {OVERLAYS[0].year} to {OVERLAYS[OVERLAYS.length - 1].year}, over
            the present day to see whose land it was. Tap a pink marker for what a named
            orchard grew, and follow it down to the registry for the sources. Gold markers are
            landowners of 1914 whose crops we do not know.
          </p>
          <div className="mt-8">
            <InteractiveMap overlays={OVERLAYS} orchards={entries} />
          </div>
          <p className="mt-3 max-w-3xl text-[0.86rem] leading-snug text-ink-faint">
            Lot lines: County of Santa Clara, public parcel data, 2026. Survey sections: U.S.
            Bureau of Land Management. Present-day imagery and the survey maps of 1895 to 1991: U.S. Geological Survey. Aerial photographs of 1939, 1948 and 1956: UC Santa Barbara Library, Special Research Collections. Sanborn map of 1918: Library of Congress. Lot lines
            are shown for comparison only and carry no owner information.
          </p>
        </section>

        <section aria-labelledby="fruit" className="mt-28">
          <h2 id="fruit" className="display text-[clamp(1.9rem,4vw,3rem)]">
            What the blossom became
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            The flowers were only the start. These are the fruits our orchards
            grew, most of them painted for the U.S. Department of Agriculture. Few of the
            specimens came from this valley, so each caption says where its fruit was grown.
          </p>
          <FruitWall counts={counts} />
          <LocalFruit />
        </section>

        <section aria-labelledby="work" className="mt-28">
          <h2 id="work" className="display text-[clamp(1.9rem,4vw,3rem)]">
            From tree to tray
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            After the blossom came the work: watering, picking, dipping, cutting, drying and
            packing. Many of these pictures come from elsewhere in the valley, or from California
            growers at large, and each caption says what is known about the place. The pickers and
            cutters were seldom named. If your family did this work in Saratoga,{" "}
            <a href={mail} className="text-blossom-ink underline underline-offset-2">
              we would love to hear from you
            </a>
            .
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {WORK_FILMS.map((f) => (
              <figure key={f.src}>
                <FilmPlayer src={f.src} poster={f.poster} title={f.title} />
                <figcaption className="mt-3 text-[0.92rem] leading-snug text-ink-soft">
                  {f.note} <span className="block pt-1 text-[0.82rem]">{f.credit}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          {WORK.map((g) => (
            <div key={g.name} className="mt-14">
              <h3 className="label text-blossom-ink">{g.name}</h3>
              <PlateWall plates={g.plates} title="h4" />
            </div>
          ))}
        </section>

        <section aria-labelledby="labels" className="mt-28">
          <h2 id="labels" className="display text-[clamp(1.9rem,4vw,3rem)]">
            On the box, on the can
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            The valley&rsquo;s fruit went out into the world under paper labels bright enough to
            stop a shopper. These are from San Jose, Cupertino and Los Gatos. We have not yet found one
            we can show from a Saratoga packer.{" "}
            <a href={mail} className="text-blossom-ink underline underline-offset-2">
              If you have one, please tell us
            </a>
            .
          </p>
          <LabelWall />
        </section>

        <section aria-labelledby="growers" className="mt-28">
          <h2 id="growers" className="display text-[clamp(1.9rem,4vw,3rem)]">
            The people behind the names
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Growers and family members, signatures included, as they appeared in the county
            histories of 1888 and 1922. Those books printed the families who could pay, so many
            who picked, cut and dried the fruit are missing here. Choose a face to read about the
            orchard.
          </p>
          <GrowerWall />
        </section>

        <section aria-labelledby="maps" className="mt-24">
          <h2 id="maps" className="display text-[clamp(1.9rem,4vw,3rem)]">
            All ten maps and aerials
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Ten of the sheets on their own, at full size, for reading the names and the
            fine print.
          </p>
          <div className="mt-8" />
          <MapViewer maps={MAPS} />
        </section>

        <section aria-labelledby="registry" className="mt-24">
          <h2 id="registry" className="display text-[clamp(1.9rem,4vw,3rem)]">
            The orchard registry
          </h2>
          <div className="mt-4 max-w-2xl space-y-4 text-ink-soft">
            <p>
              Each entry is drawn from a source you can check: the owners&rsquo; maps above,
              Brainard&rsquo;s farm-by-farm tree counts, the county histories of 1888 and 1922,
              the farm press and directories of the day, and the city&rsquo;s heritage
              inventory. Open an entry to read the passages it rests on, or press
              &ldquo;Show on the map&rdquo; to see where it stood.
            </p>
            <p>
              {landowners} entries are marked &ldquo;Landowner&rdquo;. They come from the 1914 county
              map, which names owners but not crops. We list those whose ground was largely
              orchard on the 1953 government survey, and we would like to know what they grew.
            </p>
            <p>
              It is a beginning, not a census. The sources favour the large ranches and the
              families who paid for a biography; many small family orchards left fainter
              traces, and the growers of the 1920s to 1950s are still thinly covered. Names
              and figures read off the maps and the hand-set atlas pages are as we read them
              and may be misread.
            </p>
          </div>
          <div className="mt-10">
            <OrchardRegistry entries={entries} fruits={fruits} />
          </div>
        </section>

        <section aria-labelledby="add" className="mt-24 max-w-2xl border-t border-rule pt-10">
          <h2 id="add" className="display text-[clamp(1.6rem,3vw,2.2rem)]">
            Did your family have an orchard here?
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Tell us the family name, roughly where the orchard was, what it grew and in
            which years. A deed, a fruit-box label, a photograph or a memory all help. Write to{" "}
            <a href={mail} className="text-blossom-ink underline underline-offset-2">
              {SITE.contactEmail}
            </a>{" "}
            and we will add it, with credit.
          </p>
        </section>
      </main>
    </MotionPrefs>
  );
}
