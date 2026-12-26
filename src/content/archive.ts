import type { Plate } from "@/components/Lightbox";

/* ---------- Photographs ---------- */

export type Photo = Plate & { id: string; title: string; date: string };

const P = "/archive/photos";

export const PHOTOS: Photo[] = [
  {
    id: "poster",
    src: `${P}/poster.jpg`,
    w: 1200,
    h: 807,
    title: "Blossom Festival, Saratoga, Santa Clara County",
    date: "Undated",
    alt: "Color poster: a woman in a green dress scatters pink blossoms from a basket beside a flowering tree, with orchards stretching to the hills.",
    caption:
      "The festival's best-known image: a figure of Spring scattering petals over the valley floor. Signed “Haste” at lower left.",
    credit: "Promotional poster stamp · collection of the museum's organizers",
  },
  {
    id: "birdseye",
    src: `${P}/birdseye-1900s.jpg`,
    w: 1150,
    h: 815,
    title: "Bird's-eye view of Saratoga on Blossom Festival Day",
    date: "April 8, early 1900s",
    alt: "Sepia view from a hillside over the village of Saratoga, with orchards in bloom in the foreground and the valley beyond.",
    caption:
      "Inscribed in the negative: “Birds-eye view of Saratoga, Blossom Festival Day, April 8.” The year is no longer legible. The archive's catalogue dates it about 1900, but the first festival was in March; the festival fell on April 8 in both 1902 and 1911, so the year is one of those two. The village sits in a sea of young orchards.",
    credit: "Photograph by Mrs. Hare · California Historical Society collection (CHS-45523)",
  },
  {
    id: "wagons",
    src: `${P}/parade-wagons.jpg`,
    w: 727,
    h: 422,
    title: "The festival parade on Lumber Street",
    date: "Undated, 1910s",
    alt: "Ox-drawn covered wagons, riders and early automobiles parade down a dirt main street lined with interurban tracks.",
    caption:
      "Covered wagons and an ox team head down Lumber Street (today's Big Basin Way) past early automobiles. The 1912 program lists an “Overland Emigrant Train” in its Pageant of Early California Life.",
    credit: "Courtesy of the Saratoga Historical Foundation",
  },
  {
    id: "children",
    src: `${P}/children-procession.jpg`,
    w: 1428,
    h: 877,
    title: "The schoolchildren's procession",
    date: "Undated",
    alt: "A long line of children in white dresses carrying garlands walks along a country road, led by two women in white; a tent, a church steeple and bare hills behind.",
    caption:
      "“Saratoga schoolchildren from the Oak Street School parade to the Blossom Festival, making their way along rural Saratoga Avenue to the festival site. A children's chorus and a maypole dance were part of the festivities.”",
    credit: "Saratoga History Museum · reproduced with this caption in Images of America: Saratoga (Arcadia, 2009)",
  },
  {
    id: "interurban",
    src: `${P}/interurban.jpg`,
    w: 663,
    h: 463,
    title: "Interurban cars at Saratoga",
    date: "Undated",
    alt: "Electric interurban railway cars stand in a row beside a crowd and an early automobile.",
    caption:
      "Electric interurban cars lined up at Saratoga with a festival crowd. The 1912 program boasts that the village is “70 minutes from San Francisco by the new cut-off.”",
    credit: "Photographer unknown",
  },
  {
    id: "float-1914",
    src: `${P}/1914-float.jpg`,
    w: 600,
    h: 368,
    title: "A ship in the parade",
    date: "1914",
    alt: "A parade float built as a white ship hung with American flags and bunting, with three costumed figures on deck, on a road beside orchards.",
    caption:
      "Inscribed “Blossom Festival – Saratoga, 1914.” That year's parade was of “the ships of nations through the Panama canal,” the canal being a ditch and the ships decorated automobiles.",
    credit: "Real-photo postcard, photographer’s mark “W” · dealer’s scan, shown with its watermark until we find a clean copy",
  },
  {
    id: "candy-kids-1917",
    src: `${P}/1917-candy-kids.jpg`,
    w: 1600,
    h: 994,
    title: "The “Candy Kids”",
    date: "1917",
    alt: "Women in wide-brimmed hats and white dresses, carrying baskets trimmed with blossom, crowd around an open automobile with a man in a bowler hat at the wheel.",
    caption: "Inscribed “Blossom Day, ‘Candy Kids,’ Saratoga 1917.” A party with baskets of sweets to sell, in and around an open car among the bare spring trees.",
    credit: "Real-photo postcard, photographer’s mark “W” · dealer’s scan, shown with its watermark until we find a clean copy",
  },
  {
    id: "auto-party-1917",
    src: `${P}/1917-auto-party.jpg`,
    w: 1600,
    h: 1002,
    title: "Blossom Day by automobile",
    date: "1917",
    alt: "The same party of women and their driver in an open automobile parked in an orchard; a sign nailed to a pole reads Protect your Car and Contents.",
    caption: "The same party from further back. The sign on the pole reads “Protect your Car & Contents”: by 1917 the festival had a parking problem.",
    credit: "Real-photo postcard, photographer’s mark “W” · dealer’s scan, shown with its watermark until we find a clean copy",
  },
  {
    id: "crowd-1919",
    src: `${P}/1919-crowd.jpg`,
    w: 600,
    h: 365,
    title: "The crowd and the band",
    date: "April 5, 1919",
    alt: "A brass band in uniform stands before a vast crowd covering a hillside.",
    caption:
      "“Thousands of spectators crowded the hillsides and the flat below at the April 5, 1919, Blossom Festival … while the San José Municipal band plays in front of the stage.”",
    credit: "Photograph by E. R. Freeman · reproduced from a published history",
  },
  {
    id: "chorus-1919",
    src: `${P}/1919-chorus.jpg`,
    w: 590,
    h: 368,
    title: "The Festival Chorus",
    date: "April 5, 1919",
    alt: "A large chorus in white fills a wooden grandstand decorated with blossoming branches; a pianist sits at the front.",
    caption:
      "The Festival Chorus, under the direction of Captain Festyn Davies, “noted Welsh tenor,” fills the grandstand. Inscribed: “Santa Clara Valley Blossom Festival, Saratoga, California, Apr. 5, 1919.”",
    credit: "Photograph by E. R. Freeman · reproduced from a published history",
  },
  {
    id: "panorama-1919",
    src: `${P}/1919-panorama.jpg`,
    w: 2600,
    h: 557,
    title: "The valley in bloom",
    date: "1919",
    alt: "A wide sepia panorama from a grassy hillside: rows of fruit trees white with blossom fill the valley floor around a few farm buildings, with a town among trees beyond and hills fading into haze.",
    caption:
      "A panorama of orchards in full bloom, signed in the negative “© 1919 E. R. Freeman.” Freeman also photographed that spring's festival. The exact viewpoint is not recorded.",
    credit: "Photograph by E. R. Freeman, 1919",
  },
  {
    id: "phelan-1913",
    src: `${P}/phelan-montalvo-1913.jpg`,
    w: 2400,
    h: 1887,
    title: "Senator Phelan's residence, across the orchards",
    date: "1913",
    alt: "Sepia photograph: rows of fruit trees in full white blossom in the foreground; beyond them a long, pale villa sits on open ground at the foot of dark wooded hills.",
    caption:
      "Villa Montalvo, just finished, seen over blossoming orchards from the Saratoga foothills. James D. Phelan was a vice-president of the festival the year before this was taken, and spoke from its platform.",
    credit: "Photograph by Andrew P. Hill · Sempervirens Club of California collection, California State Library (2010-5379)",
  },
  {
    id: "foothills-1913",
    src: `${P}/foothills-1913.jpg`,
    w: 2400,
    h: 1870,
    title: "Saratoga foothills in bloom",
    date: "1913",
    alt: "Sepia photograph: a two-story Victorian house with a wraparound porch stands among blossoming fruit trees, a tall Norfolk pine beside it; a pale villa is visible in the distance under wooded hills.",
    caption:
      "The second of Hill's two views: an orchard home among its trees, with Phelan's new villa small in the distance at left. “Beautiful orchard homes, many of which were thrown open for the entertainment of guests,” as the Overland Monthly put it the year before.",
    credit: "Photograph by Andrew P. Hill · Sempervirens Club of California collection, California State Library (2010-5380)",
  },
  {
    id: "orchard-road",
    src: `${P}/orchard-road.jpg`,
    w: 2400,
    h: 1947,
    title: "An orchard road in the foothills",
    date: "Undated",
    alt: "Black-and-white photograph: a dirt track curves between fruit trees thick with white blossom, with eucalyptus and misty, forested ridges behind.",
    caption: "A dirt road winds through an orchard in full bloom, the Santa Cruz Mountains fading into mist behind.",
    credit: "Catalogue details to be confirmed",
  },
  {
    id: "orchards-1925",
    src: `${P}/orchards-1925.jpg`,
    w: 1024,
    h: 815,
    title: "Santa Clara County orchards in bloom",
    date: "1925",
    alt: "Black-and-white view down a row of fruit trees heavy with white blossom, with the valley and hills beyond under a cloudy sky.",
    caption:
      "The view visitors came for: orchard rows in full bloom running down to the valley floor.",
    credit: "Photographer unknown",
  },
  {
    id: "crowned-1934",
    src: `${P}/1934-crowned.jpg`,
    w: 2000,
    h: 1558,
    title: "Shirley Johnstone among the blossoms",
    date: "March 17, 1934",
    alt: "A young woman in a crown and a long white gown stands framed by blossoming trees, holding a spray of flowers; in the foreground a man in a suit holds a branch out of the way.",
    caption: "The Examiner's slip for this negative names “Shirley Johnstone.” A man at the edge of the frame holds a branch aside for the photographer.",
    credit: "Photograph by H. Ellwood, San Francisco Examiner, March 17, 1934 · San Francisco Examiner photograph archive, The Bancroft Library, UC Berkeley (BANC PIC 2006.029, 092260_05)",
  },
  {
    id: "crowning-1934",
    src: `${P}/1934-crowning.jpg`,
    w: 2000,
    h: 1553,
    title: "The crowning",
    date: "March 17, 1934",
    alt: "An older man in a suit places a crown on the head of a young woman seated on the grass among blossoming trees; two women in long dresses stand on either side.",
    caption: "A crown is set on the seated woman's head. The slip lists “Virginia Kent, Shirley Johnstone, Sibyl Lords and Burt Lyon.”",
    credit: "Photograph by H. Ellwood, San Francisco Examiner, March 17, 1934 · San Francisco Examiner photograph archive, The Bancroft Library, UC Berkeley (BANC PIC 2006.029, 092260_05)",
  },
  {
    id: "orchard-trees-1934",
    src: `${P}/1934-orchard-trees.jpg`,
    w: 2000,
    h: 1562,
    title: "Blossom Week",
    date: "March 17, 1934",
    alt: "Looking under the dark limb of an old fruit tree at rows of smaller trees white with blossom.",
    caption: "One of two views of the orchards the Examiner's photographer made the same day.",
    credit: "Photograph by H. Ellwood, San Francisco Examiner, March 17, 1934 · San Francisco Examiner photograph archive, The Bancroft Library, UC Berkeley (BANC PIC 2006.029, 092260_05)",
  },
  {
    id: "orchard-valley-1934",
    src: `${P}/1934-orchard-valley.jpg`,
    w: 2000,
    h: 1559,
    title: "Orchards to the horizon",
    date: "March 17, 1934",
    alt: "Rows of blossoming fruit trees run down a gentle slope to a wide valley floor, framed by branches in bloom; a car is parked among the trees.",
    caption: "The valley floor, still orchard as far as the camera could see.",
    credit: "Photograph by H. Ellwood, San Francisco Examiner, March 17, 1934 · San Francisco Examiner photograph archive, The Bancroft Library, UC Berkeley (BANC PIC 2006.029, 092260_05)",
  },
  {
    id: "slip-1934",
    src: `${P}/1934-slip.jpg`,
    w: 1600,
    h: 1366,
    title: "The photographer's slip",
    date: "March 17, 1934",
    alt: "A printed newspaper assignment slip, number 833, typed: Blossom Week festival at Saratoga, Shirley Johnstone; Virginia Kent, Shirley Johnstone, Sibyl Lords and Burt Lyon. Handwritten: Saturday, March 17, 1934, Santa Clara Blossom festival, ordered by City Desk, out 10:15, in 4:30, signed H. Ellwood.",
    caption: "The assignment slip filed with the negatives: ordered by the City Desk, out at 10:15, back at 4:30, five plates shot and one published.",
    credit: "San Francisco Examiner photograph archive, The Bancroft Library, UC Berkeley (BANC PIC 2006.029, 092260_05)",
  },
  {
    id: "postcard",
    src: `${P}/blossoms-postcard.jpg`,
    w: 691,
    h: 444,
    title: "“Blossoms, Saratoga”",
    date: "Undated",
    alt: "A lone figure in dark clothing walks a pale path winding between blossoming orchards.",
    caption: "A solitary walker on a path between orchards, on a real-photo postcard sold to visitors.",
    credit: "Tucker Photo",
  },
  {
    id: "burros",
    src: `${P}/downtown-burros.jpg`,
    w: 1200,
    h: 699,
    title: "Pack burros in the village",
    date: "Undated",
    alt: "A string of loaded pack burros and a mounted man stand in a wide dirt street between wooden buildings, hills behind.",
    caption:
      "Saratoga before the orchards made it famous: a pack train in the village street. By 1912 the festival had a “Supt. of Burro Train” and paraded miners and pack animals as living history.",
    credit: "Photographer unknown",
  },
  {
    id: "padres-1912",
    src: `${P}/1912-padres.jpg`,
    w: 1800,
    h: 1177,
    title: "Padres and Indians in the pageant",
    date: "March 23, 1912",
    alt: "A group of men in friars' robes and people in Native American costume stand before a wooden building, one holding a tall cross.",
    caption: "Printed as “Vision of Mission Days. Padres and Indians in the Saratoga Blossom Pageant.” The portrayals are of their time and are shown as a historical record.",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive",
  },
  {
    id: "wagons-left-1912",
    src: `${P}/1912-wagons-left.jpg`,
    w: 1800,
    h: 1526,
    title: "Immigrant wagons in the pageant",
    date: "March 23, 1912",
    alt: "A covered wagon drawn by oxen in an orchard, with onlookers in hats and long coats.",
    caption: "“Events in California's Early History: Immigrant wagons in the Saratoga Blossom Pageant.” Left half of a two-page photograph.",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive · photograph by Western Panorama Co., San Jose",
  },
  {
    id: "wagons-right-1912",
    src: `${P}/1912-wagons-right.jpg`,
    w: 1800,
    h: 1526,
    title: "Immigrant wagons, continued",
    date: "March 23, 1912",
    alt: "A second covered wagon with a man standing on its seat, children and adults gathered around it under the trees.",
    caption: "Right half of the same photograph of the immigrant wagons.",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive · photograph by Western Panorama Co., San Jose",
  },
  {
    id: "admission-1912",
    src: `${P}/1912-admission-float.jpg`,
    w: 1800,
    h: 1666,
    title: "California's admission to the Union",
    date: "March 23, 1912",
    alt: "Four young women in white on a float decked with greenery, one holding a flag with a bear on it.",
    caption: "“Floats in the Saratoga Blossom Pageant symbolizing California's admission into the Union. Represented in the tableau are Miss Adelaide Sterne, Miss Icile Wilson, Miss Mildred Sterne and Miss Helen Knapp.”",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive",
  },
  {
    id: "motoring-1912",
    src: `${P}/1912-motoring.jpg`,
    w: 1800,
    h: 1256,
    title: "Motoring through the blossoms",
    date: "March 1912",
    alt: "An open touring car on a curving dirt road between rows of fruit trees in full bloom.",
    caption: "“Motoring through the miles and miles of blooms during the recent Blossom Festival at Saratoga, California.”",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive · photograph by Arthur Spaulding Co.",
  },
  {
    id: "hill-corner-1912",
    src: `${P}/1912-hill-corner.jpg`,
    w: 1800,
    h: 1228,
    title: "A hill corner of the festival",
    date: "March 1912",
    alt: "A touring car with passengers stopped on an orchard road, blossoming trees on both sides and a wooded hill behind.",
    caption: "“A hill corner of the Saratoga Blossom Festival.”",
    credit: "Overland Monthly, May 1912 · scanned by the Internet Archive · photograph by Arthur Spaulding Co.",
  },
  {
    id: "crossroads-1917",
    src: `${P}/1917-crossroads.jpg`,
    w: 1800,
    h: 1517,
    title: "A Blossom Time crossroads",
    date: "March 1917",
    alt: "A touring car full of passengers at a country crossroads lined with blossoming trees.",
    caption: "“A typical Blossom Time crossroads at Saratoga.”",
    credit: "San Francisco News Letter, March 31, 1917 · photographs by Arthur Spaulding Co. · scanned by the Internet Archive",
  },
  {
    id: "tonneau-1917",
    src: `${P}/1917-tonneau.jpg`,
    w: 1800,
    h: 1401,
    title: "Gathering blossoms from the car",
    date: "March 1917",
    alt: "Two women in hats in the back of an open car, one reaching up to a branch heavy with blossom.",
    caption: "“Mrs. L. G. Rowell, seated, Mrs. H. O. Alexander, gathering choice blossoms from the tonneau of their White car.”",
    credit: "San Francisco News Letter, March 31, 1917 · photographs by Arthur Spaulding Co. · scanned by the Internet Archive",
  },
  {
    id: "rowell-1917",
    src: `${P}/1917-rowell-party.jpg`,
    w: 1800,
    h: 1453,
    title: "The Rowell party",
    date: "March 1917",
    alt: "A large open touring car with several passengers parked beside blossoming trees.",
    caption: "Mr. and Mrs. L. G. Rowell and guests in their White touring car, from the article “With a Mad March Hare at Saratoga Blossom Festival.”",
    credit: "San Francisco News Letter, March 31, 1917 · photographs by Arthur Spaulding Co. · scanned by the Internet Archive",
  },
  {
    id: "chorus-1920",
    src: `${P}/1920-chorus.jpg`,
    w: 1800,
    h: 1050,
    title: "The Community Chorus",
    date: "March 1920",
    alt: "A conductor at a piano leads rows of singers, many of the women in white, on an outdoor stage among trees.",
    caption: "“The Community Chorus, Under the Leadership of Alexander Stewart, Giving Its Program in the Sylvan Setting, at Blossom Valley, Saratoga, Cal.”",
    credit: "Musical America, April 24, 1920 · scanned by the Internet Archive",
  },
  {
    id: "tree-1921",
    src: `${P}/1921-ganett-johnson.jpg`,
    w: 1800,
    h: 1506,
    title: "“She Tells the World, for Santa Clara”",
    date: "March 19, 1921",
    alt: "A high-contrast newspaper photograph of a smiling young woman perched in the branches of a blossoming tree.",
    caption: "Miss Ganett Johnson in a prune tree. She was one of the young women who handed prune confections to visitors on the festival's first day.",
    credit: "Oakland Tribune, March 20, 1921 · scanned by the Internet Archive",
  },
  {
    id: "college-1924",
    src: `${P}/1924-teachers-college.jpg`,
    w: 1800,
    h: 1343,
    title: "The jubilee at the Teachers College",
    date: "March 20, 1924",
    alt: "Dozens of dancers in white spread across a lawn before a long arcaded building, with a crowd watching from its edge.",
    caption: "“A portion of the Blossom Festival; in the grounds of the State Teachers' College,” San Jose, where the Silver Jubilee opened.",
    credit: "Overland Monthly, June 1924 · scanned by the Internet Archive",
  },
  {
    id: "queen-1924",
    src: `${P}/1924-queen-court.jpg`,
    w: 1800,
    h: 845,
    title: "The Blossom Queen and her court",
    date: "March 20, 1924",
    alt: "A queen in a long train and crown stands with attendants, pages and children before an arcade hung with blossoms.",
    caption: "“The Blossom Queen and her court,” at the coronation in San Jose.",
    credit: "Overland Monthly, June 1924 · scanned by the Internet Archive",
  },
  {
    id: "hertz-towner-1926",
    src: `${P}/1926-hertz-towner.jpg`,
    w: 1800,
    h: 777,
    title: "Hertz and Towner among the orchards",
    date: "March 1926",
    alt: "A magazine layout: two views across blossoming orchards flank an oval portrait of two men in suits standing together.",
    caption: "Alfred Hertz, conductor of the San Francisco Symphony (left), and Earl Towner, in “a photograph especially taken for Musical America,” between two views of the festival's setting.",
    credit: "Musical America, April 10, 1926 · scanned by the Internet Archive",
  },
  {
    id: "children-1916",
    src: `${P}/children-booklet-1916.jpg`,
    w: 1800,
    h: 1244,
    title: "Children at the Blossom Festival",
    date: "1916 or earlier",
    alt: "A line of small children in white, garlanded with flowers, marching past a wooden building.",
    caption: "“Children at Blossom Festival, Saratoga,” from the booklet “Saratoga, Gateway to Big Basin,” catalogued 1916. The photograph is from that year or before.",
    credit: "UC Davis Library, via California Revealed · public domain",
  },
  {
    id: "film-crowd-1921",
    src: `${P}/c1921-film-crowd.jpg`,
    w: 1800,
    h: 1200,
    title: "The crowd on the hillside",
    date: "1921 or earlier",
    alt: "A film frame: blossom branches in the foreground, rows of parked automobiles, and a hillside covered with spectators.",
    caption: "A frame from “Journeys Through the Valley of Heart's Delight,” released in 1921, whose title card reads “Annual County Blossom Festival at Saratoga.”",
    credit: "Ford Educational Library · U.S. National Archives (FC-FC-2437)",
  },
  {
    id: "film-chorus-1921",
    src: `${P}/c1921-film-chorus.jpg`,
    w: 1800,
    h: 1200,
    title: "The chorus on the outdoor stage",
    date: "1921 or earlier",
    alt: "A film frame: a large chorus, the women in white, massed on an open-air stage above a dense crowd.",
    caption: "A second frame from the same 1921 film.",
    credit: "Ford Educational Library · U.S. National Archives (FC-FC-2437)",
  },
];

