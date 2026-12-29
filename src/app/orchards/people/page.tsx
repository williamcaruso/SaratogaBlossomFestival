import type { Metadata } from "next";
import { GrowerWall } from "@/components/OrchardGallery";

export const metadata: Metadata = {
  title: "The people behind the names: Saratoga's growers",
  description: "Portraits of Saratoga orchard families from the county histories of 1888 and 1922.",
  alternates: { canonical: "/orchards/people" },
};

export default function PeoplePage() {
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">The people behind the names</h1>
      <p className="mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        Growers and their families, from the county histories of 1888 and 1922. Those books
        printed families who could pay, so many who did the work are missing. Choose a face
        to read about the orchard.
      </p>
      <GrowerWall />
    </>
  );
}
