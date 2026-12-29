/**
 * How each spring is staged in the 3D valley. `real` is what the record gives us
 * (see timeline.ts for the sources); `guess` is what we had to fill in.
 */
export type Ground = "school" | "green" | "glen" | "knolls";
export type Prop = "balloon" | "kites" | "maypole" | "throne" | "pageant" | "ships" | "horn" | "stand" | "gate" | "bower" | "flag" | "games" | "indoors" | "autos" | "planting";
export type Show = {
  ground: Ground;
  /** The newspapers or programs say it was here that year. */
  sure: boolean;
  /** People there, and whether the number is on record. */
  crowd: number;
  counted: boolean;
  sky: "sun" | "cloud" | "rain" | "wind";
  stage: "none" | "platform" | "tiers" | "columns";
  chorus: number;
  band: number;
  dancers: number;
  props: Prop[];
  real: string;
  guess: string;
  /** The stage is known from a photograph, a film or a full description. */
  seen?: boolean;
};

/** Years whose stage we know from a photograph, a film or a full description. */
const SEEN = "where everything stood", PLACE: Record<Ground, string> = { school: "the look of the school house and where everything stood", green: SEEN, glen: "the stage, the parked cars and where everything stood", knolls: "the stage, the parked cars and where everything stood" };
const s = (ground: Ground, sure: boolean, crowd: number, counted: boolean, o: Partial<Show> & { real: string }): Show => ({
  ground, sure, crowd, counted, sky: "sun", stage: ground === "school" ? "platform" : ground === "knolls" ? "columns" : "tiers", chorus: 0, band: 0, dancers: 0, props: [],
  guess: [!sure && "the ground", !counted && "the size of the crowd", o.seen ? SEEN : PLACE[ground]].filter(Boolean).join(", "), ...o,
});

