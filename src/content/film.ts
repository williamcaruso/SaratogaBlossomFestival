/**
 * The short film, played inside the 3D valley.
 *
 * Two rules. The people of the festival speak only words printed in their own
 * time, with the source on screen; three dots mark a cut. The narrator's words
 * are the museum's own, so the narrator never says "I".
 *
 * Voices are made by scripts/film-voices.mjs, one file per line:
 * public/film/<shot id>-<line number>.mp3
 */
export type Who = "narrator" | "williams" | "bell" | "kerr" | "mrsbell";
export type Line = { who: Who; text: string; /** Spoken form, when it differs from the caption. */ say?: string; cite?: string };
export type P3 = readonly [number, number, number];
type Geo = { at: P3; from: P3 };
/** Metres. On the ground: out from the stage toward the audience, to one side, up. By a person: in front, to their right, up. */
export type Cam =
  | { kind: "valley"; a: Geo; b: Geo }
  | { kind: "ground"; a: P3; b: P3; look: P3; lookB?: P3 }
  | { kind: "person"; on: string; a: P3; b: P3; look: P3; lookB?: P3 };
/** Someone standing (or riding) in the scene. `x` and `z` are metres from the middle of the ground, east and south. */
export type Part = { id: string; look: "williams" | "williams-old" | "bell" | "kerr" | "mrsbell" | "sarah"; out?: number; off?: number; x?: number; z?: number; faces?: number; rides?: boolean; holds?: "umbrella" | "spade" };
export type Shot = {
  id: string;
  /** Starts a new scene, with its name on screen. */
  scene?: { when: string; title: string };
  year: number;
  to?: number;
  festival?: boolean;
  /** The tree planting of March 31, 1912, a small gathering rather than a festival. */
  planting?: boolean;
  /** Rain falling, for 1905, when the shower came on the day itself. */
  rain?: boolean;
  cast?: Part[];
  cam: Cam;
  lines: Line[];
  /** Seconds to hold after the last word. */
  tail?: number;
  still: string;
};

export const CAST: Record<Exclude<Who, "narrator">, { name: string; role: string; portrait?: string }> = {
  williams: { name: "Edwin Sidney Williams", role: "Minister and founder", portrait: "/archive/people/williams.jpg" },
  bell: { name: "David C. Bell", role: "Village businessman" },
  kerr: { name: "J. A. Kerr", role: "President of the improvement association" },
  mrsbell: { name: "Mrs. J. E. Bell", role: "Vice-president" },
};

const V = "/archive/valley/view-1920.jpg", F = (y: number) => `/archive/valley/festival/${y}.webp`;
const HERO: Geo = { at: [-122.034, 37.259, 260], from: [-122.006, 37.2925, 1050] };
const NEAR: Geo = { at: [-122.034, 37.258, 200], from: [-122.0145, 37.2815, 640] };
const WHOLE: Geo = { at: [-122.036, 37.254, 120], from: [-121.992, 37.311, 2300] };
const LOW: Geo = { at: [-122.033, 37.257, 150], from: [-122.013, 37.2775, 900] };
const VILLAGE: Geo = { at: [-122.0325, 37.2572, 150], from: [-122.0225, 37.2665, 420] };
const TOWN: Geo = { at: [-122.0165, 37.2686, 60], from: [-122.032, 37.2601, 560] };
const HERITAGE: Geo = { at: [-122.0166, 37.2687, 60], from: [-122.0216, 37.2649, 210] };
const OAK: Part[] = [
  { id: "williams", look: "williams-old", x: -1.9, z: 0.9, faces: 0.35 },
  { id: "bell", look: "bell", x: 1.5, z: -1.7, faces: 2.3 },
  { id: "kerr", look: "kerr", x: 2.1, z: 0.7, faces: 2.9, holds: "spade" },
  { id: "mrsbell", look: "mrsbell", x: 0.1, z: -2.3, faces: 2.0 },
];

