import type { Source } from "./types";

export const ORIGIN: {
  title: string;
  lede: string;
  story: string[];
  quote: { text: string; cite: string };
  sources: Source[];
} = {
  title: "It began as a thank-you for rain",
  lede: "In the spring of 1899, in the second year of a statewide dry spell, a minister watched clouds gather over his hillside home. A drenching rain followed. He decided the village should say thank you.",
  story: [
    "He was the Rev. Edwin Sidney Williams, a Congregationalist whose initials had earned him the nickname “Everlasting Sunshine.” From his home, Three Oaks, he planned what he called a “thanksgiving jollification” for the following spring, when the orchards that carpeted the foothills would be in flower. Guests, he later wrote, were invited “to come and rejoice that the droughts passed by and the showers came again.”",
    "The first Blossom Festival was held on Tuesday, March 20, 1900. The Southern Pacific sold a round trip from San Francisco for $1.65; the 8:15 narrow-gauge train carried visitors to Los Gatos, where Saratoga's “clean farm and fruit wagons” were waiting. Four carloads stepped off, and a call went out for more wagons. They were driven through Glen Una Ranch, then called the world's largest prune orchard, to a village wearing “welcome” badges, pinned on that morning at a thanksgiving service in the little Christian church. Then came a home-cooked dinner, speeches, music, games and open house at most homes in town. The drought, Williams said, “was as real as the plague at Oberammergau.”",
    "Its success revived the village's dormant Improvement Association, which made the festival its yearly work. For the next four decades, with rare interruptions, Saratoga set a date by the bloom and sent out its invitation.",
  ],
  quote: {
    text: "Ask the ribboned folk questions. We are among you as those who serve.",
    cite: "Printed in the program of the third festival, 1902",
  },
  sources: [
    { label: "Overland Monthly, May 1912", url: "https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1912-05_59_5", scan: "overland-1912-05" },
    { label: "Saratoga Historical Foundation, “A Town Called Saratoga”", url: "https://www.saratogahistory.com/History/called_saratoga.htm" },
    { label: "The Pacific, March 15 & April 5, 1900", url: "https://archive.org/details/the-pacific_1900-03-15_49_11", scan: "pacific-1900-03-15" },
    { label: "The Occident, March 14, 1900", url: "https://archive.org/details/per_occident_the-occident_1900-03-14", scan: "occident-1900-03-14" },
    { label: "The Pacific, March 14, 1907", url: "https://archive.org/details/pacific-san-francisco_1907-03-14_57_11", scan: "pacific-1907-03-14" },
  ],
};

export const STATS: {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  format?: boolean;
  label: string;
}[] = [
  { value: 1900, format: false, label: "The first festival: Tuesday, March 20" },
  { value: 42, from: 0, label: "Springs from the first festival to the last, in 1941" },
  { value: 8000, from: 0, suffix: "+", label: "Interurban fares into Saratoga on festival day, 1908, a record" },
  { value: 50000, from: 0, label: "Visitors in 1921, by a newspaper headline that counted the whole valley" },
];

/** The running order of the third festival, from its printed program. */
export const DAY_1902 = {
  intro:
    "The third festival fell on a Tuesday. Guests came down from San Francisco and Oakland by train to Los Gatos, the nearest station until the electric cars reached Saratoga in 1904. There the village's own teams and wagons were waiting to carry them the last miles through the orchards, and then it fed everyone who came.",
  steps: [
    {
      time: "9 a.m.",
      what: "Committees meet at the Methodist Episcopal church",
      detail: "“To complete preparation.” Twelve committees, from Flowers to Congress Water.",
    },
    {
      time: "10:40",
      what: "Meet the train at Los Gatos",
      detail: "“…and bring guests through prune orchards to Saratoga.” The Teams committee supplied the wagons.",
    },
    {
      time: "Noon",
      what: "Dinner at Kane's Hall, fifty cents",
      detail:
        "Lemonade and pure water at the W.C.T.U. room on Main Street; coffee and tea, five cents a cup, at Mrs. Grover's. Congress water, from the mineral springs, free: “Ask for it.”",
    },
    {
      time: "1 p.m.",
      what: "Literary exercises on the school grounds",
      detail:
        "Led by the Hon. M. H. Myrick of San Francisco, with singing, a reading, prayer, a welcome from Rev. W. H. Cross and “short, lively speeches by invited guests.”",
    },
    {
      time: "2:30",
      what: "Athletics, swings and games",
      detail: "“…and fun alive for the children.” A wreath of blossoms went to the author of the best original conundrum about the festival.",
    },
    {
      time: "3:15",
      what: "The narrow-gauge train leaves Los Gatos",
      detail: "For those who could not stay.",
    },
    {
      time: "5 p.m.",
      what: "The special train departs",
      detail:
        "Connecting for San Francisco and Oakland. The day closed with the Doxology, “America,” and the “California Hymn” written by Mrs. L. M. Howard.",
    },
  ],
};
