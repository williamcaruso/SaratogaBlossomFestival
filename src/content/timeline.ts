import type { Era, Festival, Source } from "./types";

/**
 * One entry per spring, 1900–1941.
 *
 * Add what you learn to KNOWN below. Any year without an entry is shown as
 * "Records wanted". Keep a source on every claim: this is a museum.
 */

const SHF: Source = {
  label: "Saratoga Historical Foundation",
  url: "https://www.saratogahistory.com/History/called_saratoga.htm",
};
const NRHP: Source = {
  label: "National Register form, Saratoga Foothill Club",
  url: "https://npgallery.nps.gov/GetAsset/b34587e2-7a62-48aa-a8aa-964a26c272c6",
};
const OVERLAND: Source = {
  label: "F. W. Kimball, Overland Monthly, May 1912",
  url: "https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1912-05_59_5",  scan: "overland-1912-05",
};
const PROGRAM: Source = { label: "Original printed program (in the archive below)" };
const ia = (label: string, id: string, scan?: string): Source => ({ label, url: `https://archive.org/details/${id}`, scan });

export const ERAS: Era[] = [
  {
    id: "wagons",
    from: 1900,
    to: 1903,
    title: "A thanksgiving, by wagon",
    blurb: "Visitors come by narrow-gauge train to Los Gatos and are carried the last miles through the orchards in farm wagons.",
  },
  {
    id: "interurban",
    from: 1904,
    to: 1914,
    title: "The interurban years",
    blurb: "Electric cars reach Saratoga in March 1904. Crowds multiply, the Foothill Club arrives, and the festival grows pageants, queens and a governor.",
  },
  {
    id: "glen",
    from: 1915,
    to: 1926,
    title: "The Glen and the grand stage",
    blurb: "The festival moves to a natural amphitheater between Saratoga Avenue and the creek, with choruses, bands and, at its height, a symphony orchestra.",
  },
  {
    id: "last",
    from: 1927,
    to: 1941,
    title: "The last springs",
    blurb: "The record thins through the Depression. The interurban stops running, the automobile takes over, and the festival ends with the coming of war.",
  },
];

