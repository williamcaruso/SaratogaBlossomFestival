import type { Plate } from "@/components/Lightbox";
import type { Source } from "./types";

/**
 * The present day. Update `status` and `story` as the effort to bring the
 * festival back develops.
 */
export const TODAY = {
  title: "The orchard is still here",
  lede: "The valley's orchards are almost all gone. But in the middle of Saratoga, beside the library, some nine hundred fruit trees still bloom every spring — and the festival has already come back once.",
  story: [
    "After the war, the Valley of Heart's Delight became Silicon Valley, and the blossoms the festival was named for disappeared under houses. Saratoga kept one piece. Between 1972 and 1977 the city bought the land at Saratoga and Fruitvale avenues, and in 2000 resolved that it be maintained as an orchard in perpetuity: the Heritage Orchard, about 13.9 acres of apricots, French prunes and cherries.",
    "In 2013 the Blossom Festival returned there, produced by the Saratoga Historical Foundation and sponsored by the city: a free day among the trees with antique cars, music, costumed figures from the town's past, and prune tasting.",
    "The 2026 festival was scheduled for June and then cancelled. Neighbors are now working to bring it back — and this museum is part of that effort. If the story on these walls moves you, the best thing you can do is stand in the orchard next March and see it for yourself.",
  ],
  facts: [
    { label: "Heritage Orchard", value: "About 13.9 acres" },
    { label: "Trees", value: "618 apricot · 255 prune · 85 cherry" },
    { label: "Modern festival", value: "Revived 2013" },
    { label: "Where", value: "13777 Fruitvale Avenue, Saratoga" },
  ],
};

/** The Heritage Orchard as it looks now. The first is shown large. */
export const ORCHARD_URL = "https://www.saratoga.ca.us/489/Heritage-Orchard";
export const ORCHARD_PHOTOS: Plate[] = [
  { src: "/today/rows-mountains.jpg", w: 1360, h: 1020, alt: "Rows of fruit trees with yellowing leaves run across mown grass toward a line of evergreens and blue mountains.", caption: "The Heritage Orchard, looking toward the Santa Cruz Mountains.", credit: "Photograph by Somesh Kumar" },
  { src: "/today/blossom-sky.jpg", w: 1360, h: 1020, alt: "A single dark twig of white blossom, pink at the buds, against a cloudless blue sky.", caption: "Blossom against a March sky.", credit: "Photograph by Somesh Kumar" },
  { src: "/today/spring-grass.jpg", w: 765, h: 1020, alt: "Bare, dark fruit trees stand in tall bright-green spring grass, framed by an oak branch, with mountains beyond.", caption: "Early spring: the trees still bare, the grass already high.", credit: "Photograph by Somesh Kumar" },
  { src: "/today/blossom-close.jpg", w: 765, h: 1020, alt: "Close view of one open white blossom with long stamens on a dark branch.", caption: "One blossom, open.", credit: "Photograph by Somesh Kumar" },
  { src: "/today/autumn-path.jpg", w: 765, h: 1020, alt: "A dirt path runs beside a fruit tree in orange autumn leaf under a pink evening sky.", caption: "The orchard path in autumn.", credit: "Photograph by Somesh Kumar" },
  { src: "/today/autumn-rows.jpg", w: 1360, h: 1020, alt: "Fruit trees in gold autumn leaf on green grass, with misty blue hills behind.", caption: "Autumn color, with the foothills behind.", credit: "Photograph by Somesh Kumar" },
];

export const LINKS = [
  {
    kind: "History",
    name: "Saratoga Historical Foundation",
    blurb: "Keepers of the town's history and its museum on Saratoga–Los Gatos Road, and producers of the modern Blossom Festival.",
    host: "saratogahistory.com",
    url: "https://www.saratogahistory.com/",
  },
  {
    kind: "Read",
    name: "“A Town Called Saratoga”",
    blurb: "The Foundation's own history of the town and its festival, adapted by Willys Peck from Florence Cunningham's book.",
    host: "saratogahistory.com",
    url: "https://www.saratogahistory.com/History/called_saratoga.htm",
  },
  {
    kind: "Visit",
    name: "The Heritage Orchard",
    blurb: "The city's living orchard: when it blooms, when it is harvested, and how it is cared for.",
    host: "saratoga.ca.us",
    url: "https://www.saratoga.ca.us/489/Heritage-Orchard",
  },
  {
    kind: "Visit",
    name: "Saratoga Foothill Club",
    blurb: "The festival's co-sponsor since 1907, still meeting in its Julia Morgan clubhouse on the old Village Green.",
    host: "saratogafoothillclub.org",
    url: "https://saratogafoothillclub.org/",
  },
  {
    kind: "Visit",
    name: "Montalvo Arts Center",
    blurb: "Senator Phelan's villa of 1912, now a public arts center and park in the hills above the village.",
    host: "montalvoarts.org",
    url: "https://montalvoarts.org/",
  },
  {
    kind: "Taste",
    name: "Novakovich Orchards",
    blurb: "A working Saratoga orchard, established in 1925 and farmed by the family's third and fourth generations. Cherries, Blenheim apricots and dried fruit at the fruit stand (no U-pick).",
    host: "novakovich-orchards.com",
    url: "https://www.novakovich-orchards.com",
  },
  {
    kind: "Read",
    name: "For the Love of Apricots",
    blurb: "Lisa Newman's cookbook and memoir: more than sixty apricot recipes, with memories of the Santa Clara Valley when it was all orchards.",
    host: "fortheloveofapricots.com",
    url: "https://fortheloveofapricots.com",
  },
  {
    kind: "Archive",
    name: "Blossom Festival on Calisphere",
    blurb: "Programs, panoramas and press photographs held by California's libraries and museums.",
    host: "calisphere.org",
    url: "https://calisphere.org/search/?q=%22blossom+festival%22+saratoga",
  },
];

export const CREDITS: (Source & { note?: string })[] = [
  { label: "Saratoga Historical Foundation", url: "https://www.saratogahistory.com/", note: "town history and the parade photograph" },
  { label: "California Pioneers of Santa Clara County", url: "https://www.californiapioneers.com/", note: "the 1931 film, Pioneers Film Archive" },
  { label: "California State Library", note: "Andrew P. Hill's 1913 views of the foothills and Senator Phelan's residence" },
  { label: "Oddball Films", url: "https://www.oddballfilms.com/clip/1920s-blossom-festival-in-saratoga-and-the-town-of-palo-alto_90003_12801_11", note: "the 1920s festival film" },
  { label: "Somesh Kumar", note: "photographs of the Heritage Orchard today" },
  { label: "California Historical Society", note: "bird's-eye view by Mrs. Hare (CHS-45523)" },
  { label: "Internet Archive", url: "https://archive.org/", note: "page scans of The Pacific, The Occident, Overland Monthly, The Billboard, Campbell Interurban Press and the Oakland Tribune" },
  { label: "National Park Service", url: "https://npgallery.nps.gov/GetAsset/b34587e2-7a62-48aa-a8aa-964a26c272c6", note: "National Register form for the Saratoga Foothill Club" },
  { label: "City of Saratoga", url: "https://www.saratoga.ca.us/DocumentCenter/View/2585/Heritage-Orchard-Master-Plan-2020", note: "Heritage Orchard Master Plan, 2020" },
  { label: "Florence R. Cunningham", note: "Saratoga's First Hundred Years (1967)" },
];
