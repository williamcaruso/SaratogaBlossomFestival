export type HistoricMap = {
  id: string;
  year: string;
  kind: "Owners' map" | "Aerial photograph" | "Survey map";
  title: string;
  src: string;
  thumb: string;
  w: number;
  h: number;
  alt: string;
  note: string;
  credit: string;
  url: string;
};

const P = "/archive/maps";

/** Maps and aerial photographs of Saratoga in the orchard years, oldest first. */
export const MAPS: HistoricMap[] = [
  {
    id: "1876",
    year: "1876",
    kind: "Owners' map",
    title: "Farm Map No. Four, Thompson & West atlas",
    src: `${P}/1876-thompson-west.jpg`,
    thumb: `${P}/1876-thompson-west-sm.jpg`,
    w: 3000,
    h: 2575,
    alt: "A hand-coloured 1876 atlas page showing farms with owners' names in the foothills and valley around Saratoga, which is lettered at the lower right.",
    note: "The valley before the orchards: grain farms and timber claims, each lettered with its owner and acreage. Saratoga village is at the lower right.",
    credit: "Thompson & West, Historical Atlas Map of Santa Clara County, 1876. David Rumsey Map Collection, list no. 2256.014.",
    url: "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~21659~660022",
  },
  {
    id: "1885",
    year: "c. 1885",
    kind: "Owners' map",
    title: "Vicinity of Saratoga, Brainard Agricultural Atlas",
    src: `${P}/1885-brainard-vicinity.jpg`,
    thumb: `${P}/1885-brainard-vicinity-sm.jpg`,
    w: 2122,
    h: 3000,
    alt: "A hand-lettered map of the land north-east and south-east of Saratoga, each parcel marked with its owner's name and acreage. The village is at the left edge.",
    note: "Drawn for a farm weekly as the orchards were going in. Every parcel carries its owner and acreage, and a few carry a ranch name: Fairview Farm, Oakwood, Sunny Hill. The village is at the left edge; Saratoga Avenue runs up to the right.",
    credit: "Henry A. Brainard, Brainard Agricultural Atlas, about 1885. San José Public Library, California Room, sjplmaps 78. Public domain.",
    url: "https://digitalcollections.sjlibrary.org/digital/collection/sjplmaps/id/78",
  },
  {
    id: "1888",
    year: "1888",
    kind: "Owners' map",
    title: "Saratoga Park, Brainard Agricultural Atlas, Map 24",
    src: `${P}/1888-brainard-saratoga-park.jpg`,
    thumb: `${P}/1888-brainard-saratoga-park-sm.jpg`,
    w: 2096,
    h: 3000,
    alt: "A hand-lettered map of the hills west and south of Saratoga, with owners' names, creeks and winding roads. The village is at the right edge.",
    note: "The companion sheet, covering the hills west and south of the village: Pierce Road, the Congress Springs road and the hill vineyards. The village is at the right edge.",
    credit: "Henry A. Brainard, Brainard Agricultural Atlas, Map No. 24, May 1888. San José Public Library, California Room, sjplmaps 115. Public domain.",
    url: "https://digitalcollections.sjlibrary.org/digital/collection/sjplmaps/id/115",
  },
  {
    id: "1890",
    year: "1890",
    kind: "Owners' map",
    title: "Official Map of the County of Santa Clara (detail)",
    src: `${P}/1890-herrmann.jpg`,
    thumb: `${P}/1890-herrmann-sm.jpg`,
    w: 3000,
    h: 2833,
    alt: "A detail of a printed 1890 county map around Saratoga, densely lettered with landowners' names and acreages.",
    note: "The county's official map, compiled from the tax list of 1889. This detail is centred on Saratoga.",
    credit: "Herrmann Bros., Official Map of the County of Santa Clara, 1890. Library of Congress, Geography and Map Division, 2012592102.",
    url: "https://www.loc.gov/item/2012592102/",
  },
  {
    id: "1914",
    year: "1914",
    kind: "Owners' map",
    title: "Map of Santa Clara County (detail)",
    src: `${P}/1914-mcmillan.jpg`,
    thumb: `${P}/1914-mcmillan-sm.jpg`,
    w: 3000,
    h: 2460,
    alt: "A detail of a printed 1914 county map centred on Saratoga, showing roads, the electric railway and every parcel with its owner's name and acreage.",
    note: "The festival years. Owners and acreages are from the tax list of 1914. Look for Paul Masson in the hills to the west, G. W. Hume Co. toward Los Gatos, and John Cox north of the village.",
    credit: "J. G. McMillan, Map of Santa Clara County, California, 1914. Stanford Libraries, xy392gj7445. Public domain.",
    url: "https://purl.stanford.edu/xy392gj7445",
  },
  {
    id: "1939",
    year: "1939",
    kind: "Aerial photograph",
    title: "Saratoga from the air",
    src: `${P}/1939-aerial.jpg`,
    thumb: `${P}/1939-aerial-sm.jpg`,
    w: 3000,
    h: 2985,
    alt: "A black-and-white 1939 aerial photograph of Saratoga. Orchards show as fine dotted grids across the valley floor; wooded hills fill the left and bottom.",
    note: "The orchards at their full extent, two years before the last festival. Every dotted grid is an orchard, each dot a tree. The village is right of centre, where the roads meet at the foot of the wooded canyon.",
    credit: "Fairchild Aerial Surveys for the U.S. Department of Agriculture, flight C-5750, frame 286-76, 1939. UC Santa Barbara Library, Geospatial Collection.",
    url: "https://mil.library.ucsb.edu/ap_indexes/FrameFinder/",
  },
  {
    id: "1953",
    year: "1953",
    kind: "Survey map",
    title: "U.S. Geological Survey, Cupertino quadrangle (detail)",
    src: `${P}/1953-usgs.jpg`,
    thumb: `${P}/1953-usgs-sm.jpg`,
    w: 3000,
    h: 2679,
    alt: "A detail of a 1953 topographic map. The valley floor is covered in a pattern of green dots marking orchards; Saratoga is at the bottom.",
    note: "The government surveyors printed orchards as rows of green dots. In 1953 they still cover nearly the whole valley floor north of the village, which is at the bottom edge.",
    credit: "U.S. Geological Survey, Cupertino, California, 7.5-minute quadrangle, 1953. Public domain.",
    url: "https://ngmdb.usgs.gov/topoview/viewer/",
  },
  {
    id: "1956",
    year: "1956",
    kind: "Aerial photograph",
    title: "Saratoga from the air, the year it became a city",
    src: `${P}/1956-aerial.jpg`,
    thumb: `${P}/1956-aerial-sm.jpg`,
    w: 3000,
    h: 2942,
    alt: "A black-and-white 1956 aerial photograph of Saratoga. Orchard grids remain, but new streets and houses have begun to replace them at the upper right.",
    note: "Seventeen years on. Orchards remain, but the first subdivisions are cutting into them at the upper right. Saratoga incorporated as a city that October.",
    credit: "Aero Service Corp. for the U.S. Department of Agriculture, flight CIV-1956, frame 10R-11, 1956. UC Santa Barbara Library, Geospatial Collection.",
    url: "https://mil.library.ucsb.edu/ap_indexes/FrameFinder/",
  },
];
