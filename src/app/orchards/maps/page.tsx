import type { Metadata } from "next";
import { MapViewer } from "@/components/MapViewer";
import { MAPS } from "@/content/maps";

export const metadata: Metadata = {
  title: "Old maps and aerials of Saratoga",
  description: "Historic maps and aerial photographs of Saratoga, California, at full size.",
  alternates: { canonical: "/orchards/maps" },
};

export default function MapsPage() {
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">Old maps, up close</h1>
      <p className="mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        {MAPS.length} maps and aerial photographs at full size, for reading the names and the fine print.
      </p>
      <div className="mt-8" />
      <MapViewer maps={MAPS} />
    </>
  );
}
