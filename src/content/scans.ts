import type { Plate } from "@/components/Lightbox";

/**
 * Our own copies of the pages we cite, so the evidence outlives the links.
 * All are public-domain publications, scanned by the Internet Archive.
 * Files live in public/archive/sources. Reference a key from a Source's `scan`.
 */
const S = "/archive/sources";

export const SCANS: Record<string, Plate[]> = {
  "billboard-1927-02-26": [
    { src: `${S}/billboard-1927-02-26.jpg`, w: 901, h: 474, alt: "Clipping of the festival item from The Billboard, February 26, 1927, page 86.", caption: "The Billboard, February 26, 1927, page 86: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/billboard-1927-02-26-page.jpg`, w: 1416, h: 2000, alt: "Full page scan of The Billboard, February 26, 1927, page 86.", caption: "The Billboard, February 26, 1927, page 86: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "billboard-1929-03-16": [
    { src: `${S}/billboard-1929-03-16.jpg`, w: 964, h: 575, alt: "Clipping of the festival item from The Billboard, March 16, 1929, page 69.", caption: "The Billboard, March 16, 1929, page 69: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/billboard-1929-03-16-page.jpg`, w: 1431, h: 2000, alt: "Full page scan of The Billboard, March 16, 1929, page 69.", caption: "The Billboard, March 16, 1929, page 69: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "billboard-1930-02-15": [
    { src: `${S}/billboard-1930-02-15.jpg`, w: 948, h: 759, alt: "Clipping of the festival item from The Billboard, February 15, 1930, page 68.", caption: "The Billboard, February 15, 1930, page 68: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/billboard-1930-02-15-page.jpg`, w: 1404, h: 2000, alt: "Full page scan of The Billboard, February 15, 1930, page 68.", caption: "The Billboard, February 15, 1930, page 68: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "occident-1900-03-14": [
    { src: `${S}/occident-1900-03-14.jpg`, w: 2200, h: 1186, alt: "Clipping of the festival item from The Occident, March 14, 1900.", caption: "The Occident, March 14, 1900: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/occident-1900-03-14-page.jpg`, w: 1407, h: 2000, alt: "Full page scan of The Occident, March 14, 1900.", caption: "The Occident, March 14, 1900: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1900-03-15": [
    { src: `${S}/pacific-1900-03-15.jpg`, w: 1048, h: 1592, alt: "Clipping of the festival item from The Pacific, March 15, 1900.", caption: "The Pacific, March 15, 1900: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-1900-03-15-page.jpg`, w: 1341, h: 2000, alt: "Full page scan of The Pacific, March 15, 1900.", caption: "The Pacific, March 15, 1900: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1904-03-03": [
    { src: `${S}/pacific-1904-03-03.jpg`, w: 1206, h: 1116, alt: "Clipping of the festival item from The Pacific, March 3, 1904.", caption: "The Pacific, March 3, 1904: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-1904-03-03-page.jpg`, w: 1410, h: 2000, alt: "Full page scan of The Pacific, March 3, 1904.", caption: "The Pacific, March 3, 1904: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1906-03-15": [
    { src: `${S}/pacific-1906-03-15-page.jpg`, w: 1438, h: 2000, alt: "Full page scan of The Pacific, March 15, 1906.", caption: "The Pacific, March 15, 1906: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1907-03-14": [
    { src: `${S}/pacific-1907-03-14.jpg`, w: 1238, h: 1484, alt: "Clipping of the festival item from The Pacific, March 14, 1907.", caption: "The Pacific, March 14, 1907: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-1907-03-14-page.jpg`, w: 1465, h: 2000, alt: "Full page scan of The Pacific, March 14, 1907.", caption: "The Pacific, March 14, 1907: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1907-04-18": [
    { src: `${S}/pacific-1907-04-18-page.jpg`, w: 1470, h: 2000, alt: "Full page scan of The Pacific, April 18, 1907.", caption: "The Pacific, April 18, 1907: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-1908-04-02": [
    { src: `${S}/pacific-1908-04-02.jpg`, w: 1193, h: 1173, alt: "Clipping of the festival item from The Pacific, April 2, 1908.", caption: "The Pacific, April 2, 1908: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-1908-04-02-page.jpg`, w: 1457, h: 2000, alt: "Full page scan of The Pacific, April 2, 1908.", caption: "The Pacific, April 2, 1908: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "tribune-1911-04-05": [
    { src: `${S}/tribune-1911-04-05.jpg`, w: 1357, h: 498, alt: "Clipping of the festival item from Oakland Tribune, April 5, 1911.", caption: "Oakland Tribune, April 5, 1911: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/tribune-1911-04-05-page.jpg`, w: 1550, h: 2000, alt: "Full page scan of Oakland Tribune, April 5, 1911.", caption: "Oakland Tribune, April 5, 1911: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "tribune-1913-03-29": [
    { src: `${S}/tribune-1913-03-29.jpg`, w: 514, h: 1166, alt: "Clipping of the festival item from Oakland Tribune, March 29, 1913.", caption: "Oakland Tribune, March 29, 1913: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/tribune-1913-03-29-page.jpg`, w: 1503, h: 2000, alt: "Full page scan of Oakland Tribune, March 29, 1913.", caption: "Oakland Tribune, March 29, 1913: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "tribune-1914-03-22": [
    { src: `${S}/tribune-1914-03-22.jpg`, w: 2200, h: 519, alt: "Clipping of the festival item from Oakland Tribune, March 22, 1914.", caption: "Oakland Tribune, March 22, 1914: the festival item.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/tribune-1914-03-22-page.jpg`, w: 1365, h: 2000, alt: "Full page scan of Oakland Tribune, March 22, 1914.", caption: "Oakland Tribune, March 22, 1914: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "overland-1912-05": [
    { src: `${S}/overland-1912-05-p1-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 1 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 1 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p2-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 2 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 2 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p3-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 3 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 3 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p4-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 4 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 4 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p5-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 5 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 5 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p6-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 6 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 6 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p7-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 7 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 7 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/overland-1912-05-p8-page.jpg`, w: 1355, h: 2000, alt: "Overland Monthly, May 1912: page 8 of 8 of Frank Willard Kimball's article “The Saratoga Blossom Festival.”", caption: "Overland Monthly, May 1912 — “The Saratoga Blossom Festival,” page 8 of 8.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
};
