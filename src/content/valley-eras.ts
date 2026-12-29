/** The stops on the 3D valley's slider. `known` says how much of the scene rests on a map of its own time. */
export type Era = { year: number; name: string; title: string; text: string; known: string };

export const ERAS: Era[] = [
  { year: 1770, name: "Before 1777", title: "Ohlone land", text: "Ohlone people lived in this region for thousands of years before the missions. Around the Bay they burned the undergrowth to keep the land open. An English captain crossing the valley in 1792 said it could only be compared to a park.", known: "Imagined. No map shows this ground at the time, so the oaks are scattered by guess." },
  { year: 1851, name: "1851", title: "Redwoods and a toll road", text: "Rancho Quito was granted in 1841. By about 1848 a sawmill was cutting redwood in the canyon, and in 1851 a toll road came down to the valley. The village grew at its gate.", known: "Mostly imagined, from written accounts." },
  { year: 1875, name: "1875", title: "Wheat, then fruit", text: "The oaks came down for grain. From the late 1860s farmers began to plant fruit trees and vines among the wheat.", known: "Partly known. Planting dates are estimated from the orchards in our registry." },
  { year: 1890, name: "1890", title: "The orchards spread", text: "Prunes, apricots, cherries and grapes were taking over the valley floor.", known: "Partly known. Houses come from the government survey of the 1890s." },
  { year: 1900, name: "1900", title: "The first Blossom Festival", text: "In March 1900 Saratoga invited its neighbors to see the valley in flower.", known: "Partly known. Houses come from the government survey of the 1890s." },
  { year: 1920, name: "1920", title: "A valley in bloom", text: "This is what the festival crowds came to see: orchards from the foothills out across the valley floor.", known: "Orchards as surveyed in 1953, with the earlier ones from our registry added." },
  { year: 1940, name: "1940", title: "Before the war", text: "The festival was in its last years. The orchards were still almost unbroken.", known: "Houses come from the survey of 1940." },
  { year: 1953, name: "1953", title: "Every orchard on the map", text: "The government surveyors marked each orchard in rows of green dots, and each house as a black square. Building had begun.", known: "Known, from the survey of 1953." },
  { year: 1961, name: "1961", title: "Orchards for houses", text: "Saratoga became a city in 1956, mostly to avoid being annexed by San Jose. All around it the trees were coming out.", known: "Known, from the survey of 1961." },
  { year: 1968, name: "1968", title: "Streets where the rows were", text: "In seven more years most of what was left had gone.", known: "Known, from the survey of 1968." },
  { year: 1980, name: "1980", title: "Nearly all gone", text: "Only scattered orchards were left among the houses.", known: "Known, from the surveys of 1973 and 1980." },
  { year: 2026, name: "Today", title: "What is left", text: "The city\u2019s Heritage Orchard and the Novakovich orchard still flower among the houses. A smaller old orchard stands off Pike Road, on private land, and vineyards climb the hills.", known: "Known. Houses come from the county\u2019s own outlines, the orchards from an aerial photograph and the state\u2019s crop map, and the vineyards from the same crop map (2023). The vine rows are drawn by guess." },
];

/** `near` is how far off the camera stands, in metres, when a name is chosen. */
export const PLACES: { name: string; lon: number; lat: number; from: number; to: number; near: number }[] = [
  { name: "Saratoga village", lon: -122.0345, lat: 37.2567, from: 1851, to: 9999, near: 900 },
  { name: "Quito olive farm", lon: -121.99112, lat: 37.28537, from: 1865, to: 1945, near: 1100 },
  { name: "Glen Una", lon: -122.02582, lat: 37.23359, from: 1883, to: 1945, near: 900 },
  { name: "Paul Masson\u2019s La Cresta", lon: -122.06377, lat: 37.25477, from: 1896, to: 2010, near: 800 },
  { name: "Villa Montalvo", lon: -122.0311, lat: 37.24379, from: 1912, to: 9999, near: 600 },
  { name: "Heritage Orchard", lon: -122.016485, lat: 37.26887, from: 1974, to: 9999, near: 680 },
  { name: "Novakovich orchard", lon: -122.016992, lat: 37.261671, from: 1925, to: 9999, near: 700 },
  // Private land: no names or addresses.
  { name: "Old orchard (private)", lon: -122.0458, lat: 37.2623, from: 2010, to: 9999, near: 480 },
  { name: "Old walnut trees (private)", lon: -122.0436, lat: 37.2812, from: 2010, to: 9999, near: 420 },
  // The vineyards of today.
  { name: "The Mountain Winery", lon: -122.0609, lat: 37.2553, from: 2010, to: 9999, near: 700 },
  { name: "Mount Eden Vineyards", lon: -122.0787, lat: 37.2657, from: 2010, to: 9999, near: 800 },
  { name: "Domaine Eden", lon: -122.0614, lat: 37.2458, from: 2010, to: 9999, near: 1150 },
  { name: "Savannah-Chanelle", lon: -122.0779, lat: 37.2472, from: 2010, to: 9999, near: 700 },
  { name: "Cooper-Garrod", lon: -122.0614, lat: 37.2764, from: 2010, to: 9999, near: 650 },
  { name: "House Family Vineyards", lon: -122.0565, lat: 37.2786, from: 2010, to: 9999, near: 850 },
  { name: "Kathryn Kennedy", lon: -122.0378, lat: 37.2767, from: 2010, to: 9999, near: 380 },
];

/** Where the camera can be sent: the point looked at, and where it looks from, in degrees and metres. */
export const VIEWS = [
  { name: "The whole valley", at: [-122.036, 37.256, 120], from: [-121.992, 37.311, 2300] },
  { name: "The village", at: [-122.0345, 37.2567, 140], from: [-122.0235, 37.2665, 400] },
  { name: "From the hills", at: [-122.022, 37.266, 60], from: [-122.056, 37.2445, 900] },
  { name: "The last orchards", at: [-122.0162, 37.2652, 70], from: [-122.0085, 37.2575, 640] },
  { name: "The old orchard", at: [-122.0458, 37.2625, 150], from: [-122.0375, 37.2585, 560] },
  { name: "The vineyards", at: [-122.0630, 37.2635, 250], from: [-122.031, 37.2615, 1450] },
] as const;