export const photo = (id: string) => PHOTOS.find((p) => p.id === id)!;

/* ---------- Printed programs ---------- */

export type Program = {
  id: string;
  year: number;
  ordinal: string;
  date: string;
  publisher: string;
  summary: string;
  highlights: string[];
  pages: Plate[];
};

const page = (n: number, w: number, h: number, alt: string, caption?: string): Plate => ({
  src: `/archive/programs/p${n}.jpg`,
  w,
  h,
  alt,
  caption,
  credit: "Original festival program",
});

export const PROGRAMS: Program[] = [
  {
    id: "1902",
    year: 1902,
    ordinal: "Third Annual",
    date: "Tuesday, April 8, 1902",
    publisher: "Saratoga Improvement Society",
    summary:
      "A single folded sheet. Guests were met at the Los Gatos train and driven “through prune orchards to Saratoga”; dinner at Kane's Hall cost fifty cents.",
    highlights: [
      "Officers and every committee, from Flowers to Congress Water",
      "“California Hymn” by Mrs. L. M. Howard",
      "A wreath of blossoms for the best original conundrum",
    ],
    pages: [
      page(1, 1236, 955, "1902 program, outside: California Hymn, The Foot-Path to Peace, and the welcome with officers and committees.", "Outside of the 1902 program: the welcome, the officers of the Saratoga Improvement Society and the Committee of Arrangements."),
      page(2, 1600, 1236, "1902 program, inside: the day's programme surrounded by advertisements from Saratoga merchants.", "Inside: the day's programme, from the 9 a.m. committee meeting to the 5 p.m. special train."),
    ],
  },
  {
    id: "1912",
    year: 1912,
    ordinal: "Thirteenth Annual",
    date: "Saturday, March 23, 1912",
    publisher: "Saratoga Improvement Association",
    summary:
      "A ten-page booklet for a two-day event: Blossom Day on Saturday with a Pageant of Early California Life, and a Blossom Sunday service.",
    highlights: [
      "Edwin Sidney Williams named “Father” of Blossom Festival",
      "Pageant: Indians, padres, caballeros, miners and an overland emigrant train",
      "Every committee member listed by name, down to the Supt. of Burro Train",
    ],
    pages: [
      page(3, 1236, 1600, "1912 program cover: Thirteenth Annual Blossom Festival.", "Cover, with an orchard panorama and the officers of the Saratoga Improvement Association."),
      page(4, 1236, 1600, "1912 program: advertisements and a history of the first commercial prune orchard."),
      page(5, 1236, 1600, "1912 program: Blossom Day schedule and the Pageant of Early California Life.", "The day's program and the Pageant of Early California Life."),
      page(6, 1236, 1600, "1912 program: afternoon speakers and Blossom Sunday.", "Afternoon music and addresses, and the order of service for Blossom Sunday."),
      page(7, 1236, 1600, "1912 program: Blossom Sunday continued, and facts about the Santa Clara Valley."),
      page(8, 1236, 1600, "1912 program: Saratoga advertisements."),
      page(9, 1236, 1600, "1912 program: a welcome from the merchants of San Jose."),
      page(10, 1236, 1600, "1912 program: “Consider what these wonderful blossoms have done.”", "“Consider what these wonderful blossoms have done.”"),
      page(11, 1600, 1236, "1912 program: the full list of committees.", "Every committee of the 1912 festival."),
      page(12, 1600, 1236, "1912 program back cover: The New Saratoga Inn will open about May 1, 1912."),
    ],
  },
  {
    id: "1913",
    year: 1913,
    ordinal: "Fourteenth Annual",
    date: "Saturday, March 29, 1913",
    publisher: "Saratoga Improvement Association",
    summary:
      "The year of Queen Margaret and her court: a children's Blossom Fête on the Green, with drills by the knights and maids of the Prune Blossoms and an evening automobile parade.",
    highlights: [
      "“The Feast of the Blossoms,” a poem by Katherine Kennedy",
      "Maypole, Grecian dance and butterfly drill",
      "An Oriental Fête at Nippon Mura",
    ],
    pages: [
      page(13, 1236, 1600, "1913 program cover: Fourteenth Annual Blossom Festival.", "Cover, with the poem “The Feast of the Blossoms.”"),
      page(14, 1236, 1600, "1913 program: Blossom Day schedule and the Blossom Fête.", "The day's program and the start of the Blossom Fête on the Green."),
      page(15, 1236, 1600, "1913 program: the Blossom Fête continued, afternoon speakers and Blossom Sunday."),
      page(16, 1236, 1600, "1913 program: hymns and the Oriental Fête at Nippon Mura."),
    ],
  },
];

