import { Archive } from "@/components/Archive";
import { Footer } from "@/components/Footer";
import { KeyboardNav } from "@/components/KeyboardNav";
import { Masthead } from "@/components/Masthead";
import { MotionPrefs } from "@/components/MotionPrefs";
import { Opening } from "@/components/Opening";
import { Orchard } from "@/components/Orchard";
import { Origins } from "@/components/Origins";
import { People } from "@/components/People";
import { Timeline } from "@/components/Timeline";
import { Today } from "@/components/Today";

export default function Home() {
  return (
    <MotionPrefs>
      <Masthead />
      <main id="main" tabIndex={-1} className="outline-none">
        <Opening />
        <Origins />
        <Orchard />
        <Timeline />
        <People />
        <Archive />
        <Today />
      </main>
      <Footer />
      <KeyboardNav />
    </MotionPrefs>
  );
}
