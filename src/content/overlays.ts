/**
 * Historic maps that have been lined up with the modern map. Each one is
 * stretched between four corner coordinates (top-left, top-right,
 * bottom-right, bottom-left), fitted to the survey section grid or, for the
 * USGS sheet, to its printed latitude and longitude marks.
 */
import AERIAL from "./overlays-aerial.json";
import SURVEY from "./overlays-survey.json";

type Corners = [[number, number], [number, number], [number, number], [number, number]];

export type Overlay = {
  id: string;
  /** Which row of buttons it sits in. */
  group: "owners" | "survey" | "aerial" | "town";
  year: string;
  label: string;
  /** Short name of the area covered, shown on the button. */
  area: string;
  /** One image, or several sheets that together make the overlay. */
  src?: string;
  corners?: Corners;
  parts?: { src: string; corners: Corners }[];
  /** How closely the fit matched its reference points. */
  fit: string;
};

const P = "/archive/maps";

/** The images that make up an overlay, bottom first. */
export const partsOf = (o: Overlay) => o.parts ?? (o.src && o.corners ? [{ src: o.src, corners: o.corners }] : []);

const OWNERS: Omit<Overlay, "group">[] = [
  {
    id: "1876",
    area: "Saratoga and west",
    year: "1876",
    label: "Thompson & West farm map",
    src: `${P}/aerial/1876-thompson-west-farm-map-4-saratoga-crop.jpg`,
    corners: [[-122.116219, 37.308408], [-122.020454, 37.309182], [-122.019921, 37.248643], [-122.115686, 37.247869]],
    fit: "Fitted to eight survey section corners north and west of the village, to within about 30 metres there. The village and the rancho land south-east of it have no such corners, and the map may be 100 to 150 metres off.",
  },
  {
    id: "1885v",
    area: "Village and east",
    year: "1885",
    label: "Brainard farm map, vicinity of Saratoga",
    src: `${P}/aerial/1885-brainard-atlas-map-vicinity-of-saratoga.jpg`,
    corners: [[-122.036734, 37.283869], [-121.996772, 37.283003], [-121.995393, 37.237765], [-122.035356, 37.238631]],
    fit: "A hand-drawn map, fitted to seven present-day road junctions, to within about 45 metres. Two of the junctions rest on our reading of which road is which.",
  },
  {
    id: "1885lg",
    area: "Los Gatos side",
    year: "1885",
    label: "Brainard farm map, Los Gatos and vicinity",
    src: `${P}/1885-brainard-los-gatos.jpg`,
    corners: [[-121.998904, 37.256491], [-121.956198, 37.256305], [-121.955884, 37.209513], [-121.99859, 37.209699]],
    fit: "A hand-drawn map, fitted to five present-day road junctions. Expect it to be within about 30 metres near them and up to 150 metres off elsewhere.",
  },
  {
    id: "1886q",
    area: "Quito",
    year: "1886",
    label: "Brainard farm map, the old Quito rancho",
    src: `${P}/1886-brainard-quito.jpg`,
    corners: [[-122.010467, 37.325425], [-121.945264, 37.326606], [-121.943313, 37.254061], [-122.008517, 37.252881]],
    fit: "A hand-drawn map, fitted to eight present-day road junctions, to within about 70 metres.",
  },
  {
    id: "1888",
    area: "West hills",
    year: "1888",
    label: "Brainard farm map, west and south of the village",
    src: `${P}/1888-brainard-saratoga-park.jpg`,
    corners: [[-122.069881, 37.274442], [-122.028525, 37.274481], [-122.028212, 37.227509], [-122.069568, 37.22747]],
    fit: "A hand-drawn map, fitted to seven survey sections. Expect it to be within about 30 metres there and looser elsewhere.",
  },
  {
    id: "1890",
    area: "All Saratoga",
    year: "1890",
    label: "Official county map, owners from the 1889 tax list",
    src: `${P}/1890-herrmann.jpg`,
    corners: [[-122.087465, 37.289167], [-121.997651, 37.289639], [-121.99664, 37.222631], [-122.086454, 37.222158]],
    fit: "Fitted to ten survey sections, to within about 60 metres.",
  },
  {
    id: "1914",
    area: "All Saratoga",
    year: "1914",
    label: "County map, owners from the 1914 tax list",
    src: `${P}/1914-mcmillan.jpg`,
    corners: [[-122.070197, 37.279141], [-121.995019, 37.279269], [-121.994198, 37.230892], [-122.069375, 37.230764]],
    fit: "Fitted to five survey section corners, to within about 15 metres.",
  },
  {
    id: "1953",
    area: "Valley floor",
    year: "1953",
    label: "USGS survey map, orchards in green",
    src: `${P}/1953-usgs.jpg`,
    corners: [[-122.071021, 37.30093], [-121.992206, 37.30093], [-121.992206, 37.244866], [-122.071021, 37.244866]],
    fit: "Fitted to the sheet's own latitude and longitude marks, to within about 15 metres.",
  },
];

const TOWN: Overlay[] = [
  {
    id: "1918",
    group: "town",
    area: "Village centre",
    year: "1918",
    label: "Sanborn fire insurance map, July 1918",
    parts: [
      { src: `${P}/aerial/1918-sanborn-saratoga-sheet-1.jpg`, corners: [[-122.032417, 37.260451], [-122.029546, 37.258635], [-122.032377, 37.256175], [-122.035247, 37.257991]] },
      { src: `${P}/aerial/1918-sanborn-saratoga-sheet-2.jpg`, corners: [[-122.034945, 37.258254], [-122.032074, 37.256438], [-122.034904, 37.253978], [-122.037775, 37.255794]] },
    ],
    fit: "Two sheets showing every building in the village, fitted to seven street corners that still exist, to within about 5 metres. Lumber Street is today's Big Basin Way. Zoom in close to read it.",
  },
];

export const OVERLAYS: Overlay[] = [
  ...TOWN,
  ...OWNERS.filter((o) => o.id !== "1953").map((o) => ({ ...o, group: "owners" as const })),
  ...(SURVEY as unknown as Overlay[]),
  ...(AERIAL as unknown as Overlay[]),
].sort((a, b) => a.year.localeCompare(b.year));