export const FILM: Shot[] = [
  { id: "open", scene: { when: "Saratoga, California", title: "The Blossom Festival" }, year: 1920, cam: { kind: "valley", a: HERO, b: NEAR }, still: V, lines: [
    { who: "narrator", text: "Every spring, this whole valley turned white." },
    { who: "narrator", text: "And every spring, one small village asked the city down to see it." },
  ] },
  { id: "before", scene: { when: "Before 1870", title: "Oaks, then fruit" }, year: 1770, to: 1893, cam: { kind: "valley", a: WHOLE, b: LOW }, tail: 1.6, still: V, lines: [
    { who: "narrator", text: "First there were oaks, and the Ohlone people, whose home this was for thousands of years." },
    { who: "narrator", text: "Then came wheat. Then, field by field, fruit." },
  ] },
  { id: "rain", scene: { when: "1899", title: "A thank-you for rain" }, year: 1899, cam: { kind: "valley", a: LOW, b: VILLAGE }, still: V, lines: [
    { who: "narrator", text: "Then came two dry years. Vineyards in the foothills died. The orchards held on." },
    { who: "narrator", text: "When the rain returned, a minister named Edwin Sidney Williams thought the village should say thank you." },
  ] },
  { id: "first", scene: { when: "The first festivals", title: "Wagons through the orchards" }, year: 1901, festival: true, cast: [], cam: { kind: "person", on: "wagon", a: [11, 9, 3.4], b: [6.5, 8, 2.6], look: [1, 0, 1.4] }, still: F(1901), lines: [
    { who: "narrator", text: "On March 20, 1900, farm wagons met the train and carried the first guests in through the orchards.", say: "On March twentieth, nineteen hundred, farm wagons met the train and carried the first guests in through the orchards." },
    { who: "narrator", text: "A year later they did it again, and Williams wrote it all down." },
  ] },
  { id: "dinner", year: 1901, festival: true, cast: [{ id: "williams", look: "williams", out: 6, off: 0 }], cam: { kind: "person", on: "williams", a: [4.6, 1.7, 1.75], b: [3.1, 0.9, 1.7], look: [0, -0.5, 1.45] }, still: F(1901), lines: [
    { who: "williams", text: "The day was sunny and warm. No cold wind chilled. No dust disturbed.", cite: "The Pacific, March 21, 1901" },
    { who: "williams", text: "Everybody said the dinner was good, but your busy scribe did not get time to taste it.", cite: "The Pacific, March 21, 1901" },
  ] },
  { id: "cars", scene: { when: "1904", title: "The electric cars" }, year: 1904, festival: true, cast: [], cam: { kind: "person", on: "trolley", a: [19, -9.5, 3.8], b: [12.5, -11, 2.9], look: [0, 0, 1.6] }, still: F(1904), lines: [
    { who: "narrator", text: "In 1904 the electric cars reached Saratoga, and people came by the thousand.", say: "In nineteen oh four the electric cars reached Saratoga, and people came by the thousand." },
  ] },
  { id: "lunch", year: 1904, festival: true, cast: [{ id: "williams", look: "williams", out: 7, off: -3 }], cam: { kind: "person", on: "williams", a: [3.4, -1.5, 1.7], b: [4.6, -0.6, 1.8], look: [0, 0.45, 1.45] }, still: F(1904), lines: [
    { who: "williams", text: "We are not experts in feeding multitudes. We do not seek your money, but you.", cite: "The Pacific, March 31, 1904" },
    { who: "williams", text: "It will be very handy to have a little lunch if the crowded cars get stalled.", cite: "The Pacific, March 31, 1904" },
  ] },
  { id: "storm", scene: { when: "1905", title: "Smiles in a storm" }, year: 1905, festival: true, rain: true, cam: { kind: "ground", a: [44, 26, 10], b: [30, 16, 5], look: [-8, 0, 3] }, still: F(1905), lines: [
    { who: "narrator", text: "The sky did not always help." },
  ] },
  { id: "chair", year: 1905, festival: true, rain: true, cast: [{ id: "williams", look: "williams", x: -25.6, z: 15, faces: 0.82, holds: "umbrella" }], cam: { kind: "person", on: "williams", a: [5.4, 1.9, 1.7], b: [3.7, 1, 1.75], look: [0, -0.5, 1.6] }, still: F(1905), lines: [
    { who: "williams", text: "Rain drove us into the school house and to one stout chair as a platform for our speakers.", cite: "The Pacific, March 23, 1905" },
    { who: "williams", text: "I never had such reason to be proud of our little town and never loved good neighbors so much.", cite: "The Pacific, March 23, 1905" },
  ] },
  { id: "pageant", scene: { when: "March 23, 1912", title: "All of California, round the Green" }, year: 1912, festival: true, cam: { kind: "ground", a: [66, 40, 24], b: [44, 14, 12], look: [0, 0, 0] }, still: F(1912), lines: [
    { who: "narrator", text: "For the thirteenth festival, California\u2019s whole past rode around the village Green." },
  ] },
  { id: "sarah", year: 1912, festival: true, cast: [{ id: "sarah", look: "sarah", rides: true }], cam: { kind: "person", on: "sarah", a: [3.2, 5.2, 1.7], b: [2.5, 2.9, 1.3], look: [-0.3, 0, 0.85] }, tail: 1.2, still: F(1912), lines: [
    { who: "narrator", text: "In a covered wagon sat Sarah Brown, daughter of John Brown of Harper\u2019s Ferry." },
    { who: "narrator", text: "She wore a calico dress and sunbonnet, as she had when she crossed the plains in 1864.", say: "She wore a calico dress and sunbonnet, as she had when she crossed the plains in eighteen sixty-four." },
  ] },
  { id: "oak", scene: { when: "March 31, 1912", title: "An oak for Mr. Williams" }, year: 1912, festival: true, planting: true, cast: OAK, cam: { kind: "ground", a: [15, 9, 4.6], b: [9, 5, 2.5], look: [0, 0, 1.1] }, still: F(1911), lines: [
    { who: "narrator", text: "Eight days later the village met again, at the school, to plant a tree for the man who started it." },
  ] },
  { id: "bell", year: 1912, festival: true, planting: true, cast: OAK, cam: { kind: "person", on: "bell", a: [3.3, 1.5, 1.65], b: [2.7, 0.9, 1.65], look: [0, -0.35, 1.45] }, still: F(1911), lines: [
    { who: "bell", text: "\u2026our brother whose heart and mind conceived, and whose persistent efforts started our little community along this happy Blossom way.", say: "Our brother, whose heart and mind conceived, and whose persistent efforts started our little community along this happy Blossom way.", cite: "Overland Monthly, May 1912" },
  ] },
  { id: "kerr", year: 1912, festival: true, planting: true, cast: OAK, cam: { kind: "person", on: "kerr", a: [3.2, -1.3, 1.65], b: [2.7, -0.6, 1.65], look: [0, 0.35, 1.4] }, still: F(1911), lines: [
    { who: "kerr", text: "It is to symbolize the love we bear him, and it is also to remind every one of us of the responsibilities that rest upon us as citizens.", cite: "Overland Monthly, May 1912" },
  ] },
  { id: "mrsbell", year: 1912, festival: true, planting: true, cast: OAK, cam: { kind: "person", on: "mrsbell", a: [3.4, 1.4, 1.6], b: [2.6, 0.5, 1.6], look: [0, -0.3, 1.4] }, still: F(1911), lines: [
    { who: "mrsbell", text: "We dedicate to you this tree, Mr. Williams, a living memorial of appreciation of you as a neighbor, citizen and friend.", say: "We dedicate to you this tree, Mister Williams, a living memorial of appreciation of you, as a neighbor, citizen and friend.", cite: "Overland Monthly, May 1912" },
    { who: "mrsbell", text: "We long to see it grow and prosper.", cite: "Overland Monthly, May 1912" },
  ] },
  { id: "war", scene: { when: "April 1918", title: "The last visit" }, year: 1918, festival: true, cast: [{ id: "williams", look: "williams-old", out: 17, off: 7, faces: 3.14 }], cam: { kind: "person", on: "williams", a: [-5.5, 2.6, 2.7], b: [-2.8, 1.3, 1.95], look: [9, -1, 1.7] }, still: F(1918), lines: [
    { who: "narrator", text: "In April 1918, with the country at war, Williams came to his festival for the last time.", say: "In April nineteen eighteen, with the country at war, Williams came to his festival for the last time." },
    { who: "narrator", text: "He died that November, on the day of the Armistice." },
  ] },
  { id: "message", scene: { when: "April 5, 1919", title: "Present, not past" }, year: 1919, festival: true, cam: { kind: "ground", a: [72, 22, 15], b: [30, 5, 6.5], look: [-8, 0, 4] }, tail: 2.4, still: F(1919), lines: [
    { who: "narrator", text: "The next spring a great chorus sang in white. That month a church paper printed the message he had left." },
    { who: "williams", text: "Do not let my friends and neighbors think of me as dead. I want to be \u2018Sunshine Williams,\u2019 present not past, to them.", say: "Do not let my friends and neighbors think of me as dead. I want to be Sunshine Williams, present, not past, to them.", cite: "His last message, in The Pacific, April 1919" },
    { who: "williams", text: "I want to live in their hearts; I shall not be gone!", say: "I want to live in their hearts. I shall not be gone!", cite: "His last message, in The Pacific, April 1919" },
  ] },
  { id: "symphony", scene: { when: "1926", title: "A symphony outdoors" }, year: 1926, festival: true, cam: { kind: "ground", a: [34, -30, 9], b: [40, 18, 11], look: [-2, 0, 2] }, still: F(1926), lines: [
    { who: "narrator", text: "The crowds grew. In 1926 the San Francisco Symphony played here, in the open air.", say: "The crowds grew. In nineteen twenty-six the San Francisco Symphony played here, in the open air." },
  ] },
  { id: "gate", scene: { when: "1941", title: "The white gate" }, year: 1941, festival: true, cam: { kind: "ground", a: [40, 36, 12], b: [74, 52, 24], look: [-10, 0, 2] }, still: F(1941), lines: [
    { who: "narrator", text: "The last festival came in the spring of 1941.", say: "The last festival came in the spring of nineteen forty-one." },
    { who: "narrator", text: "That December, after Pearl Harbor, soldiers camped on the grounds and painted the white gate in camouflage." },
  ] },
  { id: "houses", scene: { when: "After the war", title: "Houses" }, year: 1942, to: 1985, cam: { kind: "valley", a: VILLAGE, b: WHOLE }, tail: 1.4, still: V, lines: [
    { who: "narrator", text: "After the war the orchards came out, field by field, and houses went in." },
    { who: "narrator", text: "Almost everywhere." },
  ] },
  { id: "today", scene: { when: "Today", title: "One orchard" }, year: 2026, cam: { kind: "valley", a: TOWN, b: HERITAGE }, still: V, lines: [
    { who: "narrator", text: "The city kept one orchard. In 2013 the festival came back, among its trees.", say: "The city kept one orchard. In twenty thirteen the festival came back, among its trees." },
  ] },
  { id: "invite", year: 1920, cam: { kind: "valley", a: NEAR, b: HERO }, tail: 3, still: V, lines: [
    { who: "williams", text: "Good, willing friends, we invite you to a happy country, to a sight of floral beauty and blossom bloom unsurpassed in the world.", cite: "The Pacific, March 9, 1905" },
  ] },
];
