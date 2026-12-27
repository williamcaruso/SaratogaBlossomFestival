/**
 * The narrated story: a short film made of the museum's own material.
 *
 * Each line is spoken as one sentence and shown as a caption, so write for the
 * ear: spell out sums of money and keep sentences short. Every fact here is
 * also in the galleries, with its source.
 */
export type Beat =
  | "sun" | "rain" | "rainbow" | "birds" | "train" | "wagon" | "storm" | "cars"
  | "maypole" | "butterflies" | "bunting" | "houses" | "burst"
  | { count: number; label: string }
  | { ticket: string; small: string };

export type Scene = {
  id: string;
  /** Small label above the title, usually the year. */
  kicker: string;
  title: string;
  /** "branch" draws the blossom branch; otherwise a photo id from content/archive.ts or a path. */
  art: "branch" | { photo: string } | { src: string; alt: string; credit: string };
  /** Optional animated overlay that runs for the whole scene. */
  fx?: "rain" | "tram" | "notes";
  /**
   * One entry per line: a small moving picture that plays while that line is spoken.
   * Keep each one true to the line it sits beside.
   */
  beats?: (Beat | null)[];
  /** Which blossom opens in the corner. */
  sprig?: "prune" | "apricot" | "cherry" | "almond" | "peach" | "pear";
  lines: string[];
};

/**
 * Narration. Leave false to run on captions alone. When recorded audio is
 * ready, put one file per line at public/story/audio/<scene id>-<line number>.mp3
 * (for example rain-1.mp3) and set this to true.
 */
export const STORY_AUDIO = true;

export const STORY: Scene[] = [
  {
    id: "valley",
    beats: ["birds", "burst", "bunting"],
    kicker: "A story in ten scenes",
    title: "The Saratoga Blossom Festival",
    art: "branch",
    lines: [
      "At the foot of the Santa Cruz Mountains there was once a valley of orchards.",
      "Every spring the trees bloomed together, pink and white, from the hills to the bay.",
      "And every spring, for forty-two years, one small village invited the world to come and see.",
    ],
  },
  {
    id: "rain",
    beats: ["sun", "sun", "rain", "rainbow"],
    sprig: "almond",
    kicker: "1899",
    title: "A thank-you for rain",
    art: { photo: "birdseye" },
    lines: [
      "It began with a drought.",
      "For two dry years the vineyards in the foothills withered, but the orchards held on.",
      "When the rain came back, a minister named Edwin Sidney Williams decided the village should say thank you.",
      "His initials had earned him a nickname: Everlasting Sunshine.",
    ],
  },
  {
    id: "first",
    beats: ["bunting", { ticket: "$1.65", small: "San Francisco to Saratoga · round trip" }, "train", "burst"],
    sprig: "prune",
    kicker: "March 20, 1900",
    title: "The first festival",
    art: { photo: "postcard" },
    lines: [
      "The first Blossom Festival fell on a Tuesday.",
      "A round trip from San Francisco cost a dollar sixty-five.",
      "Visitors rode the narrow-gauge train to Los Gatos, where Saratoga's farm wagons were waiting to carry them through the prune orchards.",
      "They found a village wearing welcome badges, a good dinner, speeches, music and games.",
    ],
  },
  {
    id: "interurban",
    beats: [null, "storm", "rainbow", { count: 8000, label: "fares in a single day, and more" }],
    fx: "tram",
    sprig: "apricot",
    kicker: "1904 – 1908",
    title: "The electric cars",
    art: { photo: "interurban" },
    lines: [
      "In 1904 the electric railway reached Saratoga, and the crowds multiplied.",
      "In 1907 a tremendous storm washed the festival out.",
      "The next year the sun came back, and so did everyone else.",
      "The cars carried more than eight thousand fares in a single day.",
    ],
  },
  {
    id: "pageant",
    beats: ["bunting", null, "wagon", { count: 100000000000, label: "blossoms, by Williams\u2019s arithmetic" }],
    sprig: "peach",
    kicker: "1912",
    title: "The pageant",
    art: { photo: "wagons" },
    lines: [
      "The thirteenth festival paraded all of California's past through the village.",
      "The county sheriff rode at its head, dressed as a ranchero.",
      "In a covered wagon drawn by oxen sat Sarah Brown, daughter of John Brown of Harper's Ferry, in the calico dress she had worn crossing the plains.",
      "That year Williams did some arithmetic. The valley, he said, held a hundred billion blossoms: enough to pave a path around the world.",
    ],
  },
  {
    id: "children",
    beats: ["butterflies", "maypole", "cars"],
    sprig: "cherry",
    kicker: "1913",
    title: "Queen Margaret and her court",
    art: { photo: "children" },
    lines: [
      "The next spring belonged to the children.",
      "Queen Margaret was led from her chariot to her throne, attended by the knights and maids of the Prune Blossoms.",
      "There was a maypole, a butterfly drill, and after dark a parade of decorated automobiles.",
    ],
  },
  {
    id: "glen",
    beats: ["birds", null, "burst"],
    fx: "notes",
    sprig: "pear",
    kicker: "1919 – 1926",
    title: "The grand stage",
    art: { photo: "chorus-1919" },
    lines: [
      "The festival outgrew the village green and moved to a natural amphitheater beside the creek.",
      "In 1919 thousands crowded the hillsides to hear a massed chorus in white.",
      "And in 1926 the San Francisco Symphony played a concert among the orchards.",
    ],
  },
  {
    id: "last",
    beats: [null, "burst", null, null],
    sprig: "prune",
    kicker: "1927 – 1941",
    title: "The last springs",
    art: { photo: "orchards-1925" },
    lines: [
      "Then came the Depression. In 1930 the festival was cut from two days to one.",
      "Its date was still set the old way: by the progress of the blossoms.",
      "The last festival was held in the spring of 1941, behind a white and gold gate.",
      "That December, after Pearl Harbor, soldiers camped on the grounds and painted the gate in camouflage.",
    ],
  },
  {
    id: "after",
    beats: [null, "houses", null],
    sprig: "almond",
    kicker: "After the war",
    title: "The valley changes",
    art: { photo: "phelan-1913" },
    lines: [
      "After the war, the Valley of Heart's Delight became Silicon Valley.",
      "The orchards disappeared under houses and offices.",
      "Almost all of them.",
    ],
  },
  {
    id: "today",
    beats: ["burst", "bunting", "butterflies"],
    sprig: "apricot",
    kicker: "Today",
    title: "The orchard is still here",
    art: {
      src: "/today/blossom-sky.jpg",
      alt: "A twig of white blossom against a clear blue sky.",
      credit: "Photograph by Somesh Kumar",
    },
    lines: [
      "In the middle of Saratoga, the city kept one: the Heritage Orchard, some nine hundred apricot, prune and cherry trees.",
      "In 2013 the Blossom Festival came back, among those trees.",
      "Go in March, stand in the orchard, and see it for yourself.",
    ],
  },
];
