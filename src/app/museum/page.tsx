import type { Metadata } from "next";
import { Archive } from "@/components/Archive";
import { Footer } from "@/components/Footer";
import { MotionPrefs } from "@/components/MotionPrefs";
import { RestOffscreen } from "@/components/RestOffscreen";
import { KeyboardNav } from "@/components/KeyboardNav";
import { Hero } from "@/components/Hero";
import { HeroBranch } from "@/components/HeroBranch";
import { Nav } from "@/components/Nav";
import { Orchard } from "@/components/Orchard";
import { Origins } from "@/components/Origins";
import { People } from "@/components/People";
import { Petals } from "@/components/Petals";
import { Timeline } from "@/components/Timeline";
import { Today } from "@/components/Today";

/** The museum itself: the full record, for visitors who want to read. The front door is the 3D valley at "/". */
export const metadata: Metadata = {
  title: "The Museum: The Saratoga Blossom Festival, year by year",
  description: "The record of the Saratoga Blossom Festival, 1900 to 1941: every festival year by year, the people who ran it, and its original programs, photographs and films.",
  alternates: { canonical: "/museum" },
};

export default function MuseumPage() {
  return (
    <MotionPrefs>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero branch={<HeroBranch className="h-auto w-full" />} petals={<Petals count={18} seed={3} />} />
        <Origins />
        <Orchard />
        <Timeline />
        <People />
        <Archive />
        <Today />
      </main>
      <Footer />
      <KeyboardNav />
      <RestOffscreen />
    </MotionPrefs>
  );
}