export const program = (id: string) => PROGRAMS.find((p) => p.id === id)!;

/* ---------- Film ---------- */

export type Film = {
  id: string;
  src: string;
  poster: string;
  /** Heading, split so the second half can be set in italics. */
  heading: [string, string];
  title: string;
  description: string;
  credit: string;
  url?: string;
  host?: string;
};

export const FILMS: Film[] = [
  {
    id: "1931",
    src: "/archive/film/saratoga-1931.mp4",
    poster: "/archive/film/saratoga-1931-poster.jpg",
    heading: ["March 1931,", "in motion"],
    title: "Saratoga Blossom Festival, March 1931",
    description:
      "A short reel of home-movie footage: dancers in white on a garlanded stage between tall columns, a hillside packed with spectators, and a field of parked automobiles stretching toward the mountains. Silent.",
    credit:
      "Pioneers Film Archive, California Pioneers of Santa Clara County. Donated by James Carter; transferred by Rick Helin; edited by Bill Foley.",
    url: "https://www.californiapioneers.com/",
    host: "californiapioneers.com",
  },
  {
    id: "crowd",
    src: "/archive/film/festival-crowd.mp4",
    poster: "/archive/film/festival-crowd-poster.jpg",
    heading: ["The 1920s,", "faces in the crowd"],
    title: "Blossom Festival in Saratoga, 1920s",
    description:
      "Through a frame of blossom, rows of parked automobiles and a crowd beyond; then close on the audience, women in wide flowered hats and bearded men in their Sunday black; then a massed chorus in white on a garlanded stage. The reel ends away from the festival, with a street and a long pan across the town of Palo Alto. Silent.",
    credit:
      "Oddball Films, clip 90003_12801_11, catalogued as “1920s Blossom Festival in Saratoga and the Town of Palo Alto.” Shown here as the library's preview copy, with its reference number on screen.",
    url: "https://www.oddballfilms.com/clip/1920s-blossom-festival-in-saratoga-and-the-town-of-palo-alto_90003_12801_11",
    host: "oddballfilms.com",
  },
];
