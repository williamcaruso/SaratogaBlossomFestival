import type { Era, Festival, Source } from "./types";

/**
 * One entry per spring, 1900–1941.
 *
 * Add what you learn to KNOWN below. Any year without an entry is shown as
 * "No record". Keep a source on every claim: this is a museum.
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
      "Wagons met the train at Los Gatos: “the Hume Ranche alone will be responsible for fifty passengers, and the Sorosis for twenty-five.”",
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
    photo: "sorosis-house",
    photos: ["sorosis-entry"],
    sources: [
      { label: "Sourisseau Academy: Fred W. Crandall Photographs", url: "https://webkiosk.sourisseauacademy.org/objects-1/portfolio?records=12&query=Portfolios%20%3D%20%22212%22&sort=0" },
      ia("Pacific Rural Press, 1900", "pacrurualpre59unse", "pacrurualpre59unse"),
      ia("The Pacific, Mar. 15, 1900", "the-pacific_1900-03-15_49_11", "pacific-1900-03-15"),
      ia("The Pacific, Apr. 5, 1900", "the-pacific_1900-04-05_49_14", "the-pacific-1900-04-05-49-14"),
      SHF,
      NRHP,
    ],
  },
  1901: {
    status: "held",
    ordinal: "Second",
    date: "Friday, March 15",
    title: "“Another Blossom Festival”",
    body: [
      "The Improvement Association “voted unanimously to invite our friends about the Bay to another Blossom Festival. The memory of our first experiment last year is very pleasant.” Williams was plain about the purpose: “The leading motive in this Blossom Festival is religious.”",
      "The day was sunny. “Our county papers claimed an attendance of thousands,” more than 150 came down from the cities, athletes from Stanford and Santa Clara competed, and the books balanced.",
      "The printed program survives. Guests were welcomed at the school house at 11:30 and dined at Kane's Hall at noon, with lunches at Cloud's Hall. Music and speaking followed at one o'clock, athletics at two, and the “farewell to the guests” at 2:30. The village kept the evening for itself, with an entertainment at Kane's Hall by the school children and the Congregational Sunday School Orchestra.",
      "Someone who went wrote the date in pencil on their copy: “Mar. 14 – 1901.” The newspapers settle it as the 15th. “Saratoga's second annual blossom fete to-day was a grand success,” the San Francisco Call's report from San Jose said on Friday, March 15. “Two thousand persons, including a large delegation from San Francisco and Oakland, visited the little village.”",
    ],
    people: [
      { role: "President", names: "“Our President Pendleton,” of the Improvement Association" },
      { role: "Athletics", names: "Edwin McCarthy" },
      { role: "Soloist", names: "Milton Lawrence, with Miss Emily Baker, accompanist" },
      { role: "Address", names: "C. W. Wooster, of San Jose" },
    ],
    program: "1901",
    sources: [{ label: "San Francisco Call, Mar. 16, 1901, p. 3", url: "https://www.loc.gov/resource/sn85066387/1901-03-16/ed-1/?sp=3" }, 
      { label: "San José Public Library, California Room: program sheet, catalogued as March 1918", url: "https://digitalcollections.sjlibrary.org/digital/collection/sjplephemer/id/25/rec/1" },
      { label: "The Pacific, Feb. 28, 1901", url: "https://archive.org/details/the-pacific_1901-02-28_50_9", scan: "the-pacific-1901-02-28-50-9" },
      { label: "The Pacific, Mar. 21, 1901", url: "https://archive.org/details/the-pacific_1901-03-21_50_12", scan: "the-pacific-1901-03-21-50-12" },
      { label: "Calisphere: 1901 program", url: "https://calisphere.org/item/ark:/13030/kt6n39q9xc/" },
      { label: "Calisphere: the same sheet, listed there as 1918", url: "https://calisphere.org/item/41cdeae6d3f810894d88d3c85c57296b/" },
    ],
  },
  1902: {
    status: "held",
    ordinal: "Third Annual",
    date: "Tuesday, April 8",
    title: "Through prune orchards to Saratoga",
    body: [
      "Guests were met at the Los Gatos train and driven “through prune orchards to Saratoga,” dined at Kane's Hall for fifty cents, and gathered on the school grounds for literary exercises under the Hon. M. H. Myrick of San Francisco.",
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
    program: "1902",
    sources: [PROGRAM],
  },
  1903: {
    status: "held",
    ordinal: "Fourth",
    date: "Saturday, April 4",
    title: "“The weather is perfect”",
    body: [
      "Two days before, Rev. Edwin Sidney Williams invited his neighbors through the Los Gatos Mail: “Come one! Come all!” The day was a Saturday so that teachers and children could share in it. “Tell the children there will be a genuine balloon ascension but no boy can go up in the balloon.” We have not yet learned whether the balloon rose.",
      "“Saratoga Blossom Fête … Thousands of people … weather is perfect,” the Oakland Tribune reported the same afternoon. The forenoon went to athletic sports, the afternoon to a banquet and speechmaking.",
    ],
    facts: [
      { label: "Fare", value: "$2.00 round trip on the 8:15 narrow-gauge train" },
    ],
    photo: "hill-1903",
    sources: [{ label: "Los Gatos Mail, Apr. 2, 1903, p. 1", url: "https://cdnc.ucr.edu/?a=d&d=LGMN19030402.1.1" },{ label: "San Francisco Call, Apr. 4, 1903, p. 2", url: "https://www.loc.gov/resource/sn85066387/1903-04-04/ed-1/?sp=2" }, 
      { label: "Oakland Tribune, Apr. 4, 1903", url: "https://archive.org/details/oakland-tribune-1903-04-04", scan: "oakland-tribune-1903-04-04" },
      { label: "Oakland Tribune, Apr. 1, 1903", url: "https://archive.org/details/oakland-tribune-1903-04-01", scan: "oakland-tribune-1903-04-01" },
    ],
  },
  1904: {
    status: "held",
    ordinal: "Fifth",
    date: "Tuesday, April 5",
    title: "The first festival by electric car",
    body: [
      "The first car of the San Jose–Los Gatos Interurban Railway reached Saratoga in March 1904, just in time. “Five or six thousand people were present. Splendid day,” reported the Campbell paper, adding that “Campbell was about depopulated Tuesday.”",
      "E. K. Johnston of the San Jose Mercury presided over the speaking, a quartet from the Antioch Baptist church sang, and three saloon-keepers were arrested.",
    ],
    facts: [
      { label: "Attendance", value: "Four to six thousand, by three papers; “nearly 10,000,” by the San Francisco Call" },
    ],
    people: [
      { role: "Presiding", names: "E. K. Johnston, San Jose Mercury" },
    ],
    photo: "johnston-1904",
    sources: [{ label: "San Francisco Call, Apr. 6, 1904, p. 3", url: "https://www.loc.gov/resource/sn85066387/1904-04-06/ed-1/?sp=3" }, 
      ia("The Pacific, Mar. 3, 1904", "pacific-san-francisco_1904-03-03_54_9", "pacific-1904-03-03"),
      { label: "The Pacific, Apr. 14, 1904", url: "https://archive.org/details/pacific-san-francisco_1904-04-14_54_15", scan: "pacific-san-francisco-1904-04-14-54-15" },
      ia("Campbell Visitor, Apr. 6, 1904", "cacblm_000027", "cacblm-000027"),
      { label: "Oakland Tribune, Apr. 5, 1904", url: "https://archive.org/details/oakland-tribune-1904-04-05", scan: "oakland-tribune-1904-04-05" },
      SHF,
    ],
  },
  1905: {
    status: "held",
    ordinal: "Sixth",
    date: "Saturday, March 18",
    title: "Cloud and shower",
    body: [
      "“More than a thousand enjoyed the day. Rain drove us into the school house.” Three hundred of them signed a petition to Governor Pardee before they went home.",
    ],
    people: [
      { role: "President", names: "David C. Bell" },
      { role: "Arrangements", names: "B. Grant Taylor" },
    ],
    sources: [
      { label: "The Pacific, Mar. 23, 1905", url: "https://archive.org/details/pacific-san-francisco_1905-03-23_55_12", scan: "pacific-san-francisco-1905-03-23-55-12" },
      { label: "Oakland Tribune, Mar. 17, 1905", url: "https://archive.org/details/oakland-tribune-1905-03-17", scan: "oakland-tribune-1905-03-17" },
    ],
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
    status: "not-held",
    ordinal: "Eighth Annual",
    date: "Set for Saturday, March 23",
    title: "Washed to shreds",
    body: [
      "On March 20 the San Jose Mercury reported that the rain had “failed to throw its gloom over the enthusiasm of the workers.” Hundreds of letters were coming in daily, and the church ladies were to serve the lunches. Then came Saturday.",
      "“Even the perennial sunshine of Rev. Edwin Sydney Williams and the people of Saratoga could not withstand the terrific downpour.” The roads were washed out, and the committees stayed on hand all day for visitors who hardly came. They decided to try again later, or on May Day: “The people of Saratoga are determined not to be entirely cheated out of their spring day of rejoicing.”",
      "That day the committee wrote to the festival's friends: “We would remind ourselves, and them, that California's wet seasons are her fruitful seasons.” We have not yet learned whether the later festival was held.",
      "The Pacific's column “Acorns from Three Oaks,” sent from Williams's home and signed “Aloha,” told it in April: “The tremendous rain storm which washed Saratoga's Eighth Annual Blossom Festival to shreds was the culmination of eighteen stormy Saturdays.” More than a score of guests came anyway, and the writer saw a ranchman and his family “taking home unused chicken pies, a cook stove, and provisions, in the rain, but they were cheerful because of a duty attempted.”",
    ],
    photo: "foothills-1907",
    photos: ["cartoon-1907"],
    sources: [{ label: "San Jose Mercury and Herald, Mar. 24, 1907, p. 11", url: "https://cdnc.ucr.edu/?a=d&d=SJMN19070324.2.100" }, { label: "San Jose Mercury, Mar. 13, 1907, p. 10", url: "https://cdnc.ucr.edu/?a=d&d=SJMN19070313.2.92" }, { label: "San Jose Mercury, Mar. 20, 1907, p. 10", url: "https://cdnc.ucr.edu/?a=d&d=SJMN19070320.2.106" }, { label: "Los Gatos Mail, Mar. 21, 1907, p. 1", url: "https://cdnc.ucr.edu/?a=d&d=LGMN19070321.1.1" }, ia("The Pacific, Apr. 18, 1907", "pacific-san-francisco_1907-04-18_57_16", "pacific-1907-04-18")],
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
    sources: [ia("The Pacific, Apr. 2, 1908", "pacific-san-francisco_1908-04-02_58_14", "pacific-1908-04-02")],
  },
  1909: {
    status: "held",
    ordinal: "Tenth",
    date: "Saturday, March 27",
    title: "Ten happy years",
    body: [
      "The day itself is known only from a Southern Pacific notice offering round-trip tickets “account Blossom Festival.” That autumn the Overland Monthly looked back: “Ten happy years the people of the village have united to celebrate the perfection of the bloom by a ‘Blossom Day.’ … Thousands — as many as ten thousands — crowd the village street.”",
    ],
    sources: [
      { label: "Oakland Tribune, Mar. 20, 1909", url: "https://archive.org/details/oakland-tribune-1909-03-20", scan: "oakland-tribune-1909-03-20" },
      { label: "Overland Monthly, Sept. 1909", url: "https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1909-09_54_3", scan: "sim-overland-monthly-and-out-west-magazine-1909-09-54-3" },
      ia("Pacific Rural Press, 1909", "pacruralpres7778unse", "pacruralpres7778unse"),
    ],
  },
  1910: {
    status: "held",
    ordinal: "Eleventh Annual",
    date: "Saturday, March 26",
    title: "A windy day",
    body: [
      "“A windy day marred the entertainment.” The morning went to literary and religious exercises, the afternoon to races and drives through the orchards. The ladies of the Catholic church joined in serving the lunches, and Williams reckoned that the guests of past years had ranged “from two hundred to ten thousand.”",
    ],
    facts: [
      { label: "Fare from the bay cities", value: "$2.50 round trip" },
    ],
    people: [
      { role: "Arranged by", names: "Rev. E. Sidney Williams and B. Grant Taylor" },
    ],
    photo: "blossom-time-c1910",
    sources: [
      { label: "Sourisseau Academy: Fred W. Crandall Photographs", url: "https://webkiosk.sourisseauacademy.org/objects-1/portfolio?records=12&query=Portfolios%20%3D%20%22212%22&sort=0" },
      { label: "Oakland Tribune, Mar. 27, 1910", url: "https://archive.org/details/oakland-tribune-1910-03-27", scan: "oakland-tribune-1910-03-27" },
      { label: "The Pacific, Mar. 24, 1910", url: "https://archive.org/details/pacific-san-francisco_1910-03-24_60_12", scan: "pacific-san-francisco-1910-03-24-60-12" },
    ],
  },
  1911: {
    status: "held",
    ordinal: "Twelfth Annual",
    date: "Saturday, April 8",
    title: "A late bloom",
    body: [
      "First set for April 1, then put back a week to wait for the trees. A $2.50 ticket now took in the whole interurban loop and Congress Springs. “Ho for the Blossom Festival tomorrow!” cried the Campbell paper the day before.",
    ],
    sources: [
      ia("Campbell Interurban Press, Mar. 24, 1911", "cacblm_000273", "cacblm-000273"),
      { label: "Campbell Interurban Press, Apr. 7, 1911", url: "https://archive.org/details/cacblm_000275", scan: "cacblm-000275" },
      { label: "The Pacific, Mar. 29, 1911", url: "https://archive.org/details/pacific-san-francisco_1911-03-29_61_13", scan: "pacific-san-francisco-1911-03-29-61-13" },
      ia("Oakland Tribune, Apr. 5, 1911", "oakland-tribune-1911-04-05", "tribune-1911-04-05"),
    ],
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
    program: "1912",
    photo: "float-california-1912",
    photos: ["wagons-left-1912", "wagons-right-1912", "admission-1912", "padres-1912", "motoring-1912", "hill-corner-1912"],
    sources: [PROGRAM, OVERLAND, NRHP, { label: "Los Gatos Library: the float “California”", url: "https://hub.catalogit.app/los-gatos-library/folder/entry/farwell-bessie-on-float" }],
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
    photo: "phelan-1913",
    photos: ["foothills-1913"],
    program: "1913",
    sources: [PROGRAM, ia("Oakland Tribune, Mar. 29, 1913", "oakland-tribune-1913-03-29", "tribune-1913-03-29")],
  },
  1914: {
    status: "held",
    ordinal: "Fifteenth Annual",
    date: "Saturday, March 21",
    title: "The governor comes",
    body: ["Governor Hiram Johnson was the honored guest and gave the oration. Newspapers reported a 32-piece band greeting excursionists at the Saratoga station at nine in the morning.", "Games and music “preceded the parade of the ships of nations through the Panama canal. The ships were represented by automobiles bedecked in blossoms and driven along a deep ditch representing the canal.”", "A newsreel camera was there. Golden Gate Weekly No. 66 listed “Thousands Attend Blossom Fete at Saratoga, Cal.” among its scenes. We have not found a surviving copy."],
    people: [{ role: "Orator", names: "Gov. Hiram Johnson" }],
    photo: "float-1914",
    sources: [{ label: "Motion Picture News, 1914, p. 52", url: "https://archive.org/details/motionp09moti/page/n139" }, NRHP, ia("Oakland Tribune, Mar. 22, 1914", "oakland-tribune-1914-03-22", "tribune-1914-03-22")],
  },
  1915: {
    status: "held",
    date: "Late March; rained off, held later",
    title: "The Vice President and the rain",
    body: [
      "Set for Thursday, March 25, the festival was moved to Saturday the 27th so that Vice President Thomas R. Marshall could attend. Then it rained. Marshall “had planned to visit the Saratoga Blossom Festival which was, however, postponed on account of the rain.”",
      "We have not found the day it was finally held, but a year later a newspaper recalled that “last year 25,000 people attended.” This was also the year the Foothill Club's clubhouse rose on the old Village Green.",
    ],
    sources: [
      { label: "Oakland Tribune, Mar. 23, 1915", url: "https://archive.org/details/oakland-tribune-1915-03-23", scan: "oakland-tribune-1915-03-23" },
      { label: "Oakland Tribune, Mar. 28, 1915", url: "https://archive.org/details/oakland-tribune-1915-03-28", scan: "oakland-tribune-1915-03-28" },
      { label: "Township Register, Mar. 4, 1916", url: "https://archive.org/details/cafrwtm_000222", scan: "cafrwtm-000222" },
      NRHP,
    ],
  },
  1916: {
    status: "held",
    ordinal: "Seventeenth",
    date: "Saturday, March 18",
    title: "A telegram from Chicago",
    body: [
      "The Saratoga Improvement Club arranged the program. A chorus of a hundred voices sang under Dean Warren Allen, and the College of the Pacific chorus performed at two o'clock “in the natural amphitheater.” There was a clay-pigeon shoot, basketball and quoits.",
      "Williams, away in Chicago, wired: “God bless the 17th Annual Blossom Festival.”",
    ],
    people: [
      { role: "Chorus director", names: "Dean Warren Allen" },
    ],
    sources: [
      { label: "Campbell Interurban Press, Mar. 3, 1916", url: "https://archive.org/details/cacblm_000463", scan: "cacblm-000463" },
      { label: "The Pacific, Mar. 23, 1916", url: "https://archive.org/details/pacific-san-francisco_1916-03-23_66_12", scan: "pacific-san-francisco-1916-03-23-66-12" },
      { label: "Oakland Tribune, Mar. 18, 1916", url: "https://archive.org/details/oakland-tribune-1916-03-18", scan: "oakland-tribune-1916-03-18" },
    ],
  },
  1917: {
    status: "held",
    ordinal: "“Seventeenth annual,” by the Tribune's count",
    date: "Saturday, March 24",
    title: "Blossom Day, two weeks before the war",
    body: [
      "First announced for March 17, the festival was put back a week in the hope “that the valley will be a mass of bloom by that time.” The Stanford band of forty pieces and exercises by schoolchildren were to open the afternoon. Whether the band came is disputed: the Stanford Daily said on March 21 that its trip had “been called off,” while a story sent from Saratoga on the day had it playing patriotic airs.",
      "Ray Lyman Wilbur, president of Stanford, gave the address, on “The International Questions Confronting America.” He “took a strong stand for the entente allies and for war if necessary.” The United States declared war thirteen days later.",
      "The new Prune and Apricot Association drove to the festival in procession: “there being 750 autos in the procession when it arrived.”",
    ],
    people: [{ role: "Speaker", names: "Ray Lyman Wilbur, president of Stanford University" }],
    photo: "candy-kids-1917",
    photos: ["auto-party-1917", "crossroads-1917", "tonneau-1917", "rowell-1917"],
    sources: [{ label: "Stanford Daily, Mar. 21, 1917", url: "https://archives.stanforddaily.com/1917/03/21?page=1&section=MODSMD_ARTICLE20" }, { label: "Santa Ana Register, Mar. 24, 1917", url: "https://archive.org/details/santa-ana-daily-evening-register-1917-03-24" }, 
      ia("Oakland Tribune, Mar. 24 & 25, 1917", "oakland-tribune-1917-03-25", "oakland-tribune-1917-03-25"),
      ia("Campbell Interurban Press, Mar. 16 & 30, 1917", "cacblm_000519", "cacblm-000519"),
      ia("Richmond Terminal, Mar. 9, 1917", "cric_007393", "cric-007393"),
    ],
  },
  1918: {
    status: "held",
    date: "Sunday, April 7",
    title: "A wartime Sunday",
    body: [
      "With the country at war the festival became a single Sunday. A service flag was dedicated at 10:30, a sermon followed, and a patriotic meeting was called for 2:30, with a military band from Camp Fremont. Tom Skeyhill, a blinded veteran of Gallipoli, was billed to speak but was “forced to cancel.” Stanford's president, Ray Lyman Wilbur, “spoke in his place.”",
      "That evening the village gathered at the clubhouse to meet Dr. E. S. Williams, “Father of Blossom Day.” It was his last festival. He died on November 11, the day of the Armistice.",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Improvement Club" },
    ],
    people: [{ role: "Speaker", names: "Ray Lyman Wilbur, president of Stanford University" }],
    sources: [{ label: "Stanford Daily, Apr. 10, 1918", url: "https://archives.stanforddaily.com/1918/04/10?page=1&section=MODSMD_ARTICLE20" }, 
      { label: "Oakland Tribune, Apr. 6, 1918", url: "https://archive.org/details/oakland-tribune-1918-04-06", scan: "oakland-tribune-1918-04-06" },
      { label: "Oakland Tribune, Apr. 7, 1918", url: "https://archive.org/details/oakland-tribune-1918-04-07", scan: "oakland-tribune-1918-04-07" },
    ],
  },
  1919: {
    status: "held",
    ordinal: "Twentieth Annual",
    date: "April 5–6",
    title: "The Festival Chorus",
    body: [
      "“Thousands of spectators crowded the hillsides and the flat below.” A massed Festival Chorus in white, directed by Captain Festyn Davies, “noted Welsh tenor,” filled the grandstand while the San José Municipal Band played before the stage.",
      "Cold weather had held back the bloom, and the festival was put off a week from March 29. Senator James D. Phelan was the orator. The Christian Register objected that his address “did all he could to widen the breach between this country and Japan.”",
    ],
    people: [
      { role: "Chorus director", names: "Captain Festyn Davies" },
      { role: "Orator", names: "Senator James D. Phelan" },
      { role: "Photographer", names: "E. R. Freeman" },
    ],
    photo: "chorus-1919",
    photos: ["crowd-1919", "panorama-1919"],
    sources: [{ label: "Oakland Tribune, Mar. 27, 1919", url: "https://archive.org/details/oakland-tribune-1919-03-27/page/n14" }, { label: "Oakland Tribune, Apr. 6, 1919", url: "https://archive.org/details/oakland-tribune-1919-04-06/page/n30" }, { label: "Christian Science Monitor, Apr. 22, 1919", url: "https://archive.org/details/per_christian-science-monitor_1919-04-22_11_128" }, { label: "Christian Register, Apr. 24, 1919", url: "https://archive.org/details/unitarian-register-and-the-universalist-leader_1919-04-24_98_17" }, { label: "Photograph captions, reproduced from a published history" }],
  },
  1920: {
    status: "held",
    date: "March 27–28",
    title: "Ten thousand guests",
    body: [
      "“The twenty-first spring since the late Rev. Edwin Sidney Williams called the people” together brought “10,000 guests.” A community chorus drawn from eleven towns sang under Alexander Stewart of Oakland, and the line of automobiles was said to be three miles long.",
    ],
    people: [
      { role: "Chorus director", names: "Alexander Stewart" },
    ],
    photo: "chorus-1920",
    photos: ["beauties-1920", "album-1920"],
    sources: [{ label: "History San José: Berryessa family album", url: "https://archive.org/details/hsj1998-261-1" }, 
      { label: "Oakland Tribune, Mar. 28, 1920", url: "https://archive.org/details/oakland-tribune-1920-03-28", scan: "oakland-tribune-1920-03-28" },
      { label: "Musical America, Apr. 24, 1920", url: "https://archive.org/details/sim_musical-america_1920-04-24_31_26", scan: "sim-musical-america-1920-04-24-31-26" },
      { label: "Oakland Museum of California", url: "https://portal.museumca.org/catalog/4b53f307-a40d-4144-b3c9-3192e3bc6a0e" },
    ],
  },
  1921: {
    status: "held",
    ordinal: "“21st Annual”",
    date: "March 19–20",
    title: "“Floral trees charm 50,000”",
    body: [
      "So ran the headline, counting the whole valley. About 15,000 filled the natural amphitheater on Palm Sunday weekend to hear a chorus of 250 voices and an address by Dr. Tully C. Knoles, president of the College of the Pacific. The Campbell Grange ran a prune booth for “Prune Week.”",
    ],
    people: [
      { role: "Speaker", names: "Dr. Tully C. Knoles" },
      { role: "Chorus", names: "Dr. Charles M. Richards, Dean Howard M. Hanson, Prof. F. F. Jeffers" },
    ],
    photo: "tree-1921",
    film: true,
    sources: [
      { label: "Richmond Terminal, Mar. 25, 1921", url: "https://archive.org/details/cric_007564", scan: "cric-007564" },
      { label: "Oakland Tribune, Mar. 20, 1921", url: "https://archive.org/details/oakland-tribune-1921-03-20", scan: "oakland-tribune-1921-03-20" },
    ],
  },
  1922: {
    status: "held",
    ordinal: "“Twenty-second” or “twenty-third” annual, by different papers",
    date: "April 1–2",
    title: "Radio through a sixteen-foot horn",
    body: [
      "On Saturday Governor William Stephens spoke and the College of the Pacific chorus and orchestra performed; on Sunday the Peninsular Choral Society of San Mateo, seventy voices under Captain Festyn Davies. The Tribune counted 15,000 at the outdoor amphitheater that day; Musical America said 5,000.",
      "Between numbers the crowd heard radio concerts played through a sixteen-foot horn. The printed radio program, by Charles Herrold of San Jose, listed concerts from the Fairmont Hotel, Rock Ridge and the Presidio, a “Carnival Dance” in the streets and a “Farewell Concert” from the mountain top. The blossoms were not yet at their height, and a traffic squad got everyone home without an accident.",
    ],
    people: [
      { role: "Speaker", names: "Gov. William Stephens" },
      { role: "Radio", names: "Dr. Charles D. Herrold and Ray G. Herrold" },
      { role: "Program", names: "Sheldon P. Patterson, for the Saratoga Improvement Club" },
      { role: "Chorus director", names: "Captain Festyn Davies" },
    ],
    photo: "radio-crew-1922",
    photos: ["radio-program-1922"],
    sources: [{ label: "Los Angeles Times, Apr. 3, 1922", url: "https://archive.org/details/sim_los-angeles-times_the-los-angeles-times_1922-04-03_41" }, { label: "History San José: Herrold album", url: "https://archive.org/details/2021-23-6" }, 
      { label: "Oakland Tribune, Apr. 3, 1922", url: "https://archive.org/details/oakland-tribune-1922-04-03", scan: "oakland-tribune-1922-04-03" },
      { label: "Musical America, Apr. 15, 1922", url: "https://archive.org/details/sim_musical-america_1922-04-15_35_25", scan: "sim-musical-america-1922-04-15-35-25" },
      ia("Willys Peck, Saratoga Stereopticon", "saratogastereopt0000peck"),
    ],
  },
  1923: {
    status: "held",
    ordinal: "Billed as the “twenty-fourth annual”",
    date: "March 24–25",
    title: "A Perfect Day",
    body: [
      "The songwriter Carrie Jacobs-Bond was guest of honor, and sat at the piano to accompany her own “A Perfect Day.” Alexander Stewart directed the music, with the College of the Pacific chorus and orchestra, the San Jose High School Orchestra and an American Legion quartet. Saratoga, said the Campbell paper, was “host to thousands.”",
      "The Saratoga Star printed the program for both days on its front page: a baseball game to open, Senator James D. Phelan to speak on Saturday, a sunrise service at Three Oaks, and at the close “A Perfect Day,” “sung by audience and chorus.” The paper's joke forecast warned of “a rather energetic formation of gas vapor proceeding from the rear end of Fords, mostly, and centering toward Saratoga.”",
    ],
    people: [
      { role: "Guest of honor", names: "Carrie Jacobs-Bond" },
      { role: "Music", names: "Alexander Stewart" },
    ],
    photo: "star-panorama-1923",
    photos: ["star-program-1923", "valley-1923"],
    sources: [{ label: "Saratoga Star, Mar. 22, 1923, p. 1", url: "https://cdnc.ucr.edu/?a=d&d=STS19230322.1.1" },{ label: "California Southland, July 1923, p. 8", url: "https://archive.org/details/calsouthl05unse/page/n179" }, 
      { label: "Oakland Tribune, Mar. 24, 1923", url: "https://archive.org/details/oakland-tribune-1923-03-24", scan: "oakland-tribune-1923-03-24" },
      { label: "The Billboard, May 19, 1923", url: "https://archive.org/details/sim_billboard_1923-05-19_35_20", scan: "sim-billboard-1923-05-19-35-20" },
      ia("Campbell Interurban Press, Mar. 30, 1923", "cacblm_000701", "cacblm-000701"),
    ],
  },
  1924: {
    status: "held",
    ordinal: "Silver Jubilee",
    date: "March 22–23",
    title: "The crowning of twenty-five years",
    body: [
      "The jubilee opened on Thursday, March 20, with a valley-wide celebration at the San Jose State Teachers College, where Eveleen Allen was crowned queen before 2,500 students. Sunday began with a sunrise service at Three Oaks, Williams's old home.",
      "The San Jose Chamber of Commerce had offered money if the celebration were moved from “Festival Glen, in the village of Saratoga,” to a golf course two miles south. We have not yet learned which ground was used.",
    ],
    people: [
      { role: "Queen", names: "Eveleen Allen" },
      { role: "President, Improvement Association", names: "Dr. Robert L. Hogg" },
      { role: "Program chairman", names: "Col. R. N. Hayden" },
    ],
    photo: "college-1924",
    photos: ["queen-1924", "crowned-1924"],
    sources: [{ label: "Oakland Tribune, Mar. 21, 1924", url: "https://archive.org/details/oakland-tribune-1924-03-21" }, 
      { label: "Oakland Tribune, Feb. 17, 1924", url: "https://archive.org/details/oakland-tribune-1924-02-17", scan: "oakland-tribune-1924-02-17" },
      { label: "Oakland Tribune, Mar. 22, 1924", url: "https://archive.org/details/oakland-tribune-1924-03-22", scan: "oakland-tribune-1924-03-22" },
      ia("Campbell Interurban Press, Mar. 7, 1924", "cacblm_000750", "cacblm-000750"),
      { label: "Musical America, Apr. 19, 1924", url: "https://archive.org/details/sim_musical-america_1924-04-19_39_26", scan: "sim-musical-america-1924-04-19-39-26" },
    ],
  },
  1925: {
    status: "held",
    ordinal: "Twenty-sixth Annual",
    date: "March 21–22",
    title: "The Promise of Spring",
    body: [
      "The festival commissioned its own music. Earl Towner's cantata “The Promise of Spring” was sung with a forty-piece orchestra before an audience put at 10,000, on a ground the papers now called “Blossom Park.”",
    ],
    people: [
      { role: "Composer and conductor", names: "Earl Towner" },
    ],
    photo: "orchards-1925",
    sources: [
      { label: "Musical America, Apr. 4, 1925", url: "https://archive.org/details/sim_musical-america_1925-04-04_41_24", scan: "sim-musical-america-1925-04-04-41-24" },
      ia("Campbell Interurban Press, Mar. 20, 1925", "cacblm_000804", "cacblm-000804"),
      { label: "Sierra Educational News, Oct. 1934", url: "https://archive.org/details/sim_cta-journal_1934-10_30_8", scan: "sim-cta-journal-1934-10-30-8" },
    ],
  },
  1926: {
    status: "held",
    date: "March 27–28",
    title: "A symphony in the orchard",
    body: [
      "“Probably the high point,” in the Historical Foundation's words. On Saturday, March 27, the San Francisco Symphony Orchestra under Alfred Hertz played Nicolai, Wagner and Massenet in the open air, and the Festival Chorus sang under Earl Towner.",
      "The orchestra's own program book records a premiere: “The Cantata ‘Out of the West’ was written by Earl Towner for the 1926 Blossom Festival. This is the first performance anywhere of this work.” Sunday began with a sunrise service at Three Oaks. The blossoms had peaked a week early.",
    ],
    people: [
      { role: "Conductor", names: "Alfred Hertz, San Francisco Symphony Orchestra" },
      { role: "Festival Chorus and composer", names: "Earl Towner" },
      { role: "Tenor", names: "Allan Wilson" },
    ],
    photo: "hertz-towner-1926",
    sources: [
      { label: "San Francisco Symphony program book, 1925–26", url: "https://archive.org/details/sfs-1925-1926-v-015", scan: "sfs-1925-1926-v-015" },
      { label: "Menlo Park Recorder, Mar. 26, 1926", url: "https://archive.org/details/cmen_000075", scan: "cmen-000075" },
      { label: "Musical America, Apr. 10, 1926", url: "https://archive.org/details/sim_musical-america_1926-04-10_43_25", scan: "sim-musical-america-1926-04-10-43-25" },
      SHF,
    ],
  },
  1927: {
    status: "held",
    date: "Early April, after two postponements",
    title: "Indoors, for the first time",
    body: [
      "Planned for March 26 with a chorus of 475 voices from around the bay, the festival was first put back a week “due to the slowness of nature in maturing of her blossoms.” Then it rained.",
      "“Owing to rains, the twenty-ninth Santa Clara Valley Blossom Festival program was given indoors, after two postponements. This was the first time such a contingency has arisen.” The Saratoga School auditorium held several hundred, and the two ballets were dropped because the stage was too small.",
    ],
    people: [
      { role: "Program director", names: "LeRoy V. Brant" },
      { role: "Orchestra", names: "George T. Mathews" },
      { role: "Dances", names: "Mrs. George Fontaine" },
    ],
    sources: [
      { label: "The Billboard, Feb. 26, 1927, p. 86", url: "https://archive.org/details/sim_billboard_1927-02-26_39_9", scan: "billboard-1927-02-26" },
      { label: "Campbell Interurban Press, Apr. 1, 1927", url: "https://archive.org/details/cacblm_000894", scan: "cacblm-000894" },
      { label: "Musical America, Apr. 23, 1927", url: "https://archive.org/details/sim_musical-america_1927-04-23_46_1", scan: "sim-musical-america-1927-04-23-46-1" },
      { label: "Menlo Park Recorder, Mar. 25, 1927", url: "https://archive.org/details/cmen_000127", scan: "cmen-000127" },
    ],
  },
  1928: {
    status: "held",
    ordinal: "Twenty-ninth",
    date: "Saturday, March 31",
    title: "A new ground near Fruitvale Avenue",
    body: [
      "The festival moved to a new site “approximately one mile southeast of Saratoga toward Los Gatos … near Fruitvale avenue, just north of the Odd Fellows Home,” with the platform on one knoll and the audience on the one opposite. The county put up $1,000.",
      "Set for March 24, it was given a week later, “before a large audience, despite the weather bureau's warning of showers for the day.” A fifty-piece band played, and the Vivian Amet Johnson School of Dancers gave a “Persephone” ballet. The audience, “gazing down from a natural amphitheater,” saw a stage backed by Grecian pillars, a permanent setting “made possible through the generosity of Senator Phelan,” with the orchards of the valley beyond.",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Civic Center Council" },
    ],
    people: [
      { role: "Band", names: "George T. Matthews" },
      { role: "Treasurer", names: "F. J. Wessels" },
      { role: "Stage design", names: "Charles E. Gottschalk" },
      { role: "Committee", names: "Lyra Mills, Louisa N. Scott, Florence R. Morris, Harry E. Smith, G. E. Tarleton, M. A. Varner, Dr. Louis Mendelsohn, Frederick H. Wessels" },
      { role: "Grounds lent by", names: "Charles W. Fay and Charles J. Kuhn" },
    ],
    sources: [{ label: "Los Gatos Star, Apr. 5, 1928, p. 9", url: "https://cdnc.ucr.edu/?a=d&d=LGS19280405.1.9" }, 
      { label: "Campbell Interurban Press, Mar. 9, 1928", url: "https://archive.org/details/cacblm_000943", scan: "cacblm-000943" },
      { label: "Campbell Interurban Press, Mar. 23, 1928", url: "https://archive.org/details/cacblm_000945", scan: "cacblm-000945" },
      ia("Campbell Interurban Press, Feb. 10, 1928", "cacblm_000939", "cacblm-000939"),
    ],
  },
  1929: {
    status: "held",
    ordinal: "30th Annual",
    date: "Sunday, March 24",
    title: "A wreath for Helen Wills",
    body: [
      "Two days were planned, with a pageant and a play. Uncertain weather “at first prompted a week's postponement, and then permitted the combined pageant-concert program on Sunday afternoon.” Between 8,000 and 10,000 people came to the Kuhn-Fay tract. There was “a rift in the clouds,” and only a slight sprinkle fell on the hillside while it rained heavily elsewhere.",
      "“An unannounced but very popular feature” was the tennis champion Helen Wills, the guest of Senator Phelan. Five Saratoga girls gave her a wreath of flowers: Louise Mendelsohn, Betty and Patricia Fallows, Helen Clark and Virginia Kent.",
      "A hundred pupils of Vivian Amet Johnson danced “Flora's Awakening.” Visitors walked to their plank seats through a leafy bower built by the Flower Lovers Club, and the sunrise service was held at Three Oaks.",
    ],
    facts: [{ label: "Attendance", value: "8,000 to 10,000, by the Star's estimate" }],
    people: [
      { role: "Guest of honor", names: "Helen Wills" },
      { role: "Band", names: "George T. Matthews" },
      { role: "President, Chamber of Commerce", names: "Dr. Louis Mendelsohn" },
      { role: "Publicity", names: "J. U. Higinbotham" },
    ],
    sources: [{ label: "Los Gatos Star, Mar. 28, 1929, p. 8", url: "https://cdnc.ucr.edu/?a=d&d=LGS19290328.1.8" }, { label: "Daly City Record, Mar. 29, 1929", url: "https://archive.org/details/cdc_002632" }, { label: "Campbell Press, Mar. 29, 1929", url: "https://archive.org/details/cacblm_000997" }, { label: "The Billboard, Mar. 16, 1929, p. 69", url: "https://archive.org/details/sim_billboard_1929-03-16_41_11", scan: "billboard-1929-03-16" }],
  },
  1930: {
    status: "held",
    date: "Sunday, March 23",
    title: "One day instead of two",
    body: [
      "“Breaking a custom of decades the 1930 Blossom Festival will be a one-day affair,” by decision of the Saratoga Blossom Festival Association. A single Sunday, it was believed, would draw a larger crowd. “The date will depend upon the progress of the blossoms. A program of music and speaking will be arranged.”",
      "It fell on March 23. The next Tuesday a Richmond paper noted that Mr. and Mrs. William Quinn “attended the blossom festival held at Saratoga Sunday.”",
    ],
    facts: [{ label: "Organized by", value: "Saratoga Blossom Festival Association" }],
    sources: [{ label: "Richmond Record-Herald, Mar. 25, 1930", url: "https://archive.org/details/caricmh_000066" }, { label: "The Billboard, Feb. 15, 1930, p. 68", url: "https://archive.org/details/sim_billboard_1930-02-15_42_7", scan: "billboard-1930-02-15" }],
  },
  1931: {
    status: "held",
    date: "March",
    title: "Caught on film",
    body: [
      "The film shows dancers in white on a stage of garlanded columns, a hillside of spectators, and a field of parked automobiles where the interurban crowds once walked.",
    ],
    film: true,
    photo: "film-stage-1931",
    photos: ["film-cars-1931", "film-valley-1931", "friends-blossoms-1931", "friends-orchard-1931", "friends-tree-1931"],
    sources: [{ label: "Los Gatos Library, Templeman Collection", url: "https://hub.catalogit.app/los-gatos-library/folder/entry/saratoga-blossom-festival-2" }, { label: "Pioneers Film Archive, California Pioneers of Santa Clara County", url: "https://www.californiapioneers.com/" }],
  },
  1932: {
    status: "held",
    date: "Saturday, March 26",
    title: "On a knoll above the valley",
    body: [
      "Held “with exercises on a knoll near Saratoga, commanding a view of the entire Santa Clara Valley.” The Saratoga Men's Club now ran the day, a small admission was charged for the first time we know of, and the pupils of Vivian Arnet Johnston danced a ballet, “The Enchanted Hill.”",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Men's Club" },
    ],
    people: [
      { role: "Director and chairman", names: "Frederick J. Wessels" },
    ],
    sources: [
      { label: "The Canning Trade, Apr. 4, 1932", url: "https://archive.org/details/sim_food-production-management_1932-04-04_54_34", scan: "sim-food-production-management-1932-04-04-54-34" },
      { label: "Campbell Press, Mar. 22, 1932", url: "https://archive.org/details/cacblm_001151", scan: "cacblm-001151" },
    ],
  },
  1933: {
    status: "held",
    ordinal: "Thirty-fourth Annual",
    date: "Saturday, April 1",
    title: "Played in luck",
    body: [
      "“The Santa Clara Valley's thirty-fourth annual blossom festival was observed at Saratoga on April 1st under ideal conditions,” with the San Jose Municipal Band “and a dance ballet in which a hundred girls participated.” The festival “played in luck this year,” said the Campbell paper, with prune and cherry in bloom together.",
      "A wildflower show ran alongside at the Foothill Clubhouse. The interurban had made its last run through Saratoga that March.",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Men's Club" },
    ],
    people: [
      { role: "Director and chairman", names: "Frederick J. Wessels" },
      { role: "Assisting", names: "Dr. Louis Mendelsohn, Harry E. Smith, Burt W. Lyon" },
    ],
    sources: [
      { label: "The Canning Trade, Apr. 17, 1933", url: "https://archive.org/details/sim_food-production-management_1933-04-17_55_36", scan: "sim-food-production-management-1933-04-17-55-36" },
      ia("Campbell Press, Apr. 5, 1933", "cacblm_001205", "cacblm-001205"),
      SHF,
    ],
  },
  1934: {
    status: "held",
    date: "March: “Blossom Week”",
    title: "A crown among the trees",
    body: [
      "On Saturday, March 17, the San Francisco Examiner's city desk sent photographer H. Ellwood to the “Blossom Week festival at Saratoga.” He was out from 10:15 until 4:30 and came back with these negatives: a young woman crowned among the blossoming trees, and the orchards themselves.",
      "His slip names Shirley Johnstone, Virginia Kent, Sibyl Lords and Burt Lyon. That spring the Los Gatos High School band also “performed for community affairs such as … the Blossom Festival.”",
      "The library catalogues these negatives as March 17, 1935. The slip filed with them is written “Sat., Mar. 17, 1934” and stamped March 19, 1934, and March 17 fell on a Saturday only in 1934, so we follow the slip.",
    ],
    facts: [
      { label: "Photographed", value: "Saturday, March 17" },
      { label: "Named on the slip", value: "Shirley Johnstone, Virginia Kent, Sibyl Lords, Burt Lyon" },
    ],
    photo: "crowning-1934",
    photos: ["crowned-1934", "orchard-trees-1934", "orchard-valley-1934", "slip-1934"],
    sources: [
      { label: "San Francisco Examiner negatives, The Bancroft Library (BANC PIC 2006.029, sleeve 092260_05)", url: "https://calisphere.org/item/440fbc0cde1c5e6e6d45b23831ddb5d0/" },
      ia("Los Gatos High School yearbook, 1934", "classmates-yearbook-6207-1934-los-gatos-high-school", "classmates-yearbook-6207-1934-los-gatos-high-school"),
    ],
  },
  1935: {
    status: "held",
    date: "Late March, two days",
    title: "Wildflowers and starry fields",
    body: [
      "The festival opened on a Friday afternoon with a wildflower exhibit at the Foothill Clubhouse and an address by Dr. Robert G. Aitken, the retired director of Lick Observatory. On Saturday Mrs. Vivian Arnet Johnston presented her dance pupils.",
    ],
    sources: [
      { label: "Menlo Park Recorder, Mar. 22, 1935", url: "https://archive.org/details/cmen_000506", scan: "cmen-000506" },
    ],
  },
  1936: {
    status: "held",
    ordinal: "37th Annual",
    date: "March 21–22",
    title: "Another Examiner spring",
    body: [
      "Announced for the weekend with a wildflower exhibit, a conservation forum and a tennis tournament. The San Francisco Examiner sent its photographer again; the library dates those negatives March 22, with a question mark. One takes in the crowd on the hillside, and others show Alice Taylor, a Los Gatos High School student from Saratoga, among the flowers.",
    ],
    photo: "crowd-1936",
    photos: ["alice-taylor-1936"],
    sources: [{ label: "Bancroft Library: Examiner negatives, Mar. 22, 1936", url: "https://digicoll.lib.berkeley.edu/record/128038" }, 
      { label: "Campbell Press, Mar. 12, 1936", url: "https://archive.org/details/cacblm_001357", scan: "cacblm-001357" },
      { label: "Calisphere: Examiner photograph", url: "https://calisphere.org/item/f3372ec9f04bf19abf966a5dd708fa47/" },
    ],
  },
  1937: {
    status: "held",
    date: "Sunday, April 4",
    title: "Everything but the mayor",
    body: [
      "“Everything went off according to schedule at the Saratoga Blossom festival last Sunday except the address of Mayor Angelo Rossi.” San Francisco's mayor could not come, so Alfred Cleary, a city administrator, spoke in his place to a crowd of 3,000 in Festival Glen.",
      "The soprano Emily Hardy sang with piano and flute, “happily oblivious to the very large hot-dog-and-hamburger stand on top of the knoll she was facing, the only discordant note in the vernal setting.” The Richards Club of San Jose, a men's chorus, sang too.",
      "A picture from that year survives as well. Robert W. Thompson cut the scene in wood, a dancer on an open-air stage before a row of columns with the crowd pressed around her, and titled and dated the print “Blossom Festival, Saratoga, 1937.”",
    ],
    people: [
      { role: "Speaker", names: "Alfred Cleary" },
      { role: "Soloist", names: "Emily Hardy, with Margaret Yates and Kathlyn Woolf" },
      { role: "Chorus director", names: "Dr. Charles M. Richards" },
      { role: "Introduced by", names: "W. G. Alexander" },
    ],
    photo: "woodcut-1937",
    sources: [{ label: "Los Gatos Times, Apr. 9, 1937, p. 1", url: "https://cdnc.ucr.edu/?a=d&d=LGT19370409.1.1" }, 
      { label: "The Annex Galleries: Robert W. Thompson, “Blossom Festival, Saratoga,” 1937", url: "https://www.annexgalleries.com/inventory/detail/17766/Robert-W-Thompson/Blossom-Festival-Saratoga" },{ label: "Campbell Press, Apr. 15, 1937", url: "https://archive.org/details/cacblm_001414", scan: "cacblm-001414" }],
  },
  1938: {
    status: "held",
    ordinal: "Thirty-ninth",
    date: "Sunday, April 3",
    title: "Put back a week",
    body: [
      "The Saratoga Chamber of Commerce first scheduled the day for March 27, “without a guest speaker.” Held a week later, “the thirty-ninth presentation of the Saratoga Blossom Festival … was a complete success, with visitors from widely distant points,” with “music and a blossom ballet.”",
    ],
    facts: [
      { label: "Organized by", value: "Saratoga Chamber of Commerce" },
    ],
    sources: [
      { label: "The Canning Trade, Apr. 11, 1938", url: "https://archive.org/details/sim_food-production-management_1938-04-11_60_36", scan: "sim-food-production-management-1938-04-11-60-36" },
      { label: "Campbell Press, Mar. 17, 1938", url: "https://archive.org/details/cacblm_001462" },
    ],
  },
  1939: {
    status: "held",
    date: "Sunday, April 2",
    title: "“The annual Saratoga Blossom Festival”",
    body: ["“April 2 has been set,” the Campbell paper announced."],
    sources: [ia("Campbell Press, 1939", "cacblm_001514", "cacblm-001514")],
  },
  1940: {
    status: "held",
    ordinal: "41st Annual",
    date: "Sunday, April 7",
    title: "Three thousand at Festival Glen",
    body: [
      "“Some 3000 persons gathered at Festival Glen on the edge of Saratoga.” The crowds of the 1920s were gone, but the festival was still being held.",
    ],
    sources: [
      { label: "Times Gazette, Apr. 12, 1940", url: "https://archive.org/details/cdc_001920", scan: "cdc-001920" },
    ],
  },
  1941: {
    status: "held",
    ordinal: "The last",
    date: "Reset for April 19–20",
    title: "The white and gold gate",
    body: [
      "Announced as “California's outstanding orchard festival event,” with music by the Los Gatos High School orchestra, glee clubs and singers of the San Jose Light Opera Association.",
      "Rain upset the first date, March 29 and 30. The Los Gatos Times said the festival would be held on April 19 and 20 instead, with a horse show on Saturday and the program on Sunday. We have not yet found a report from after the day.",
      "The last festival “as such” was held in the spring of 1941, behind “a large, pillared entrance gate, white with gold lettering” on Saratoga Avenue.",
      "After Pearl Harbor that December, two batteries of field artillery camped on the festival grounds and painted the arch in camouflage brown and green. “So ended the formal trappings of the celebration.”",
    ],
    sources: [{ label: "Los Gatos Times, Apr. 4, 1941, p. 1", url: "https://cdnc.ucr.edu/?a=d&d=LGT19410404.1.1" }, SHF, { label: "The Canning Trade, Mar. 31, 1941", url: "https://archive.org/details/sim_food-production-management_1941-03-31_63_35", scan: "sim-food-production-management-1941-03-31-63-35" }],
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
  { year: "1942", text: "“Saratoga calls off historic blossom fete.” The town decides not to hold the festival “because of the war,” and turns the money over to “war and defense uses,” the Los Gatos Times reports on March 6. People are still urged to drive through the blossoms “just for the joy of the sight.”" },
  { year: "1950–51", text: "The town holds a Blossom Festival again, at Wildwood Park. In 1951 a parade runs up Saratoga Avenue and Big Basin Way on April 14." },
  { year: "1956", text: "Saratoga votes to incorporate as a city." },
  { year: "1960s", text: "Orchards across the valley give way to homes and industry. The Valley of Heart's Delight becomes Silicon Valley." },
  { year: "1972–77", text: "The city buys the land that becomes the Heritage Orchard, to be kept in perpetuity." },
  { year: "2013", text: "The Blossom Festival returns, among the trees of the Heritage Orchard." },
];
