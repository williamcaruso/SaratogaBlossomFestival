import type { Person, Source } from "./types";

export { ROLLS } from "./rolls";

const SHF: Source = { label: "Saratoga Historical Foundation", url: "https://www.saratogahistory.com/History/called_saratoga.htm" };
const NRHP: Source = { label: "National Register form", url: "https://npgallery.nps.gov/GetAsset/b34587e2-7a62-48aa-a8aa-964a26c272c6" };
const OVERLAND: Source = { label: "Overland Monthly, May 1912", url: "https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1912-05_59_5", scan: "overland-1912-05" };
const PROGRAMS: Source = { label: "Festival programs" };

export const PEOPLE: Person[] = [
  {
    name: "Rev. Edwin Sidney Williams",
    role: "Founder · “Father of the Blossom Festival”",
    years: "1838–1918",
    featured: true,
    bio: "A Congregationalist minister known, from his initials, as “Everlasting Sunshine.” Born in Elizabeth, New Jersey, he studied at Yale and Oberlin, helped found Carleton College while a pastor in Minnesota, and settled in California around 1890. He conceived the festival at his home, Three Oaks, wrote each year's invitation in the church weekly The Pacific under the name “Aloha,” and held sunrise services on what is still called Sunshine Hill. In 1912 he calculated that the valley's eight million fruit trees carried a hundred billion blossoms, enough to pave a path five feet wide around the world. He was also an early member of the Sempervirens Club, which saved Big Basin. He met the village one last time at the wartime festival of April 1918 and died in San Francisco on November 11, the day of the Armistice.",
    sources: [SHF, OVERLAND, { label: "The Pacific, Nov. 1918", url: "https://archive.org/details/pacific-san-francisco_1918-11_68_41", scan: "pacific-san-francisco-1918-11-68-41" }, { label: "Oberlin necrology, 1918–19", url: "https://archive.org/details/annualreports1918ober", scan: "annualreports1918ober" }, { label: "SHF newsletter, Jan. 2018", url: "https://www.saratogahistory.com/newsletters/2018_January.pdf" }],
  },
  {
    name: "The Committee of 1900",
    role: "First organizers",
    years: "1900",
    bio: "Dr. F. S. Lowell, E. S. Williams, E. J. Lawrence, Geo. O. Kinney and John McElroy: the five names printed under the first announcement, promising “a good dinner, speeches, music, athletics, games and a glad merrymaking.”",
    sources: [{ label: "Pacific Rural Press, 1900", url: "https://archive.org/details/pacrurualpre59unse", scan: "pacrurualpre59unse" }],
  },
  {
    name: "Martin Kane",
    role: "President, 1902",
    years: "Active 1902–1912",
    bio: "President of the Saratoga Improvement Society for the third festival and chairman of its program committee. Dinner was served in Kane's Hall; Mrs. Kane stood on the reception line. An “M. Kane” is still on the Information committee ten years later.",
    sources: [PROGRAMS],
  },
  {
    name: "Dr. Robert L. Hogg",
    role: "Director of the festival",
    years: "Active 1902–1912",
    bio: "The village physician. A 1922 county history credits him with two terms as president of the Improvement Association and as director of the Blossom Festival; the programs show him on Reception in 1902 and Information in 1912.",
    sources: [{ label: "Sawyer, History of Santa Clara County (1922)", url: "https://archive.org/details/historyofsantacl00sawy", scan: "historyofsantacl00sawy" }, PROGRAMS],
  },
  {
    name: "J. A. Kerr",
    role: "President, 1912",
    years: "Active 1912",
    bio: "Led the Saratoga Improvement Association in the year of the great pageant, also serving on its Program and Transportation committees. Mrs. Kerr served on Hospitality.",
    sources: [PROGRAMS],
  },
  {
    name: "B. E. Knapp",
    role: "Secretary, 1912 · President, 1913",
    years: "Active 1912–1913",
    bio: "Secretary under Kerr, then president for the fourteenth festival and its children's fête. Mrs. Knapp chaired Music and worked on Guides, Badges and Pennants.",
    sources: [PROGRAMS],
  },
  {
    name: "The Saratoga Foothill Club",
    role: "Co-sponsor throughout",
    years: "Founded 1907",
    bio: "Begun as the Foothill Study Club, its members proposed the 1912 history pageant and co-sponsored the festival with the Improvement Club for the rest of its life. Their Julia Morgan clubhouse of 1915 stands on the old Village Green, where the early festivals were held.",
    sources: [NRHP, { label: "saratogafoothillclub.org", url: "https://saratogafoothillclub.org/" }],
  },
  {
    name: "Sarah Brown",
    role: "In the covered wagon, 1912",
    years: "1912",
    bio: "Daughter of John Brown of Harper's Ferry and a member of the Foothill Club. She rode through the 1912 pageant in an ox-drawn prairie schooner, in the calico dress and sunbonnet she had worn crossing the plains in 1864. Williams asked that the next year's memorial tree be planted for her.",
    sources: [OVERLAND, NRHP],
  },
  {
    name: "Mrs. J. E. Bell",
    role: "Vice-president and orator, 1912",
    years: "Active 1912",
    bio: "A vice-president of the Improvement Association who also served on the Pageant, Pennants and Publicity committees, gave greetings from the platform, and delivered the dedication when the village planted an oak for Williams: “a living memorial of appreciation of you as a neighbor, citizen and friend.”",
    sources: [PROGRAMS, OVERLAND],
  },
  {
    name: "David C. Bell",
    role: "Chairman of arrangements, 1912",
    years: "Active 1912",
    bio: "“One of the leading business men of the village.” He chaired the tree-planting for Williams, calling him the man “whose persistent efforts started our little community along this happy Blossom way.”",
    sources: [OVERLAND, PROGRAMS],
  },
  {
    name: "Senator James D. Phelan",
    portrait: { src: "/archive/people/phelan.jpg", w: 960, h: 1178, alt: "Studio portrait of James D. Phelan, seated, in a dark suit.", caption: "James D. Phelan, photographed in Washington.", credit: "Harris & Ewing · Library of Congress (LCCN 2016858165) · public domain" },
    role: "Vice-president, 1912",
    years: "1861–1930",
    bio: "Former mayor of San Francisco and future U.S. senator, who built Villa Montalvo above Saratoga in 1912. That year's program lists him as a vice-president of the Improvement Association and names him on the afternoon's platform.",
    sources: [PROGRAMS, SHF],
  },
  {
    name: "Robert Loosemore",
    role: "Schoolmaster",
    years: "Active 1902–1913",
    bio: "On the Flowers and Reception committees in 1902, “Prof. Robert Loosemore” by 1912, and in 1913 the teacher who, with Miss Marion Smith and Miss Georgia McCrone, directed the children's Blossom Fête.",
    sources: [PROGRAMS],
  },
  {
    name: "Gov. Hiram Johnson",
    portrait: { src: "/archive/people/johnson.jpg", w: 960, h: 1187, alt: "Studio portrait of Hiram Johnson.", caption: "Hiram W. Johnson.", credit: "Harris & Ewing · Library of Congress, via Wikimedia Commons · public domain" },
    role: "Orator, 1914",
    years: "1914",
    bio: "The Governor of California came as honored guest of the fifteenth festival and delivered the oration.",
    sources: [NRHP],
  },
  {
    name: "Captain Festyn Davies",
    role: "Director of the Festival Chorus",
    years: "1919",
    bio: "“Noted Welsh tenor,” who conducted the massed chorus that filled the grandstand on April 5, 1919, opposite the San José Municipal Band.",
    sources: [{ label: "Photograph caption, 1919" }],
  },
  {
    name: "Alfred Hertz",
    portrait: { src: "/archive/people/hertz.jpg", w: 960, h: 1261, alt: "Studio portrait of the conductor Alfred Hertz as a younger man, bearded, in 1904.", caption: "Alfred Hertz in 1904, twenty-two years before he conducted at Saratoga.", credit: "Aimé Dupont, 1904 · Digital Commonwealth, via Wikimedia Commons · public domain" },
    role: "Conductor, 1926",
    years: "1926",
    bio: "Brought the San Francisco Symphony Orchestra to play in the natural amphitheater on Saratoga Avenue: “probably the high point” of the festival's history.",
    sources: [SHF],
  },
  {
    name: "LeRoy V. Brant",
    role: "Program director, 1927",
    years: "1927",
    bio: "San Jose organist who directed the whole program in 1927, with a chorus of 475 voices drawn from San Francisco and the bay communities. Rain forced it indoors, the first time that had happened. (The Billboard spelled him “Brandt.”)",
    sources: [{ label: "The Billboard, Feb. 26, 1927", url: "https://archive.org/details/sim_billboard_1927-02-26_39_9", scan: "billboard-1927-02-26" }, { label: "Musical America, Apr. 23, 1927", url: "https://archive.org/details/sim_musical-america_1927-04-23_46_1", scan: "sim-musical-america-1927-04-23-46-1" }],
  },
  {
    name: "Lillian Fontaine",
    portrait: { src: "/archive/people/fontaine.jpg", w: 459, h: 562, alt: "Lilian Fontaine seated with her two young daughters, Joan and Olivia.", caption: "Lilian Fontaine with her daughters, Joan and Olivia, about 1922.", credit: "Photographer unknown, about 1922 · Wikimedia Commons · public domain" },
    role: "Director of the festival dances",
    years: "Active 1927",
    bio: "“Mrs. George Fontaine is in charge of the dances,” reported the papers in 1927, when pageants were “an innovation” at the festival. A Foothill Club member, she was the mother of Olivia de Havilland and Joan Fontaine. The National Register form for the clubhouse says her daughters often starred in what she directed; we have not yet found a newspaper that names them on the festival stage.",
    sources: [NRHP, { label: "Menlo Park Recorder, Mar. 25, 1927", url: "https://archive.org/details/cmen_000127", scan: "cmen-000127" }],
  },
  {
    name: "Earl Towner",
    portrait: { src: "/archive/people/towner.jpg", w: 360, h: 545, alt: "Two men standing among orchard trees: Alfred Hertz, bearded, on the left and Earl Towner, in spectacles and a bow tie, on the right.", caption: "Earl Towner (right) with Alfred Hertz at Saratoga, 1926, “a photograph especially taken for Musical America.”", credit: "Musical America, April 10, 1926 · scanned by the Internet Archive · detail" },
    role: "Composer and conductor",
    years: "Active 1925–1926",
    bio: "Wrote the festival its own music: the cantata “The Promise of Spring” in 1925, and “Out of the West,” first performed at the 1926 festival on the same program as the San Francisco Symphony.",
    sources: [{ label: "San Francisco Symphony program book, 1925–26", url: "https://archive.org/details/sfs-1925-1926-v-015", scan: "sfs-1925-1926-v-015" }, { label: "Musical America, Apr. 4, 1925", url: "https://archive.org/details/sim_musical-america_1925-04-04_41_24", scan: "sim-musical-america-1925-04-04-41-24" }],
  },
  {
    name: "Frederick J. Wessels",
    role: "Director and chairman",
    years: "Active 1928–1933",
    bio: "Treasurer of the Civic Center Council that moved the festival to new ground in 1928, then director and chairman when the Saratoga Men's Club ran it through the worst of the Depression.",
    sources: [{ label: "Campbell Interurban Press, Mar. 9, 1928", url: "https://archive.org/details/cacblm_000943", scan: "cacblm-000943" }, { label: "The Canning Trade, Apr. 17, 1933", url: "https://archive.org/details/sim_food-production-management_1933-04-17_55_36", scan: "sim-food-production-management-1933-04-17-55-36" }],
  },
  {
    name: "Clarence Urmy",
    role: "Poet",
    years: "",
    bio: "Saratoga's poet, whose verses “The Blossom Way” were handed to festival visitors. The programs are full of such poems: Earl B. Morris's “Blossom Day” in 1912, Katherine Kennedy's “The Feast of the Blossoms” in 1913.",
    sources: [{ label: "SHF newsletter, Mar. 2014", url: "https://www.saratogahistory.com/newsletters/2014_March.pdf" }, PROGRAMS],
  },
  {
    name: "Florence Cunningham",
    role: "Committee member, then historian",
    years: "Active 1912 · book 1967",
    bio: "“Miss Florence Cunningham” served on the Pageant and Reception committees in 1912. Half a century later she wrote Saratoga's First Hundred Years, the source of most of what is known about the festival.",
    sources: [PROGRAMS, { label: "Saratoga's First Hundred Years", url: "https://archive.org/details/saratogasfirsthu0000cunn" }],
  },
];