export const SHOWS: Record<number, Show> = {
  1900: s("school", true, 600, false, { props: ["games"], real: "Farm wagons from the Los Gatos train, speeches and games on the Oak Street school grounds." }),
  1901: s("school", true, 2000, true, { props: ["games"], real: "A sunny day, two thousand people, and athletes from Stanford and Santa Clara." }),
  1902: s("school", true, 2000, false, { real: "Guests driven through the prune orchards to exercises on the school grounds." }),
  1903: s("school", false, 3000, false, { props: ["games", "balloon"], real: "Perfect weather, sports, and the promise of a balloon. We do not know if it rose, so here it waits on its rope." }),
  1904: s("school", false, 5000, true, { real: "The first festival by electric car. Three papers counted four to six thousand people." }),
  1905: s("school", true, 1000, true, { sky: "cloud", real: "Cloud and shower. More than a thousand came, and the rain drove them into the school house." }),
  1906: s("school", true, 3000, false, { band: 14, props: ["games"], real: "Lunches on the School House Hill, with athletics and the village\u2019s own young brass band." }),
  1907: s("school", false, 20, true, { sky: "rain", real: "A downpour washed the day to shreds. Little more than a score of guests came." }),
  1908: s("school", false, 8000, true, { props: ["kites", "games"], real: "Kite-flying, races and vaulting. The electric cars carried more than 8,000 fares." }),
  1909: s("school", false, 5000, false, { real: "Only a railroad notice survives for the day itself." }),
  1910: s("school", false, 3000, false, { sky: "wind", props: ["games"], real: "A windy day, with races and drives through the orchards." }),
  1911: s("school", false, 4000, false, { real: "Put back a week to wait for the trees." }),
  1912: s("green", true, 6000, false, { stage: "none", dancers: 24, props: ["pageant"], real: "Covered wagons, an ox team and riders in the Pageant of Early California Life, and schoolgirls dancing on the Green." }),
  1913: s("green", true, 5000, false, { stage: "none", dancers: 16, props: ["maypole", "throne"], real: "Queen Margaret\u2019s throne, her six maids and a maypole on the Green." }),
  1914: s("green", false, 6000, false, { stage: "platform", band: 32, props: ["ships"], real: "Cars dressed as ships, driven down a ditch that stood for the Panama Canal, and a band of 32." }),
  1915: s("glen", false, 25000, true, { stage: "platform", real: "Rained off in March and held later. A newspaper recalled 25,000 people." }),
  1916: s("glen", true, 8000, false, { chorus: 100, props: ["games"], real: "A hundred voices in the natural amphitheater." }),
  1917: s("glen", false, 10000, false, { chorus: 40, props: ["autos"], real: "The fruit growers\u2019 procession of 750 automobiles." }),
  1918: s("glen", false, 3000, false, { band: 30, props: ["flag"], stage: "platform", real: "A wartime Sunday: a service flag, a sermon and a military band from Camp Fremont." }),
  1919: s("glen", true, 8000, false, { seen: true, chorus: 200, band: 24, real: "The Festival Chorus in white, the San Jos\u00e9 Municipal Band before the stage, crowds on the hillsides. Drawn from the photographs." }),
  1920: s("glen", true, 10000, true, { seen: true, chorus: 150, props: ["autos"], real: "Ten thousand guests, a chorus from eleven towns and a line of cars said to be three miles long." }),
  1921: s("glen", true, 15000, true, { seen: true, chorus: 250, props: ["autos"], real: "About 15,000 in the amphitheater and a chorus of 250. Drawn with the help of the film." }),
  1922: s("glen", true, 10000, true, { chorus: 70, band: 30, props: ["horn", "autos"], real: "Radio concerts through a sixteen-foot horn. One paper counted 15,000, another 5,000." }),
  1923: s("glen", false, 8000, false, { chorus: 120, band: 40, props: ["autos", "games"], real: "Carrie Jacobs-Bond at the piano for \u201cA Perfect Day,\u201d with a chorus and orchestra." }),
  1924: s("glen", false, 10000, false, { chorus: 120, props: ["throne", "autos"], real: "The silver jubilee and its queen, Eveleen Allen, who was crowned two days before in San Jose." }),
  1925: s("glen", false, 10000, true, { chorus: 120, band: 40, props: ["autos"], real: "A new cantata, a forty-piece orchestra and an audience put at 10,000." }),
  1926: s("glen", false, 12000, false, { chorus: 200, band: 80, props: ["autos"], real: "The San Francisco Symphony in the open air, with the Festival Chorus." }),
  1927: s("school", true, 400, true, { sky: "rain", stage: "none", props: ["indoors"], real: "Rain again. The program went indoors, to the school auditorium, for several hundred people." }),
  1928: s("knolls", true, 8000, false, { seen: true, sky: "cloud", band: 50, dancers: 40, props: ["autos"], real: "A new ground by Fruitvale Avenue: the stage and its Grecian pillars on one knoll, the audience on the other, and a band of fifty." }),
  1929: s("knolls", true, 9000, true, { seen: true, sky: "cloud", band: 40, dancers: 100, props: ["bower", "autos"], real: "A hundred dancers under a rift in the clouds, a leafy bower to walk through, and 8,000 to 10,000 people." }),
  1930: s("knolls", false, 8000, false, { props: ["autos"], real: "One Sunday instead of two days, with music and speaking." }),
  1931: s("knolls", false, 8000, false, { seen: true, dancers: 40, props: ["autos"], real: "Dancers in white among garlanded columns and a field of parked cars. Drawn from the film." }),
  1932: s("knolls", false, 5000, false, { dancers: 40, props: ["autos"], real: "A ballet, \u201cThe Enchanted Hill,\u201d on a knoll above the valley." }),
  1933: s("knolls", false, 6000, false, { band: 30, dancers: 100, props: ["autos"], real: "Ideal weather, the municipal band and a ballet of a hundred girls. The electric cars had just stopped running." }),
  1934: s("knolls", false, 4000, false, { stage: "columns", props: ["throne", "autos"], real: "A young woman crowned among the blossoming trees. Drawn from the Examiner\u2019s photographs." }),
  1935: s("knolls", false, 4000, false, { dancers: 40, props: ["autos"], real: "Mrs. Johnston\u2019s dance pupils on the Saturday." }),
  1936: s("knolls", false, 4000, false, { props: ["autos"], real: "The crowd on the hillside, as in the Examiner\u2019s photograph." }),
  1937: s("glen", true, 3000, true, { stage: "columns", chorus: 40, dancers: 12, props: ["stand", "autos"], real: "Three thousand in Festival Glen, a men\u2019s chorus, and a very large hot dog stand on top of the knoll." }),
  1938: s("glen", false, 3000, false, { stage: "columns", dancers: 24, props: ["autos"], real: "Music and a blossom ballet, a week late." }),
  1939: s("glen", false, 3000, false, { stage: "columns", props: ["autos"], real: "Only the date is on record: Sunday, April 2." }),
  1940: s("glen", true, 3000, true, { stage: "columns", props: ["autos"], real: "Some 3,000 people at Festival Glen." }),
  1941: s("glen", true, 3000, false, { stage: "columns", chorus: 60, band: 24, props: ["gate", "autos"], real: "The white gate with gold letters on Saratoga Avenue, and the last festival. We have found no report from the day itself." }),
};

export const GROUND_NAMES: Record<Ground, string> = {
  school: "The Oak Street school grounds",
  green: "The village Green",
  glen: "Festival Glen, off Saratoga Avenue",
  knolls: "The knolls near Fruitvale Avenue",
};
