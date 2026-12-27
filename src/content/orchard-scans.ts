import type { Plate } from "@/components/Lightbox";
import DATA from "./orchard-scans.json";

/** [path under /archive, width, height] */
type Img = [string, number, number];
export type OrchardScan = { clip?: Img; page: Img };

/** Our own copies of the pages the orchard registry cites, keyed by a source's `scan`. */
export const ORCHARD_SCANS = DATA as unknown as Record<string, OrchardScan>;

const holder = (url: string | null | undefined) =>
  !url
    ? "Saved copy"
    : url.includes("archive.org")
      ? "Scanned by the Internet Archive · saved copy"
      : url.includes("sjlibrary")
        ? "San José Public Library, California Room · saved copy"
        : url.includes("loc.gov")
          ? "Library of Congress · saved copy"
          : url.includes("stanford")
            ? "Stanford University Libraries · saved copy"
            : "Saved copy";

/** The plates to show for one citation: the passage first, then the page it was cut from. */
export function scanPlates(scan: OrchardScan, label: string, url?: string | null): Plate[] {
  const credit = holder(url);
  const img = (i: Img, what: string): Plate => ({
    src: `/archive/${i[0]}`,
    w: i[1],
    h: i[2],
    alt: `${what} from ${label}`,
    caption: `${label}: ${what.toLowerCase()}.`,
    credit,
  });
  return scan.clip ? [img(scan.clip, "The passage quoted"), img(scan.page, "The full page")] : [img(scan.page, "The full sheet")];
}
