import type { Metadata } from "next";
import { FilmPlayer } from "@/components/FilmPlayer";
import { PlateWall } from "@/components/OrchardGallery";
import { WORK, WORK_FILMS } from "@/content/orchard-media";

export const metadata: Metadata = {
  title: "From tree to tray: the work of the orchards",
  description: "Photographs and two films of picking, dipping, cutting, drying and packing fruit in the Santa Clara Valley.",
  alternates: { canonical: "/orchards/work" },
};

export default function WorkPage() {
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">From tree to tray</h1>
      <p className="mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        After the blossom came the work. Many of these pictures come from elsewhere in the
        valley or the state. Tap one to read where it was taken, if that is known.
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
        <section key={g.name} aria-label={g.name} className="mt-14">
          <h2 className="display text-[1.8rem] leading-tight">{g.name}</h2>
          <PlateWall plates={g.plates} />
        </section>
      ))}
    </>
  );
}
