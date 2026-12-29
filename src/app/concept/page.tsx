import type { Metadata } from "next";
import { Concept } from "@/components/Concept";
import { Footer } from "@/components/Footer";
import { PHOTOS } from "@/content/archive";
import { SHOWS } from "@/content/festival-scenes";
import { FESTIVALS } from "@/content/timeline";

/** A trial of a new front page. Not linked from the museum, and kept out of search engines. */
export const metadata: Metadata = {
  title: "The valley in blossom (a trial front page)",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

const ROOMS = [
  ["/#timeline", "Year by year", "Every festival, with its sources", "/archive/photos/1919-chorus.jpg"],
  ["/#people", "The people", "Who ran it, sang and danced", "/archive/photos/1924-queen-court.jpg"],
  ["/#archive", "Photographs and films", "Programs, pictures and reels", "/archive/photos/1912-hill-corner.jpg"],
  ["/orchards", "The orchards", "Who grew what, and where", "/archive/photos/1923-valley-in-bloom.jpg"],
] as const;

export default function ConceptPage() {
  const years = FESTIVALS.filter((f) => SHOWS[f.year]).map((f) => {
    const p = f.photo ? PHOTOS.find((x) => x.id === f.photo) : undefined;
    return { year: f.year, title: f.title ?? "", date: f.date ?? "", photo: p ? { src: p.src, w: p.w, h: p.h, alt: p.alt } : null, off: f.status === "not-held" };
  });
  return (
    <>
      <Concept years={years} rooms={ROOMS} />
      <Footer />
    </>
  );
}
