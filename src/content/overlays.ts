/**
 * Historic maps that have been lined up with the modern map. Each one is
 * stretched between four corner coordinates (top-left, top-right,
 * bottom-right, bottom-left), fitted to the survey section grid or, for the
 * USGS sheet, to its printed latitude and longitude marks.
 */
export type Overlay = {
  id: string;
  year: string;
  label: string;
  src: string;
  corners: [[number, number], [number, number], [number, number], [number, number]];
  /** How closely the fit matched its reference points. */
  fit: string;
};

const P = "/archive/maps";

export const OVERLAYS: Overlay[] = [
  {
    id: "1888",
    year: "1888",
    label: "Brainard farm map, west and south of the village",
    src: `${P}/1888-brainard-saratoga-park.jpg`,
    corners: [[-122.069881, 37.274442], [-122.028525, 37.274481], [-122.028212, 37.227509], [-122.069568, 37.22747]],
    fit: "A hand-drawn map, fitted to seven survey sections. Expect it to be within about 30 metres there and looser elsewhere.",
  },
  {
    id: "1890",
    year: "1890",
    label: "Official county map, owners from the 1889 tax list",
    src: `${P}/1890-herrmann.jpg`,
    corners: [[-122.087465, 37.289167], [-121.997651, 37.289639], [-121.99664, 37.222631], [-122.086454, 37.222158]],
    fit: "Fitted to ten survey sections, to within about 60 metres.",
  },
  {
    id: "1914",
    year: "1914",
    label: "County map, owners from the 1914 tax list",
    src: `${P}/1914-mcmillan.jpg`,
    corners: [[-122.070197, 37.279141], [-121.995019, 37.279269], [-121.994198, 37.230892], [-122.069375, 37.230764]],
    fit: "Fitted to five survey section corners, to within about 15 metres.",
  },
  {
    id: "1953",
    year: "1953",
    label: "USGS survey map, orchards in green",
    src: `${P}/1953-usgs.jpg`,
    corners: [[-122.071021, 37.30093], [-121.992206, 37.30093], [-121.992206, 37.244866], [-122.071021, 37.244866]],
    fit: "Fitted to the sheet's own latitude and longitude marks, to within about 15 metres.",
  },
];
