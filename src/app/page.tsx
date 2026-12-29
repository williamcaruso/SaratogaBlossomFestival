import { Footer } from "@/components/Footer";
import { Landing } from "@/components/Landing";
import { PHOTOS } from "@/content/archive";
import { SHOWS } from "@/content/festival-scenes";
import { FESTIVALS } from "@/content/timeline";

/** The front door: the valley in 3D. Title and description come from the layout. The full record is at /museum. */

// The museum used to live at this address. Links people saved to a year, a program or a gallery still go to it.
const FORWARD = "var h=location.hash;if(h.length>1&&!/^#(main|top|oaks|fruit|idea|festival|houses|now|rooms)$/.test(h))location.replace('/museum'+location.search+h)";

const ROOMS = [
  ["/museum#timeline", "Year by year", "Every festival, with its sources", "/archive/photos/1919-chorus.jpg"],
  ["/museum#people", "The people", "Who ran it, sang and danced", "/archive/photos/1924-queen-court.jpg"],
  ["/museum#archive", "Photographs and films", "Programs, pictures and reels", "/archive/photos/1912-hill-corner.jpg"],
  ["/orchards", "The orchards", "Who grew what, and where", "/archive/photos/1923-valley-in-bloom.jpg"],
] as const;

export default function Home() {
  const years = FESTIVALS.filter((f) => SHOWS[f.year]).map((f) => {
    const p = f.photo ? PHOTOS.find((x) => x.id === f.photo) : undefined;
    return { year: f.year, title: f.title ?? "", date: f.date ?? "", photo: p ? { src: p.src, w: p.w, h: p.h, alt: p.alt } : null, off: f.status === "not-held" };
  });
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: FORWARD }} />
      <Landing years={years} rooms={ROOMS} />
      <Footer />
    </>
  );
}
