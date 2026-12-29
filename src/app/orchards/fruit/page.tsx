import type { Metadata } from "next";
import { FruitWall, LabelWall, LocalFruit } from "@/components/OrchardGallery";
import type { OrchardEntry } from "@/components/OrchardRegistry";
import { FRUIT } from "@/content/orchard-media";
import ORCHARDS from "@/content/orchards.json";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Fruit and labels: what the blossom became",
  description: "The fruit Saratoga's orchards grew, in paintings made for the U.S. Department of Agriculture, and the box and can labels it was sold under.",
  alternates: { canonical: "/orchards/fruit" },
};

export default function FruitPage() {
  const entries = ORCHARDS as OrchardEntry[];
  const counts = Object.fromEntries(FRUIT.map((f) => [f.cat, entries.filter((e) => e.cats.includes(f.cat)).length]));
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">What the blossom became</h1>
      <p className="mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        The fruits our orchards grew, most of them painted for the U.S. Department of
        Agriculture. Few of the specimens came from this valley; each caption says where.
      </p>
      <FruitWall counts={counts} />
      <LocalFruit />
      <section aria-labelledby="labels" className="mt-24">
        <h2 id="labels" className="display scroll-mt-6 text-[clamp(1.9rem,4vw,3rem)]">
          On the box, on the can
        </h2>
        <p className="mt-4 max-w-xl text-ink-soft">
          Labels from San Jose, Cupertino and Los Gatos. We are still looking for one from a Saratoga packer.{" "}
          <a href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("A Saratoga fruit label")}`} className="text-blossom-ink underline underline-offset-2">
            Do you have one?
          </a>
        </p>
        <LabelWall />
      </section>
    </>
  );
}
