import type { Metadata } from "next";
import { HeroBranch } from "@/components/HeroBranch";
import { MotionPrefs } from "@/components/MotionPrefs";
import { Petals } from "@/components/Petals";
import { StoryPlayer } from "@/components/StoryPlayer";

export const metadata: Metadata = {
  title: "The story in ten scenes",
  description:
    "A five-minute animated history of the Saratoga Blossom Festival, from the drought of 1899 to the Heritage Orchard today.",
  alternates: { canonical: "/story" },
};

export default function StoryPage() {
  return (
    <MotionPrefs>
      <StoryPlayer branch={<HeroBranch className="h-auto w-full" />} petals={<Petals count={14} seed={7} />} />
    </MotionPrefs>
  );
}
