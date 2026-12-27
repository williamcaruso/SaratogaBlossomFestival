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

export default function Home() {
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
