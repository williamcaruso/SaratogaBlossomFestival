import type { Plate } from "@/components/Lightbox";

/**
 * Our own copies of the pages we cite, so the evidence outlives the links.
 * Newspapers, magazines and books of 1900–1941, scanned by the Internet Archive.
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
  "annualreports1918ober": [
    { src: `${S}/annualreports1918ober.jpg`, w: 1870, h: 885, alt: "Clipping of the passage we cite from Oberlin necrology, 1918–19.", caption: "Oberlin necrology, 1918–19: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/annualreports1918ober-page.jpg`, w: 1266, h: 2000, alt: "Full page scan from Oberlin necrology, 1918–19.", caption: "Oberlin necrology, 1918–19: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000027": [
    { src: `${S}/cacblm-000027.jpg`, w: 671, h: 247, alt: "Clipping of the passage we cite from Campbell Visitor, Apr. 6, 1904.", caption: "Campbell Visitor, Apr. 6, 1904: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000027-page.jpg`, w: 1532, h: 2000, alt: "Full page scan from Campbell Visitor, Apr. 6, 1904.", caption: "Campbell Visitor, Apr. 6, 1904: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000273": [
    { src: `${S}/cacblm-000273.jpg`, w: 578, h: 156, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 24, 1911.", caption: "Campbell Interurban Press, Mar. 24, 1911: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000273-page.jpg`, w: 1415, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 24, 1911.", caption: "Campbell Interurban Press, Mar. 24, 1911: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000275": [
    { src: `${S}/cacblm-000275.jpg`, w: 2000, h: 635, alt: "Clipping of the passage we cite from Campbell Interurban Press, Apr. 7, 1911.", caption: "Campbell Interurban Press, Apr. 7, 1911: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000275-page.jpg`, w: 1408, h: 2000, alt: "Full page scan from Campbell Interurban Press, Apr. 7, 1911.", caption: "Campbell Interurban Press, Apr. 7, 1911: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000463": [
    { src: `${S}/cacblm-000463.jpg`, w: 1232, h: 750, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 3, 1916.", caption: "Campbell Interurban Press, Mar. 3, 1916: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000463-page.jpg`, w: 1400, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 3, 1916.", caption: "Campbell Interurban Press, Mar. 3, 1916: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000519": [
    { src: `${S}/cacblm-000519.jpg`, w: 2000, h: 653, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 16 & 30, 1917.", caption: "Campbell Interurban Press, Mar. 16 & 30, 1917: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000519-page.jpg`, w: 1397, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 16 & 30, 1917.", caption: "Campbell Interurban Press, Mar. 16 & 30, 1917: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000701": [
    { src: `${S}/cacblm-000701.jpg`, w: 587, h: 328, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 30, 1923.", caption: "Campbell Interurban Press, Mar. 30, 1923: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000701-page.jpg`, w: 1382, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 30, 1923.", caption: "Campbell Interurban Press, Mar. 30, 1923: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000750": [
    { src: `${S}/cacblm-000750.jpg`, w: 1134, h: 1069, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 7, 1924.", caption: "Campbell Interurban Press, Mar. 7, 1924: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000750-page.jpg`, w: 1376, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 7, 1924.", caption: "Campbell Interurban Press, Mar. 7, 1924: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000804": [
    { src: `${S}/cacblm-000804.jpg`, w: 2000, h: 506, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 20, 1925.", caption: "Campbell Interurban Press, Mar. 20, 1925: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000804-page.jpg`, w: 1380, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 20, 1925.", caption: "Campbell Interurban Press, Mar. 20, 1925: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000894": [
    { src: `${S}/cacblm-000894.jpg`, w: 1210, h: 1127, alt: "Clipping of the passage we cite from Campbell Interurban Press, Apr. 1, 1927.", caption: "Campbell Interurban Press, Apr. 1, 1927: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000894-page.jpg`, w: 1393, h: 2000, alt: "Full page scan from Campbell Interurban Press, Apr. 1, 1927.", caption: "Campbell Interurban Press, Apr. 1, 1927: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000939": [
    { src: `${S}/cacblm-000939.jpg`, w: 657, h: 1100, alt: "Clipping of the passage we cite from Campbell Interurban Press, Feb. 10, 1928.", caption: "Campbell Interurban Press, Feb. 10, 1928: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000939-page.jpg`, w: 1379, h: 2000, alt: "Full page scan from Campbell Interurban Press, Feb. 10, 1928.", caption: "Campbell Interurban Press, Feb. 10, 1928: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000943": [
    { src: `${S}/cacblm-000943.jpg`, w: 1135, h: 237, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 9, 1928.", caption: "Campbell Interurban Press, Mar. 9, 1928: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000943-page.jpg`, w: 1373, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 9, 1928.", caption: "Campbell Interurban Press, Mar. 9, 1928: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-000945": [
    { src: `${S}/cacblm-000945.jpg`, w: 630, h: 1465, alt: "Clipping of the passage we cite from Campbell Interurban Press, Mar. 23, 1928.", caption: "Campbell Interurban Press, Mar. 23, 1928: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-000945-page.jpg`, w: 1362, h: 2000, alt: "Full page scan from Campbell Interurban Press, Mar. 23, 1928.", caption: "Campbell Interurban Press, Mar. 23, 1928: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-001151": [
    { src: `${S}/cacblm-001151.jpg`, w: 1110, h: 627, alt: "Clipping of the passage we cite from Campbell Press, Mar. 22, 1932.", caption: "Campbell Press, Mar. 22, 1932: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-001151-page.jpg`, w: 1397, h: 2000, alt: "Full page scan from Campbell Press, Mar. 22, 1932.", caption: "Campbell Press, Mar. 22, 1932: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-001205": [
    { src: `${S}/cacblm-001205.jpg`, w: 634, h: 309, alt: "Clipping of the passage we cite from Campbell Press, Apr. 5, 1933.", caption: "Campbell Press, Apr. 5, 1933: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-001205-page.jpg`, w: 1362, h: 2000, alt: "Full page scan from Campbell Press, Apr. 5, 1933.", caption: "Campbell Press, Apr. 5, 1933: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-001357": [
    { src: `${S}/cacblm-001357.jpg`, w: 549, h: 1580, alt: "Clipping of the passage we cite from Campbell Press, Mar. 12, 1936.", caption: "Campbell Press, Mar. 12, 1936: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-001357-page.jpg`, w: 1316, h: 2000, alt: "Full page scan from Campbell Press, Mar. 12, 1936.", caption: "Campbell Press, Mar. 12, 1936: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-001414": [
    { src: `${S}/cacblm-001414.jpg`, w: 1099, h: 994, alt: "Clipping of the passage we cite from Campbell Press, Apr. 15, 1937.", caption: "Campbell Press, Apr. 15, 1937: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-001414-page.jpg`, w: 1270, h: 2000, alt: "Full page scan from Campbell Press, Apr. 15, 1937.", caption: "Campbell Press, Apr. 15, 1937: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cacblm-001514": [
    { src: `${S}/cacblm-001514.jpg`, w: 1099, h: 1013, alt: "Clipping of the passage we cite from Campbell Press, 1939.", caption: "Campbell Press, 1939: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cacblm-001514-page.jpg`, w: 1274, h: 2000, alt: "Full page scan from Campbell Press, 1939.", caption: "Campbell Press, 1939: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cafrwtm-000222": [
    { src: `${S}/cafrwtm-000222.jpg`, w: 1532, h: 1699, alt: "Clipping of the passage we cite from Township Register, Mar. 4, 1916.", caption: "Township Register, Mar. 4, 1916: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cafrwtm-000222-page.jpg`, w: 2000, h: 1472, alt: "Full page scan from Township Register, Mar. 4, 1916.", caption: "Township Register, Mar. 4, 1916: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cdc-001920": [
    { src: `${S}/cdc-001920.jpg`, w: 2000, h: 420, alt: "Clipping of the passage we cite from Times Gazette, Apr. 12, 1940.", caption: "Times Gazette, Apr. 12, 1940: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cdc-001920-page.jpg`, w: 1623, h: 2000, alt: "Full page scan from Times Gazette, Apr. 12, 1940.", caption: "Times Gazette, Apr. 12, 1940: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "classmates-yearbook-6207-1934-los-gatos-high-school": [
    { src: `${S}/classmates-yearbook-6207-1934-los-gatos-high-school.jpg`, w: 797, h: 156, alt: "Clipping of the passage we cite from Los Gatos High School yearbook, 1934.", caption: "Los Gatos High School yearbook, 1934: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/classmates-yearbook-6207-1934-los-gatos-high-school-page.jpg`, w: 1393, h: 2000, alt: "Full page scan from Los Gatos High School yearbook, 1934.", caption: "Los Gatos High School yearbook, 1934: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cmen-000075": [
    { src: `${S}/cmen-000075.jpg`, w: 365, h: 2000, alt: "Clipping of the passage we cite from Menlo Park Recorder, Mar. 26, 1926.", caption: "Menlo Park Recorder, Mar. 26, 1926: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cmen-000075-page.jpg`, w: 1514, h: 2000, alt: "Full page scan from Menlo Park Recorder, Mar. 26, 1926.", caption: "Menlo Park Recorder, Mar. 26, 1926: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cmen-000127": [
    { src: `${S}/cmen-000127.jpg`, w: 452, h: 2000, alt: "Clipping of the passage we cite from Menlo Park Recorder, Mar. 25, 1927.", caption: "Menlo Park Recorder, Mar. 25, 1927: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cmen-000127-page.jpg`, w: 1435, h: 2000, alt: "Full page scan from Menlo Park Recorder, Mar. 25, 1927.", caption: "Menlo Park Recorder, Mar. 25, 1927: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cmen-000506": [
    { src: `${S}/cmen-000506.jpg`, w: 1481, h: 1281, alt: "Clipping of the passage we cite from Menlo Park Recorder, Mar. 22, 1935.", caption: "Menlo Park Recorder, Mar. 22, 1935: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cmen-000506-page.jpg`, w: 1406, h: 2000, alt: "Full page scan from Menlo Park Recorder, Mar. 22, 1935.", caption: "Menlo Park Recorder, Mar. 22, 1935: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cric-007393": [
    { src: `${S}/cric-007393.jpg`, w: 1474, h: 728, alt: "Clipping of the passage we cite from Richmond Terminal, Mar. 9, 1917.", caption: "Richmond Terminal, Mar. 9, 1917: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cric-007393-page.jpg`, w: 1604, h: 2000, alt: "Full page scan from Richmond Terminal, Mar. 9, 1917.", caption: "Richmond Terminal, Mar. 9, 1917: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "cric-007564": [
    { src: `${S}/cric-007564.jpg`, w: 642, h: 2000, alt: "Clipping of the passage we cite from Richmond Terminal, Mar. 25, 1921.", caption: "Richmond Terminal, Mar. 25, 1921: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/cric-007564-page.jpg`, w: 1643, h: 2000, alt: "Full page scan from Richmond Terminal, Mar. 25, 1921.", caption: "Richmond Terminal, Mar. 25, 1921: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "historyofsantacl00sawy": [
    { src: `${S}/historyofsantacl00sawy.jpg`, w: 948, h: 1086, alt: "Clipping of the passage we cite from Sawyer, History of Santa Clara County (1922).", caption: "Sawyer, History of Santa Clara County (1922): the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/historyofsantacl00sawy-page.jpg`, w: 1363, h: 2000, alt: "Full page scan from Sawyer, History of Santa Clara County (1922).", caption: "Sawyer, History of Santa Clara County (1922): the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1903-04-01": [
    { src: `${S}/oakland-tribune-1903-04-01.jpg`, w: 480, h: 277, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 1, 1903.", caption: "Oakland Tribune, Apr. 1, 1903: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1903-04-01-page.jpg`, w: 1545, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 1, 1903.", caption: "Oakland Tribune, Apr. 1, 1903: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1903-04-04": [
    { src: `${S}/oakland-tribune-1903-04-04.jpg`, w: 477, h: 342, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 4, 1903.", caption: "Oakland Tribune, Apr. 4, 1903: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1903-04-04-page.jpg`, w: 1547, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 4, 1903.", caption: "Oakland Tribune, Apr. 4, 1903: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1904-04-05": [
    { src: `${S}/oakland-tribune-1904-04-05.jpg`, w: 468, h: 317, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 5, 1904.", caption: "Oakland Tribune, Apr. 5, 1904: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1904-04-05-page.jpg`, w: 1584, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 5, 1904.", caption: "Oakland Tribune, Apr. 5, 1904: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1905-03-17": [
    { src: `${S}/oakland-tribune-1905-03-17.jpg`, w: 456, h: 516, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 17, 1905.", caption: "Oakland Tribune, Mar. 17, 1905: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1905-03-17-page.jpg`, w: 1473, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 17, 1905.", caption: "Oakland Tribune, Mar. 17, 1905: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1909-03-20": [
    { src: `${S}/oakland-tribune-1909-03-20.jpg`, w: 498, h: 394, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 20, 1909.", caption: "Oakland Tribune, Mar. 20, 1909: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1909-03-20-page.jpg`, w: 1619, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 20, 1909.", caption: "Oakland Tribune, Mar. 20, 1909: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1910-03-27": [
    { src: `${S}/oakland-tribune-1910-03-27.jpg`, w: 464, h: 415, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 27, 1910.", caption: "Oakland Tribune, Mar. 27, 1910: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1910-03-27-page.jpg`, w: 1467, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 27, 1910.", caption: "Oakland Tribune, Mar. 27, 1910: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1915-03-23": [
    { src: `${S}/oakland-tribune-1915-03-23.jpg`, w: 501, h: 286, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 23, 1915.", caption: "Oakland Tribune, Mar. 23, 1915: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1915-03-23-page.jpg`, w: 1394, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 23, 1915.", caption: "Oakland Tribune, Mar. 23, 1915: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1915-03-28": [
    { src: `${S}/oakland-tribune-1915-03-28.jpg`, w: 501, h: 472, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 28, 1915.", caption: "Oakland Tribune, Mar. 28, 1915: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1915-03-28-page.jpg`, w: 1387, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 28, 1915.", caption: "Oakland Tribune, Mar. 28, 1915: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1916-03-18": [
    { src: `${S}/oakland-tribune-1916-03-18.jpg`, w: 735, h: 426, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 18, 1916.", caption: "Oakland Tribune, Mar. 18, 1916: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1916-03-18-page.jpg`, w: 1410, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 18, 1916.", caption: "Oakland Tribune, Mar. 18, 1916: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1917-03-25": [
    { src: `${S}/oakland-tribune-1917-03-25.jpg`, w: 858, h: 1289, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 24 & 25, 1917.", caption: "Oakland Tribune, Mar. 24 & 25, 1917: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1917-03-25-page.jpg`, w: 1571, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 24 & 25, 1917.", caption: "Oakland Tribune, Mar. 24 & 25, 1917: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1918-04-06": [
    { src: `${S}/oakland-tribune-1918-04-06.jpg`, w: 516, h: 127, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 6, 1918.", caption: "Oakland Tribune, Apr. 6, 1918: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1918-04-06-page.jpg`, w: 1389, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 6, 1918.", caption: "Oakland Tribune, Apr. 6, 1918: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1918-04-07": [
    { src: `${S}/oakland-tribune-1918-04-07.jpg`, w: 529, h: 807, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 7, 1918.", caption: "Oakland Tribune, Apr. 7, 1918: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1918-04-07-page.jpg`, w: 1398, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 7, 1918.", caption: "Oakland Tribune, Apr. 7, 1918: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1920-03-28": [
    { src: `${S}/oakland-tribune-1920-03-28.jpg`, w: 485, h: 1707, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 28, 1920.", caption: "Oakland Tribune, Mar. 28, 1920: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1920-03-28-page.jpg`, w: 1529, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 28, 1920.", caption: "Oakland Tribune, Mar. 28, 1920: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1921-03-20": [
    { src: `${S}/oakland-tribune-1921-03-20.jpg`, w: 501, h: 911, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 20, 1921.", caption: "Oakland Tribune, Mar. 20, 1921: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1921-03-20-page.jpg`, w: 1535, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 20, 1921.", caption: "Oakland Tribune, Mar. 20, 1921: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1922-04-03": [
    { src: `${S}/oakland-tribune-1922-04-03.jpg`, w: 588, h: 2000, alt: "Clipping of the passage we cite from Oakland Tribune, Apr. 3, 1922.", caption: "Oakland Tribune, Apr. 3, 1922: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1922-04-03-page.jpg`, w: 1552, h: 2000, alt: "Full page scan from Oakland Tribune, Apr. 3, 1922.", caption: "Oakland Tribune, Apr. 3, 1922: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1923-03-24": [
    { src: `${S}/oakland-tribune-1923-03-24.jpg`, w: 902, h: 350, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 24, 1923.", caption: "Oakland Tribune, Mar. 24, 1923: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1923-03-24-page.jpg`, w: 1405, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 24, 1923.", caption: "Oakland Tribune, Mar. 24, 1923: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1924-02-17": [
    { src: `${S}/oakland-tribune-1924-02-17.jpg`, w: 528, h: 1249, alt: "Clipping of the passage we cite from Oakland Tribune, Feb. 17, 1924.", caption: "Oakland Tribune, Feb. 17, 1924: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1924-02-17-page.jpg`, w: 1503, h: 2000, alt: "Full page scan from Oakland Tribune, Feb. 17, 1924.", caption: "Oakland Tribune, Feb. 17, 1924: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "oakland-tribune-1924-03-22": [
    { src: `${S}/oakland-tribune-1924-03-22.jpg`, w: 703, h: 1073, alt: "Clipping of the passage we cite from Oakland Tribune, Mar. 22, 1924.", caption: "Oakland Tribune, Mar. 22, 1924: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/oakland-tribune-1924-03-22-page.jpg`, w: 1473, h: 2000, alt: "Full page scan from Oakland Tribune, Mar. 22, 1924.", caption: "Oakland Tribune, Mar. 22, 1924: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1904-04-14-54-15": [
    { src: `${S}/pacific-san-francisco-1904-04-14-54-15.jpg`, w: 1183, h: 2000, alt: "Clipping of the passage we cite from The Pacific, Apr. 14, 1904.", caption: "The Pacific, Apr. 14, 1904: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1904-04-14-54-15-page.jpg`, w: 1424, h: 2000, alt: "Full page scan from The Pacific, Apr. 14, 1904.", caption: "The Pacific, Apr. 14, 1904: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1905-03-23-55-12": [
    { src: `${S}/pacific-san-francisco-1905-03-23-55-12.jpg`, w: 1220, h: 1825, alt: "Clipping of the passage we cite from The Pacific, Mar. 23, 1905.", caption: "The Pacific, Mar. 23, 1905: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1905-03-23-55-12-page.jpg`, w: 1451, h: 2000, alt: "Full page scan from The Pacific, Mar. 23, 1905.", caption: "The Pacific, Mar. 23, 1905: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1910-03-24-60-12": [
    { src: `${S}/pacific-san-francisco-1910-03-24-60-12.jpg`, w: 1180, h: 569, alt: "Clipping of the passage we cite from The Pacific, Mar. 24, 1910.", caption: "The Pacific, Mar. 24, 1910: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1910-03-24-60-12-page.jpg`, w: 1455, h: 2000, alt: "Full page scan from The Pacific, Mar. 24, 1910.", caption: "The Pacific, Mar. 24, 1910: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1911-03-29-61-13": [
    { src: `${S}/pacific-san-francisco-1911-03-29-61-13.jpg`, w: 1189, h: 1044, alt: "Clipping of the passage we cite from The Pacific, Mar. 29, 1911.", caption: "The Pacific, Mar. 29, 1911: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1911-03-29-61-13-page.jpg`, w: 1487, h: 2000, alt: "Full page scan from The Pacific, Mar. 29, 1911.", caption: "The Pacific, Mar. 29, 1911: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1916-03-23-66-12": [
    { src: `${S}/pacific-san-francisco-1916-03-23-66-12.jpg`, w: 1319, h: 677, alt: "Clipping of the passage we cite from The Pacific, Mar. 23, 1916.", caption: "The Pacific, Mar. 23, 1916: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1916-03-23-66-12-page.jpg`, w: 1433, h: 2000, alt: "Full page scan from The Pacific, Mar. 23, 1916.", caption: "The Pacific, Mar. 23, 1916: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacific-san-francisco-1918-11-68-41": [
    { src: `${S}/pacific-san-francisco-1918-11-68-41.jpg`, w: 1146, h: 460, alt: "Clipping of the passage we cite from The Pacific, Nov. 1918.", caption: "The Pacific, Nov. 1918: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacific-san-francisco-1918-11-68-41-page.jpg`, w: 1325, h: 2000, alt: "Full page scan from The Pacific, Nov. 1918.", caption: "The Pacific, Nov. 1918: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacruralpres7778unse": [
    { src: `${S}/pacruralpres7778unse.jpg`, w: 834, h: 908, alt: "Clipping of the passage we cite from Pacific Rural Press, 1909.", caption: "Pacific Rural Press, 1909: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacruralpres7778unse-page.jpg`, w: 1426, h: 2000, alt: "Full page scan from Pacific Rural Press, 1909.", caption: "Pacific Rural Press, 1909: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "pacrurualpre59unse": [
    { src: `${S}/pacrurualpre59unse.jpg`, w: 860, h: 1086, alt: "Clipping of the passage we cite from Pacific Rural Press, 1900.", caption: "Pacific Rural Press, 1900: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/pacrurualpre59unse-page.jpg`, w: 1405, h: 2000, alt: "Full page scan from Pacific Rural Press, 1900.", caption: "Pacific Rural Press, 1900: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sfs-1925-1926-v-015": [
    { src: `${S}/sfs-1925-1926-v-015.jpg`, w: 1548, h: 1458, alt: "Clipping of the passage we cite from San Francisco Symphony program book, 1925–26.", caption: "San Francisco Symphony program book, 1925–26: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sfs-1925-1926-v-015-page.jpg`, w: 1377, h: 2000, alt: "Full page scan from San Francisco Symphony program book, 1925–26.", caption: "San Francisco Symphony program book, 1925–26: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-billboard-1923-05-19-35-20": [
    { src: `${S}/sim-billboard-1923-05-19-35-20.jpg`, w: 900, h: 736, alt: "Clipping of the passage we cite from The Billboard, May 19, 1923.", caption: "The Billboard, May 19, 1923: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-billboard-1923-05-19-35-20-page.jpg`, w: 1460, h: 2000, alt: "Full page scan from The Billboard, May 19, 1923.", caption: "The Billboard, May 19, 1923: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-cta-journal-1934-10-30-8": [
    { src: `${S}/sim-cta-journal-1934-10-30-8.jpg`, w: 1103, h: 273, alt: "Clipping of the passage we cite from Sierra Educational News, Oct. 1934.", caption: "Sierra Educational News, Oct. 1934: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-cta-journal-1934-10-30-8-page.jpg`, w: 1329, h: 2000, alt: "Full page scan from Sierra Educational News, Oct. 1934.", caption: "Sierra Educational News, Oct. 1934: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-food-production-management-1932-04-04-54-34": [
    { src: `${S}/sim-food-production-management-1932-04-04-54-34.jpg`, w: 1440, h: 495, alt: "Clipping of the passage we cite from The Canning Trade, Apr. 4, 1932.", caption: "The Canning Trade, Apr. 4, 1932: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-food-production-management-1932-04-04-54-34-page.jpg`, w: 1487, h: 2000, alt: "Full page scan from The Canning Trade, Apr. 4, 1932.", caption: "The Canning Trade, Apr. 4, 1932: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-food-production-management-1933-04-17-55-36": [
    { src: `${S}/sim-food-production-management-1933-04-17-55-36.jpg`, w: 1438, h: 582, alt: "Clipping of the passage we cite from The Canning Trade, Apr. 17, 1933.", caption: "The Canning Trade, Apr. 17, 1933: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-food-production-management-1933-04-17-55-36-page.jpg`, w: 1520, h: 2000, alt: "Full page scan from The Canning Trade, Apr. 17, 1933.", caption: "The Canning Trade, Apr. 17, 1933: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-food-production-management-1938-04-11-60-36": [
    { src: `${S}/sim-food-production-management-1938-04-11-60-36.jpg`, w: 1442, h: 360, alt: "Clipping of the passage we cite from The Canning Trade, Apr. 11, 1938.", caption: "The Canning Trade, Apr. 11, 1938: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-food-production-management-1938-04-11-60-36-page.jpg`, w: 1478, h: 2000, alt: "Full page scan from The Canning Trade, Apr. 11, 1938.", caption: "The Canning Trade, Apr. 11, 1938: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-food-production-management-1941-03-31-63-35": [
    { src: `${S}/sim-food-production-management-1941-03-31-63-35.jpg`, w: 951, h: 621, alt: "Clipping of the passage we cite from The Canning Trade, Mar. 31, 1941.", caption: "The Canning Trade, Mar. 31, 1941: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-food-production-management-1941-03-31-63-35-page.jpg`, w: 1499, h: 2000, alt: "Full page scan from The Canning Trade, Mar. 31, 1941.", caption: "The Canning Trade, Mar. 31, 1941: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1920-04-24-31-26": [
    { src: `${S}/sim-musical-america-1920-04-24-31-26.jpg`, w: 585, h: 2000, alt: "Clipping of the passage we cite from Musical America, Apr. 24, 1920.", caption: "Musical America, Apr. 24, 1920: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1920-04-24-31-26-page.jpg`, w: 1410, h: 2000, alt: "Full page scan from Musical America, Apr. 24, 1920.", caption: "Musical America, Apr. 24, 1920: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1922-04-15-35-25": [
    { src: `${S}/sim-musical-america-1922-04-15-35-25.jpg`, w: 1198, h: 591, alt: "Clipping of the passage we cite from Musical America, Apr. 15, 1922.", caption: "Musical America, Apr. 15, 1922: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1922-04-15-35-25-page.jpg`, w: 1445, h: 2000, alt: "Full page scan from Musical America, Apr. 15, 1922.", caption: "Musical America, Apr. 15, 1922: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1924-04-19-39-26": [
    { src: `${S}/sim-musical-america-1924-04-19-39-26.jpg`, w: 1202, h: 1720, alt: "Clipping of the passage we cite from Musical America, Apr. 19, 1924.", caption: "Musical America, Apr. 19, 1924: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1924-04-19-39-26-page.jpg`, w: 1446, h: 2000, alt: "Full page scan from Musical America, Apr. 19, 1924.", caption: "Musical America, Apr. 19, 1924: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1925-04-04-41-24": [
    { src: `${S}/sim-musical-america-1925-04-04-41-24.jpg`, w: 802, h: 2000, alt: "Clipping of the passage we cite from Musical America, Apr. 4, 1925.", caption: "Musical America, Apr. 4, 1925: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1925-04-04-41-24-page.jpg`, w: 1420, h: 2000, alt: "Full page scan from Musical America, Apr. 4, 1925.", caption: "Musical America, Apr. 4, 1925: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1926-04-10-43-25": [
    { src: `${S}/sim-musical-america-1926-04-10-43-25.jpg`, w: 1011, h: 1881, alt: "Clipping of the passage we cite from Musical America, Apr. 10, 1926.", caption: "Musical America, Apr. 10, 1926: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1926-04-10-43-25-page.jpg`, w: 1431, h: 2000, alt: "Full page scan from Musical America, Apr. 10, 1926.", caption: "Musical America, Apr. 10, 1926: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-musical-america-1927-04-23-46-1": [
    { src: `${S}/sim-musical-america-1927-04-23-46-1.jpg`, w: 648, h: 2000, alt: "Clipping of the passage we cite from Musical America, Apr. 23, 1927.", caption: "Musical America, Apr. 23, 1927: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-musical-america-1927-04-23-46-1-page.jpg`, w: 1427, h: 2000, alt: "Full page scan from Musical America, Apr. 23, 1927.", caption: "Musical America, Apr. 23, 1927: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "sim-overland-monthly-and-out-west-magazine-1909-09-54-3": [
    { src: `${S}/sim-overland-monthly-and-out-west-magazine-1909-09-54-3.jpg`, w: 808, h: 967, alt: "Clipping of the passage we cite from Overland Monthly, Sept. 1909.", caption: "Overland Monthly, Sept. 1909: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/sim-overland-monthly-and-out-west-magazine-1909-09-54-3-page.jpg`, w: 1347, h: 2000, alt: "Full page scan from Overland Monthly, Sept. 1909.", caption: "Overland Monthly, Sept. 1909: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "the-pacific-1900-04-05-49-14": [
    { src: `${S}/the-pacific-1900-04-05-49-14.jpg`, w: 1006, h: 735, alt: "Clipping of the passage we cite from The Pacific, Apr. 5, 1900.", caption: "The Pacific, Apr. 5, 1900: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/the-pacific-1900-04-05-49-14-page.jpg`, w: 1340, h: 2000, alt: "Full page scan from The Pacific, Apr. 5, 1900.", caption: "The Pacific, Apr. 5, 1900: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "the-pacific-1901-02-28-50-9": [
    { src: `${S}/the-pacific-1901-02-28-50-9.jpg`, w: 1171, h: 1892, alt: "Clipping of the passage we cite from The Pacific, Feb. 28, 1901.", caption: "The Pacific, Feb. 28, 1901: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/the-pacific-1901-02-28-50-9-page.jpg`, w: 1414, h: 2000, alt: "Full page scan from The Pacific, Feb. 28, 1901.", caption: "The Pacific, Feb. 28, 1901: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
  "the-pacific-1901-03-21-50-12": [
    { src: `${S}/the-pacific-1901-03-21-50-12.jpg`, w: 886, h: 2000, alt: "Clipping of the passage we cite from The Pacific, Mar. 21, 1901.", caption: "The Pacific, Mar. 21, 1901: the passage we cite.", credit: "Scanned by the Internet Archive · saved copy" },
    { src: `${S}/the-pacific-1901-03-21-50-12-page.jpg`, w: 1460, h: 2000, alt: "Full page scan from The Pacific, Mar. 21, 1901.", caption: "The Pacific, Mar. 21, 1901: the full page.", credit: "Scanned by the Internet Archive · saved copy" },
  ],
};