const KNOWN: Record<number, Omit<Festival, "year">> = {
  1900: {
    status: "held",
    ordinal: "First",
    date: "Tuesday, March 20",
    title: "The thanksgiving jollification",
    body: [
      "A praise service at the Christian church opened the day, with an address by the Rev. Dr. George C. Adams. Then came “a good dinner, speeches, music, athletics, games and a glad merrymaking.” Coffee was free, two barrels of soda water were promised, and cyclists were invited to bring their wheels.",
      "Wagons met the train at Los Gatos — “the Hume Ranche alone will be responsible for fifty passengers, and the Sorosis for twenty-five.”",
    ],
    facts: [
      { label: "Fare from San Francisco", value: "$1.65 round trip" },
      { label: "Dinner", value: "25¢, home-cooked" },
      { label: "Held at", value: "The school grounds on Oak Street" },
    ],
    people: [
      { role: "Committee", names: "Dr. F. S. Lowell, E. S. Williams, E. J. Lawrence, Geo. O. Kinney, John McElroy" },
      { role: "Address", names: "Rev. Dr. George C. Adams" },
    ],
    sources: [
      ia("Pacific Rural Press, 1900", "pacrurualpre59unse"),
      ia("The Pacific, Mar. 15, 1900", "the-pacific_1900-03-15_49_11", "pacific-1900-03-15"),
      ia("The Pacific, Apr. 5, 1900", "the-pacific_1900-04-05_49_14"),
      SHF,
      NRHP,
    ],
  },
  1901: {
    status: "held",
    ordinal: "Second",
    date: "March",
    title: "The festival returns",
    body: ["A printed program for the second festival survives in a California archive. We have not yet read it; the exact day is unconfirmed."],
    sources: [{ label: "Calisphere: 1901 program", url: "https://calisphere.org/item/ark:/13030/kt6n39q9xc/" }],
  },
  1902: {
    status: "held",
    ordinal: "Third Annual",
    date: "Tuesday, April 8",
    title: "Through prune orchards to Saratoga",
    body: [
      "The earliest program in our collection. Guests were met at the Los Gatos train and driven “through prune orchards to Saratoga,” dined at Kane's Hall for fifty cents, and gathered on the school grounds for literary exercises under the Hon. M. H. Myrick of San Francisco.",
      "Excursion tickets were good for a week of valley festivals: Los Gatos on April 9, Campbell on the 10th, San Jose on the 11th and 12th.",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Improvement Society" },
      { label: "Dinner", value: "50¢ at Kane's Hall" },
    ],
    people: [
      { role: "President", names: "Martin Kane" },
      { role: "Vice presidents", names: "Edwin S. Williams, Levi Scott" },
      { role: "Secretary & treasurer", names: "J. W. McElroy, W. H. Cross" },
    ],
    photo: "birdseye",
    program: "1902",
    sources: [PROGRAM],
  },
  1904: {
    status: "held",
    ordinal: "Fifth",
    date: "Spring",
    title: "The first festival by electric car",
    body: [
      "The first car of the San Jose–Los Gatos Interurban Railway reached Saratoga in March 1904, just in time. The church weekly The Pacific noted the fifth festival was “voted but not yet programmed”; a Campbell paper reported that most of that town went.",
    ],
    sources: [ia("The Pacific, Mar. 3, 1904", "pacific-san-francisco_1904-03-03_54_9", "pacific-1904-03-03"), ia("Campbell Visitor, Apr. 6, 1904", "cacblm_000027"), SHF],
  },
  1905: {
    status: "held",
    title: "Cloud and shower",
    body: ["No program or report found yet. Williams later wrote that this festival and the next were tried “by cloud and shower.”"],
    sources: [ia("The Pacific, Mar. 14, 1907", "pacific-san-francisco_1907-03-14_57_11", "pacific-1907-03-14")],
  },
  1906: {
    status: "held",
    ordinal: "Seventh Annual",
    date: "Saturday, March 17",
    title: "Blossom Day on the School House Hill",
    body: [
      "Lunches on “the School House Hill,” a chicken dinner in Kane's Hall, athletics, and music from “our young brass band.” By train and electric car the fare was “not over two dollars.” A month later the great earthquake struck.",
    ],
    sources: [ia("The Pacific, Mar. 15, 1906", "pacific-san-francisco_1906-03-15_56_11", "pacific-1906-03-15")],
  },
  1907: {
    status: "held",
    ordinal: "Eighth Annual",
    date: "Late March",
    title: "Washed to shreds",
    body: [
      "“The tremendous rain storm which washed Saratoga's Eighth Annual Blossom Festival to shreds was the culmination of eighteen stormy Saturdays.” More than a score of guests came anyway.",
    ],
    sources: [ia("The Pacific, Apr. 18, 1907", "pacific-san-francisco_1907-04-18_57_16", "pacific-1907-04-18")],
  },
  1908: {
    status: "held",
    ordinal: "Ninth Annual",
    date: "Saturday, March 28",
    title: "Eight thousand fares",
    body: [
      "The sun came back and so did everyone else. Williams thought the newspapers' estimate of 15,000 people “doubtless excessive,” but the interurban “carried more than 8,000 fares, breaking their best previous record by more than a thousand.” There were speeches, games, kite-flying, races and vaulting, and two hundred people shook hands under the Three Oaks.",
    ],
    facts: [
      { label: "Interurban fares", value: "More than 8,000" },
      { label: "Fare from San Francisco", value: "$2 round trip" },
    ],
    people: [{ role: "Address", names: "Dr. W. H. Faunce of Brown University" }],
    photo: "interurban",
    sources: [ia("The Pacific, Apr. 2, 1908", "pacific-san-francisco_1908-04-02_58_14", "pacific-1908-04-02")],
  },
  1909: {
    status: "held",
    date: "March 27",
    title: "Blossom day",
    body: ["A farm paper announced that the “annual blossom day festival will be held at Saratoga March 27.” No report of the day found yet."],
    sources: [ia("Pacific Rural Press, 1909", "pacruralpres7778unse")],
  },
  1911: {
    status: "held",
    date: "Saturday, April 8",
    title: "A late bloom",
    body: ["First announced for April 1, then advertised with $2.50 excursion tickets for April 8. We do not yet know why it moved."],
    sources: [ia("Campbell Interurban Press, Mar. 24, 1911", "cacblm_000273"), ia("Oakland Tribune, Apr. 5, 1911", "oakland-tribune-1911-04-05", "tribune-1911-04-05")],
  },
  1912: {
    status: "held",
    ordinal: "Thirteenth Annual",
    date: "Saturday, March 23",
    title: "The Pageant of Early California Life",
    body: [
      "“Conducted on a much more magnificent scale” than the twelve before it, wrote the Overland Monthly. A pageant, proposed by the women of the Foothill Study Club, paraded California's past through the village. The county sheriff, Arthur B. Langford, rode at its head dressed as a Mexican ranchero; behind him came Mission padres following a rustic cross, Spanish señoritas, and prospectors with pack horses, two of whom had themselves crossed the plains in 1846.",
      "In a prairie schooner drawn by a yoke of oxen sat Sarah Brown, daughter of John Brown of Harper's Ferry, “attired in a simple calico dress and sunbonnet the same as she appeared while crossing the plains in 1864.”",
      "Girls of the Austin, Saratoga and Moreland schools danced on the Green and showered it with petals from horns of plenty. The next morning brought the first Blossom Sunday, held in an open amphitheater, and a week later the village planted a live oak in the school grounds in Williams's honor.",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Improvement Association" },
      { label: "Hours", value: "10 a.m. to 4 p.m." },
      { label: "Getting there", value: "“70 minutes from San Francisco”" },
    ],
    people: [
      { role: "President", names: "J. A. Kerr" },
      { role: "Secretary & treasurer", names: "B. E. Knapp, E. E. Melone" },
      { role: "Vice-presidents", names: "James D. Phelan, C. W. Mann, Mrs. J. E. Bell, C. J. Kuhn" },
      { role: "Heading the pageant", names: "Sheriff Arthur B. Langford" },
      { role: "In the covered wagon", names: "Sarah Brown" },
      { role: "Children's songs", names: "Mrs. Fred Otis, Mothers' Club of the Pageant Committee" },
    ],
    photo: "wagons",
    program: "1912",
    sources: [PROGRAM, OVERLAND, NRHP],
  },
  1913: {
    status: "held",
    ordinal: "Fourteenth Annual",
    date: "Saturday, March 29",
    title: "Queen Margaret and the Prune Blossoms",
    body: [
      "A children's Blossom Fête on the Green: Queen Margaret was escorted from her chariot to her throne by six maids of honor, followed by drills from the knights and maids of the Prune Blossoms, a maypole, a Grecian dance and a butterfly drill.",
      "At 7:30 that evening came an automobile parade, with a cash prize for the best-decorated car.",
    ],
    people: [
      { role: "President", names: "B. E. Knapp" },
      { role: "Secretary & treasurer", names: "Walter McCausland, E. C. Stamper" },
      { role: "Fête directed by", names: "Mr. Loosemore, Miss Marion Smith, Miss Georgia McCrone" },
    ],
    photo: "children",
    program: "1913",
    sources: [PROGRAM, ia("Oakland Tribune, Mar. 29, 1913", "oakland-tribune-1913-03-29", "tribune-1913-03-29")],
  },
  1914: {
    status: "held",
    ordinal: "Fifteenth Annual",
    date: "Saturday, March 21",
    title: "The governor comes",
    body: ["Governor Hiram Johnson was the honored guest and gave the oration. Newspapers reported a 32-piece band greeting excursionists at the Saratoga station at nine in the morning.", "Games and music “preceded the parade of the ships of nations through the Panama canal. The ships were represented by automobiles bedecked in blossoms and driven along a deep ditch representing the canal.”"],
    people: [{ role: "Orator", names: "Gov. Hiram Johnson" }],
    photo: "float-1914",
    sources: [NRHP, ia("Oakland Tribune, Mar. 22, 1914", "oakland-tribune-1914-03-22", "tribune-1914-03-22")],
  },
  1915: {
    status: "undocumented",
    title: "No date found. The Foothill Club's new clubhouse rose on the old Village Green this year, and the festival moved to the Glen.",
    sources: [NRHP],
  },
  1916: {
    status: "held",
    date: "Saturday, March 18",
    title: "In the Glen",
    body: ["Reported in the Campbell paper. No program found yet."],
    sources: [ia("Campbell Interurban Press, 1916", "cacblm_000464")],
  },
  1917: {
    status: "held",
    ordinal: "“Seventeenth annual,” by the Tribune's count",
    date: "Saturday, March 24",
    title: "Blossom Day, two weeks before the war",
    body: [
      "First announced for March 17, the festival was put back a week in the hope “that the valley will be a mass of bloom by that time.” The Stanford band of forty pieces and exercises by schoolchildren opened the afternoon.",
      "Ray Lyman Wilbur, president of Stanford, gave the address, on “The International Questions Confronting America.” He “took a strong stand for the entente allies and for war if necessary.” The United States declared war thirteen days later.",
      "The new Prune and Apricot Association drove to the festival in procession: “there being 750 autos in the procession when it arrived.”",
    ],
    people: [{ role: "Speaker", names: "Ray Lyman Wilbur, president of Stanford University" }],
    photo: "candy-kids-1917",
    photos: ["auto-party-1917"],
    sources: [
      ia("Oakland Tribune, Mar. 24 & 25, 1917", "oakland-tribune-1917-03-25"),
      ia("Campbell Interurban Press, Mar. 16 & 30, 1917", "cacblm_000519"),
      ia("Richmond Terminal, Mar. 9, 1917", "cric_007393"),
    ],
  },
  1918: {
    status: "held",
    date: "March",
    title: "A wartime program",
    body: ["A printed program dated March 1918 survives, so a festival was at least planned in the last spring of the war. Its founder died that November, by the one record we have."],
    sources: [{ label: "Calisphere: 1918 program", url: "https://calisphere.org/item/41cdeae6d3f810894d88d3c85c57296b/" }],
  },
  1919: {
    status: "held",
    date: "Saturday, April 5",
    title: "The Festival Chorus",
    body: [
      "“Thousands of spectators crowded the hillsides and the flat below.” A massed Festival Chorus in white, directed by Captain Festyn Davies, “noted Welsh tenor,” filled the grandstand while the San José Municipal Band played before the stage.",
    ],
    people: [
      { role: "Chorus director", names: "Captain Festyn Davies" },
      { role: "Photographer", names: "E. R. Freeman" },
    ],
    photo: "chorus-1919",
    sources: [{ label: "Photograph captions, reproduced from a published history" }],
  },
  1920: {
    status: "undocumented",
    title: "The Oakland Museum holds negatives filed as “Saratoga blossom festival, 1920.”",
    sources: [{ label: "Oakland Museum of California", url: "https://portal.museumca.org/catalog/4b53f307-a40d-4144-b3c9-3192e3bc6a0e" }],
  },
  1921: { status: "undocumented", title: "Mentioned in the Campbell paper in February; no date found." },
  1922: {
    status: "held",
    date: "Weekend of April 1–2",
    title: "“The big news”",
    body: ["Town historian Willys Peck, reading the paper of March 31, 1922: “The big news was the Saratoga Blossom Festival scheduled that weekend.”"],
    sources: [ia("Willys Peck, Saratoga Stereopticon", "saratogastereopt0000peck")],
  },
  1923: {
    status: "held",
    date: "Late March",
    title: "Host to thousands",
    body: ["“Saratoga played host to thousands,” the Campbell paper reported."],
    sources: [ia("Campbell Interurban Press, 1923", "cacblm_000701")],
  },
  1924: {
    status: "held",
    date: "March 22–23",
    title: "The crowning of twenty-five years",
    body: ["A two-day jubilee, billed as “the crowning of 25 years.” A valley-wide blossom celebration was proposed to lead into it."],
    sources: [ia("Campbell Interurban Press, 1924", "cacblm_000750")],
  },
  1925: {
    status: "held",
    date: "March 21–22",
    title: "Two days again",
    body: ["Announced in the Campbell paper. No program found yet."],
    photo: "orchards-1925",
    sources: [ia("Campbell Interurban Press, 1925", "cacblm_000804")],
  },
  1926: {
    status: "held",
    date: "March",
    title: "A symphony in the orchard",
    body: [
      "“Probably the high point,” in the Historical Foundation's words: the San Francisco Symphony Orchestra, directed by Alfred Hertz, played a concert in the natural amphitheater on Saratoga Avenue.",
    ],
    people: [{ role: "Conductor", names: "Alfred Hertz, San Francisco Symphony Orchestra" }],
    sources: [SHF],
  },
  1927: {
    status: "held",
    ordinal: "28th Annual",
    date: "Saturday, March 26",
    title: "A chorus from all around the bay",
    body: ["“San Francisco and all the bay communities will be represented in the chorus of the fiesta, which will be featured with music,” The Billboard reported. LeRoy V. Brandt, the San Jose organist, was musical director."],
    people: [{ role: "Musical director", names: "LeRoy V. Brandt" }],
    sources: [{ label: "The Billboard, Feb. 26, 1927, p. 86", url: "https://archive.org/details/sim_billboard_1927-02-26_39_9", scan: "billboard-1927-02-26" }],
  },
  1928: { status: "undocumented", title: "A county budget line reads “Saratoga Blossom Festival, $1000.”", sources: [ia("Campbell Interurban Press, 1928", "cacblm_000939")] },
  1929: {
    status: "held",
    ordinal: "30th Annual",
    date: "March 23–24",
    title: "A pageant and a play",
    body: ["Announced on March 9 by the committee of arrangements: two days, with “a pageant and play” as the features of the program."],
    sources: [{ label: "The Billboard, Mar. 16, 1929, p. 69", url: "https://archive.org/details/sim_billboard_1929-03-16_41_11", scan: "billboard-1929-03-16" }],
  },
  1930: {
    status: "held",
    date: "A Sunday, set by the bloom",
    title: "One day instead of two",
    body: [
      "“Breaking a custom of decades the 1930 Blossom Festival will be a one-day affair,” by decision of the Saratoga Blossom Festival Association. A single Sunday, it was believed, would draw a larger crowd. “The date will depend upon the progress of the blossoms. A program of music and speaking will be arranged.”",
    ],
    facts: [{ label: "Organized by", value: "Saratoga Blossom Festival Association" }],
    sources: [{ label: "The Billboard, Feb. 15, 1930, p. 68", url: "https://archive.org/details/sim_billboard_1930-02-15_42_7", scan: "billboard-1930-02-15" }],
  },
  1931: {
    status: "held",
    date: "March",
    title: "Caught on film",
    body: [
      "The only moving pictures we know of: dancers in white on a stage of garlanded columns, a hillside of spectators, and a field of parked automobiles where the interurban crowds once walked.",
    ],
    film: true,
    sources: [{ label: "Pioneers Film Archive, California Pioneers of Santa Clara County", url: "https://www.californiapioneers.com/" }],
  },
  1933: {
    status: "held",
    date: "Saturday, about April 1",
    title: "Played in luck",
    body: ["The festival “played in luck this year,” with prune and cherry in bloom together. The interurban had made its last run through Saratoga that March."],
    sources: [ia("Campbell Interurban Press, 1933", "cacblm_001205"), SHF],
  },
  1934: {
    status: "held",
    date: "March: “Blossom Week”",
    title: "A crown among the trees",
    body: [
      "On Saturday, March 17, the San Francisco Examiner's city desk sent photographer H. Ellwood to the “Blossom Week festival at Saratoga.” He was out from 10:15 until 4:30 and came back with these negatives: a young woman crowned among the blossoming trees, and the orchards themselves.",
      "His slip names Shirley Johnstone, Virginia Kent, Sibyl Lords and Burt Lyon. That spring the Los Gatos High School band also “performed for community affairs such as … the Blossom Festival.”",
    ],
    facts: [
      { label: "Photographed", value: "Saturday, March 17" },
      { label: "Named on the slip", value: "Shirley Johnstone, Virginia Kent, Sibyl Lords, Burt Lyon" },
    ],
    photo: "crowning-1934",
    photos: ["crowned-1934", "orchard-trees-1934", "orchard-valley-1934", "slip-1934"],
    sources: [
      { label: "San Francisco Examiner negative file 92260.05, with assignment slip" },
      ia("Los Gatos High School yearbook, 1934", "classmates-yearbook-6207-1934-los-gatos-high-school"),
    ],
  },
  1935: {
    status: "held",
    date: "Sunday, March 17",
    title: "The “Santa Clara Blossom Festival”",
    body: ["Photographed for the San Francisco Examiner."],
    sources: [{ label: "Calisphere: Examiner photograph", url: "https://calisphere.org/item/440fbc0cde1c5e6e6d45b23831ddb5d0/" }],
  },
  1936: {
    status: "held",
    date: "March 21–22",
    title: "Another Examiner spring",
    body: ["Listed in a statewide calendar and photographed again for the Examiner."],
    sources: [{ label: "Calisphere: Examiner photograph", url: "https://calisphere.org/item/f3372ec9f04bf19abf966a5dd708fa47/" }],
  },
  1937: { status: "undocumented", title: "A magazine bills a “Santa Clara Valley Blossom Festival” at Saratoga for April 4; the year is not confirmed." },
  1939: {
    status: "held",
    date: "Sunday, April 2",
    title: "“The annual Saratoga Blossom Festival”",
    body: ["“April 2 has been set,” the Campbell paper announced."],
    sources: [ia("Campbell Press, 1939", "cacblm_001514")],
  },
  1940: { status: "undocumented", title: "An April newspaper mentions the “annual Saratoga Blossom Festival”; no details yet. One source gives this as the final year." },
  1941: {
    status: "held",
    ordinal: "The last",
    date: "A Sunday in March",
    title: "The white and gold gate",
    body: [
      "The last festival “as such” was held in the spring of 1941, behind “a large, pillared entrance gate, white with gold lettering” on Saratoga Avenue.",
      "After Pearl Harbor that December, two batteries of field artillery camped on the festival grounds and painted the arch in camouflage brown and green. “So ended the formal trappings of the celebration.”",
    ],
    sources: [SHF],
  },
};

export const FESTIVALS: Festival[] = Array.from({ length: 1941 - 1900 + 1 }, (_, i) => {
  const year = 1900 + i;
  return {
    year,
    ...(KNOWN[year] ?? {
      status: "undocumented" as const,
      title: "We have not yet found a record of this spring.",
    }),
  };
});

/** What came after 1941. */
export const AFTER = [
  { year: "1951", text: "A Blossom Festival “by that name” is staged once more, with a parade on April 14." },
  { year: "1956", text: "Saratoga votes to incorporate as a city." },
  { year: "1960s", text: "Orchards across the valley give way to homes and industry. The Valley of Heart's Delight becomes Silicon Valley." },
  { year: "1972–77", text: "The city buys the land that becomes the Heritage Orchard, to be kept in perpetuity." },
  { year: "2013", text: "The Blossom Festival returns, among the trees of the Heritage Orchard." },
];
