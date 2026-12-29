import type { Metadata } from "next";
import { ShortFilm } from "@/components/ShortFilm";

/** A trial of a short film. Not in the sitemap, and kept out of search engines. */
export const metadata: Metadata = {
  title: "The Blossom Festival, a short film (trial)",
  robots: { index: false, follow: false },
};

export default function FilmPage() {
  return <ShortFilm />;
}
