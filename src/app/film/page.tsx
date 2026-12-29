import type { Metadata } from "next";
import { ShortFilm } from "@/components/ShortFilm";

export const metadata: Metadata = {
  title: "The Blossom Festival, a short film",
  description: "A short animated film about the Saratoga Blossom Festival, with words printed at the time. Drawn scenes and computer-made voices.",
  alternates: { canonical: "/film" },
};

export default function FilmPage() {
  return <ShortFilm />;
}
