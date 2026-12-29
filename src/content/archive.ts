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
    id: "hill-1903",
    src: `${P}/1903-hill-photo.jpg`,
    w: 1190,
    h: 1150,
    title: "“Scene of the Blossom Festival”",
    date: "Printed April 4, 1903",
    alt: "View down a wooded hillside to a road, a long pale building and scattered houses, with bare and wooded hills behind.",
    caption: "Printed on the morning of the 1903 festival over the words “Scene of the blossom festival in Santa Clara Valley,” so taken earlier. The paper does not say exactly where.",
    credit: "“Hill Photo” · San Francisco Call, April 4, 1903 · Library of Congress",
  },
  {
    id: "johnston-1904",
    src: `${P}/1904-johnston.jpg`,
    w: 1075,
    h: 1250,
    title: "Edwin K. Johnston, chairman",
    date: "Printed April 6, 1904",
    alt: "Newspaper portrait of a clean-shaven man in a dark suit, in a drawn frame hung with flowers.",
    caption: "E. K. Johnston of the San Jose Mercury, who presided over the 1904 festival.",
    credit: "“Hill San Jose Photo” · San Francisco Call, April 6, 1904 · Library of Congress",
  },
  {
    id: "beauties-1920",
    src: `${P}/1920-beauties-blossoms.jpg`,
    w: 610,
    h: 1440,
    title: "“Beauties and Blossoms”",
    date: "Printed March 28, 1920",
    alt: "Three women, one above another, look out from branches thick with blossom.",
    caption: "“Several San Jose young women in a bower of blossoms at Saratoga. Mrs. Raymond McMahon below. Above, two of her guests.”",
    credit: "Oakland Tribune, March 28, 1920 · scanned by the Internet Archive",
  },
  {
    id: "album-1920",
    src: `${P}/1920-album-page.jpg`,
    w: 2200,
    h: 1645,
    title: "A family's snapshot of the chorus",
    date: "About 1920",
    alt: "A black album page with three snapshots. The lower right one shows a chorus in white on an outdoor stand, seen over the hats of the crowd.",
    caption: "Lower right: “Blossom Festival, Saratoga, California,” in the Berryessa family's album. The year comes from the captions on the page that follows. The whole page is shown.",
    credit: "History San José, Berryessa family album, 1998-261-1 · CC BY-NC-ND 4.0",
  },
  {
    id: "radio-crew-1922",
    src: `${P}/1922-radio-crew.jpg`,
    w: 2200,
    h: 1719,
    title: "The radio at the festival",
    date: "April 1–2, 1922",
    alt: "An album page. In the photograph, seven people stand in a field beside tables of radio equipment, two horns and a very long wooden horn, with a sign reading Radio Music.",
    caption: "“Photograph of Radio Apparatus used at the Field near Saratoga.” The typed caption names Ray G. Herrold, Mrs. Sybil M. Herrold, Dr. Chas. D. Herrold, two students, and Adrian Klein and his father.",
    credit: "History San José, Herrold album, 2021-23-6 · CC BY-NC-ND 4.0",
  },
  {
    id: "radio-program-1922",
    src: `${P}/1922-radio-program.jpg`,
    w: 1823,
    h: 2400,
    title: "The Radio Concert Program",
    date: "April 1–2, 1922",
    alt: "A worn printed sheet on an album page, headed Saratoga Blossom Festival Radio Concert Program, listing concerts by the hour for Saturday and Sunday.",
    caption: "“Something new every minute.” The printed program of the radio concerts, “at the Radio Field.”",
    credit: "History San José, Herrold album, 2021-23-6 · CC BY-NC-ND 4.0",
  },
  {
    id: "valley-1923",
    src: `${P}/1923-valley-in-bloom.jpg`,
    w: 2200,
    h: 797,
    title: "The valley in bloom, near Saratoga",
    date: "Printed July 1923",
    alt: "A wide view through blossoming branches over flowering orchards to low hills.",
    caption: "“The Santa Clara Valley is very beautiful in spring when the fruit trees are in bloom. Near Saratoga, California.”",
    credit: "J. C. Gordon · California Southland, July 1923 · scanned by the Internet Archive",
  },
  {
    id: "crowned-1924",
    src: `${P}/1924-queen-tribune.jpg`,
    w: 1332,
    h: 2200,
    title: "Queen Eveleen, just crowned",
    date: "March 20, 1924",
    alt: "Newspaper page with two pictures: a crowd filling a college quadrangle, and below it a seated young queen with a scepter among pages and attendants.",
    caption: "Below: Miss Eveleen Allen, “just after receiving the crown and scepter which made her queen of the Saratoga Silver Jubilee Blossom festival.” Above: visiting Rotarians at lunch in San Jose.",
    credit: "Oakland Tribune, March 21, 1924 · scanned by the Internet Archive",
  },
  {
    id: "crowd-1936",
    src: `${P}/1936-examiner-05.jpg`,
    w: 800,
    h: 639,
    title: "The hillside crowd",
    date: "March 22, 1936 (date queried by the library)",
    alt: "Hundreds of people in hats and coats sit close together on a grassy slope, with oaks and power lines behind.",
    caption: "The audience on the hillside. The writing on the negative reads backwards in the library's scan, so the view may be reversed left to right.",
    credit: "Harold Ellwood · Fang family San Francisco examiner photograph archive © The Regents of the University of California, The Bancroft Library, University of California, Berkeley · CC BY 4.0",
  },
  {
    id: "alice-taylor-1936",
    src: `${P}/1936-examiner-04.jpg`,
    w: 800,
    h: 639,
    title: "Alice Taylor among the flowers",
    date: "March 22, 1936 (date queried by the library)",
    alt: "A smiling young woman with dark hair looks out from flowering branches.",
    caption: "Alice Taylor, named on the negative. The photographer's slip calls her a Los Gatos High School girl, of Saratoga. The scan may be reversed left to right.",
    credit: "Harold Ellwood · Fang family San Francisco examiner photograph archive © The Regents of the University of California, The Bancroft Library, University of California, Berkeley · CC BY 4.0",
  },
  {
    id: "foothills-1907",
    src: `${P}/1907-foothills.jpg`,
    w: 586,
    h: 374,
    title: "The foothills, two days before the rain",
    date: "Printed March 21, 1907",
    alt: "Rows of orchard trees run across rolling foothills, with a small barn in the foreground.",
    caption: "“Blossom time in the foothills between Los Gatos and Saratoga,” above the notice for the festival that the rain washed out.",
    credit: "Los Gatos Mail, March 21, 1907 · California Digital Newspaper Collection",
  },
  {
    id: "cartoon-1907",
    src: `${P}/1907-williams-cartoon.jpg`,
    w: 244,
    h: 536,
    title: "The Sunshine man",
    date: "March 13, 1907",
    alt: "Pen cartoon of a lean, bearded man in a tailcoat and bow tie, striding forward with rays around his head and a bag lettered Sunshine.",
    caption: "“The cartoonist's idea of Rev. Edwin Sidney Williams of Saratoga.” His bag is lettered “Sun Shine.”",
    credit: "San Jose Mercury, March 13, 1907 · California Digital Newspaper Collection",
  },
  {
    id: "star-panorama-1923",
    src: `${P}/1923-saratoga-star-panorama.jpg`,
    w: 1240,
    h: 590,
    title: "“Saratoga Blossoms”",
    date: "Printed March 22, 1923",
    alt: "A wide view over orchards in full bloom to a line of trees and the open valley beyond.",
    caption: "The front page of the Saratoga Star, two days before the festival.",
    credit: "Courtesy San Jose Mercury, in the Saratoga Star, March 22, 1923 · California Digital Newspaper Collection",
  },
  {
    id: "star-program-1923",
    src: `${P}/1923-saratoga-star-program.jpg`,
    w: 650,
    h: 1990,
    title: "The program of 1923",
    date: "Printed March 22, 1923",
    alt: "A tall newspaper box headed Blossom Festival Program, listing the music for Saturday and Sunday.",
    caption: "The program for both days, as the Saratoga Star printed it. We have not seen a separate printed program for this year.",
    credit: "Saratoga Star, March 22, 1923 · California Digital Newspaper Collection",
  },
  {
    id: "float-california-1912",
    src: `${P}/1912-float-california.jpg`,
    w: 2200,
    h: 1360,
    title: "The float “California”",
    date: "1912",
    alt: "Two dark horses draw a flat wagon decked with evergreens and garlands. A driver in white sits high in front; behind, a woman in white holds a flag lettered California and another sits crowned on a throne. Spectators line the electric railway track.",
    caption: "A real-photo postcard lettered “Float ‘California’ Saratoga Blossom Festival – 1912” and signed “Webbs Photo 199.” The library identifies Bessie Farwell aboard.",
    credit: "Courtesy of Los Gatos Library, Farwell Family Collection, FAR002",
  },
  {
    id: "friends-blossoms-1931",
    src: `${P}/1931-friends-blossoms.jpg`,
    w: 2000,
    h: 1496,
    title: "Three friends with blossoms",
    date: "1931",
    alt: "Three young women stand close together under a blossoming tree, looking over a cut branch of flowers.",
    caption: "Libby Stewart, Oneda Stapp and Mima Templeman at the time of the 1931 festival.",
    credit: "Courtesy of Los Gatos Library, Templeman Collection, TEM001",
  },
  {
    id: "friends-orchard-1931",
    src: `${P}/1931-friends-orchard.jpg`,
    w: 1461,
    h: 2000,
    title: "In the orchard",
    date: "1931",
    alt: "Three young women pose one behind another in an orchard in bloom, the first crouching, the last standing.",
    caption: "Elizabeth (Libby) Stewart, Mima Templeman and Oneda Stapp in a blossoming orchard at the time of the 1931 festival.",
    credit: "Courtesy of Los Gatos Library, Hardwicke Mima Templeman Collection, TEM002",
  },
  {
    id: "friends-tree-1931",
    src: `${P}/1931-friends-tree.jpg`,
    w: 1459,
    h: 2000,
    title: "Up the tree",
    date: "1931",
    alt: "Three young women at a blossoming fruit tree: one swings from a branch, one stands beside the trunk, and one has climbed into the fork.",
    caption: "Oneda Stapp, Libby Stewart and Mima Templeman climbing a tree in bloom, 1931.",
    credit: "Courtesy of Los Gatos Library, Templeman Collection, TEM003",
  },
  {
    id: "de-havilland-c1930",
    src: `${P}/c1930-de-havilland.jpg`,
    w: 1591,
    h: 2000,
    title: "Olivia de Havilland as a festival dancer",
    date: "About 1930",
    alt: "A girl in a light tunic, with blossoms in her hair and a garland across her shoulder, reaches up toward the branches of a flowering tree.",
    caption: "Olivia de Havilland in costume as a festival dancer. The date is the library's estimate, from the years when she lived in Saratoga.",
    credit: "Courtesy of Los Gatos Library, PAG033",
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
    id: "woodcut-1937",
    src: `${P}/1937-thompson-woodcut.jpg`,
    w: 800,
    h: 642,
    title: "“Blossom Festival, Saratoga”",
    date: "1937",
    alt: "A woodcut in bold black line: a dancer in a short skirt bends over a tiled open-air stage backed by a row of columns and a wall of blossoming trees, while crowds drawn as rows of round heads stand around it and motor cars are parked at the edge.",
    caption: "A woodcut by Robert W. Thompson (1903–2000), titled and dated in pencil and published by the San Francisco Art Association in 1937. It is the only picture of the festival by an artist that we know of.",
    credit: "Robert W. Thompson, woodcut, 1937 · image courtesy of The Annex Galleries, Santa Rosa",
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
    credit: "Ford Educational Library · Ford Motor Company Collection, U.S. National Archives (FC-FC-2437, NAID 92285)",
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
    credit: "Ford Educational Library · Ford Motor Company Collection, U.S. National Archives (FC-FC-2437, NAID 92285)",
  },
  {
    id: "film-stage-1931",
    src: `${P}/1931-film-stage.jpg`,
    w: 960,
    h: 720,
    title: "The stage of garlanded columns",
    date: "March 1931",
    alt: "A film frame: dancers in white on an open-air stage set with tall white columns hung with garlands, a dense crowd below.",
    caption: "From the only moving pictures of the festival we can date exactly: the stage in March 1931, with dancers in white between garlanded columns.",
    credit: "Frame from the Pioneers Film Archive, California Pioneers of Santa Clara County",
  },
  {
    id: "film-cars-1931",
    src: `${P}/1931-film-cars.jpg`,
    w: 960,
    h: 720,
    title: "A field of automobiles",
    date: "March 1931",
    alt: "A film frame: hundreds of parked cars under trees, with people walking among them in the foreground.",
    caption: "The same film pans across the parking field. The interurban still ran, but the crowd now came by car.",
    credit: "Frame from the Pioneers Film Archive, California Pioneers of Santa Clara County",
  },
  {
    id: "film-valley-1931",
    src: `${P}/1931-film-valley.jpg`,
    w: 960,
    h: 720,
    title: "Cars to the foot of the hills",
    date: "March 1931",
    alt: "A film frame: rows of parked cars stretching toward open hills and mountains.",
    caption: "The parked cars reach toward the Santa Cruz Mountains.",
    credit: "Frame from the Pioneers Film Archive, California Pioneers of Santa Clara County",
  },
  {
    id: "film-title-1921",
    src: `${P}/c1921-film-title.jpg`,
    w: 720,
    h: 480,
    title: "“Annual County Blossom Festival at Saratoga”",
    date: "1921 or earlier",
    alt: "A silent-film title card in white lettering on black reading “Annual County Blossom Festival at Saratoga,” marked Ford Educational Library.",
    caption: "The title card that introduces the festival in “Journeys Through the Valley of Heart's Delight,” released in 1921.",
    credit: "Ford Educational Library · Ford Motor Company Collection, U.S. National Archives (FC-FC-2437, NAID 92285)",
  },
  {
    id: "film-faces",
    src: `${P}/film-crowd-faces.jpg`,
    w: 600,
    h: 372,
    title: "Faces in the crowd",
    date: "1921 or earlier",
    alt: "A film frame: a white-haired man and women in large flowered hats seated close together in a crowd, looking to the left.",
    caption: "A close view of the audience from the second reel in the Archive. Other shots on that reel also appear in the Ford film released in 1921.",
    credit: "Frame from a reel held by Oddball Films (90003_12801)",
  },
  {
    id: "film-hats",
    src: `${P}/film-crowd-hats.jpg`,
    w: 600,
    h: 372,
    title: "A sea of hats",
    date: "1921 or earlier",
    alt: "A film frame: a tightly packed audience seen from above, nearly every head in a wide-brimmed hat.",
    caption: "The audience from above, from the same reel.",
    credit: "Frame from a reel held by Oddball Films (90003_12801)",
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
  /** Set when the original is not ours: who has it. */
  holder?: string;
  /** The scans, exactly as they were made. */
  pages: Plate[];
  /** The same pages cut out along the paper's edge, for the 3D reader. */
  pieces: Piece[];
};

/** One thing you could pick up: a folded program, a booklet or a loose sheet. */
export type Piece = {
  /** Size of one page. */
  w: number;
  h: number;
  /** In reading order: front, back of the first leaf, and so on. */
  leaves: { src: string; alt: string; scan: number }[];
};

const leaf = (name: string, scan: number, alt: string) => ({ src: `/archive/programs/leaves/${name}.webp`, scan, alt });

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
    id: "1901",
    year: 1901,
    ordinal: "Second",
    date: "Friday, March 15, 1901",
    publisher: "Printed at the Saratoga Star office",
    holder: "San José Public Library",
    summary:
      "A single sheet, printed on both sides, headed “The Blossoms Bloom For You!” The library that holds it catalogues it as March 1918, but a pencilled note in the margin reads “Mar. 14 – 1901” (the newspapers give the 15th), and the day it sets out, with dinner at Kane's Hall and athletics on the school grounds, is the festival of the first years.",
    highlights: [
      "The order of the day, from the 11:30 welcome at the school house to the 7:30 evening program at Kane's Hall",
      "The “Blossom Fete Song,” to the tune of “Beulah Land,” credited to the Saratoga Star",
      "“Li Hung Chang's Lullaby to the Powers,” Anonymous",
    ],
    pages: [
      {
        src: "/archive/programs/p17.jpg",
        w: 1500,
        h: 2549,
        alt: "1901 program, front: “The Blossoms Bloom For You!” with the times of the day, the afternoon and evening programs, merchants' advertisements, and a pencilled note in the margins.",
        caption: "Front: the order of the day and the afternoon and evening programs. The pencilled note in the right margin reads “Mar. 14 – 1901.”",
        credit: "Clyde Arbuckle Ephemera Collection, San José Public Library California Room · public domain",
      },
      {
        src: "/archive/programs/p18.jpg",
        w: 1500,
        h: 2562,
        alt: "1901 program, back: the words of the “Blossom Fete Song,” to the tune of Beulah Land, signed Saratoga Star.",
        caption: "Back: the “Blossom Fete Song,” sung by the audience in the afternoon and again to close the evening.",
        credit: "Clyde Arbuckle Ephemera Collection, San José Public Library California Room · public domain",
      },
    ],
    pieces: [
      {
        w: 1300,
        h: 2214,
        leaves: [
          leaf("1901-1", 0, "1901 program, front: the order of the day and the afternoon and evening programs."),
          leaf("1901-2", 1, "1901 program, back: the words of the “Blossom Fete Song.”"),
        ],
      },
    ],
  },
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
    pieces: [
      {
        w: 799,
        h: 1059,
        leaves: [
          leaf("1902-1", 0, "1902 program, front: the welcome, the officers and the committees."),
          leaf("1902-2", 1, "1902 program, inside left: the programme from 9 a.m. to 5 p.m., beside advertisements."),
          leaf("1902-3", 1, "1902 program, inside right: the programme continued, beside advertisements."),
          leaf("1902-4", 0, "1902 program, back: the California Hymn and The Foot-Path to Peace."),
        ],
      },
    ],
  },
  {
    id: "1912",
    year: 1912,
    ordinal: "Thirteenth Annual",
    date: "Saturday, March 23, 1912",
    publisher: "Saratoga Improvement Association",
    summary:
      "An eight-page stapled booklet and a separate printed sheet, for a two-day event: Blossom Day on Saturday with a Pageant of Early California Life, and a Blossom Sunday service.",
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
      page(12, 1600, 1236, "1912 program, back of the separate sheet: The New Saratoga Inn will open about May 1, 1912."),
    ],
    pieces: [
      {
        w: 1100,
        h: 1563,
        leaves: [
          leaf("1912-1", 0, "1912 program: cover: Thirteenth Annual Blossom Festival."),
          leaf("1912-2", 1, "1912 program: advertisements and a history of the first commercial prune orchard."),
          leaf("1912-3", 2, "1912 program: Blossom Day schedule and the Pageant of Early California Life."),
          leaf("1912-4", 3, "1912 program: afternoon speakers and Blossom Sunday."),
          leaf("1912-5", 4, "1912 program: Blossom Sunday continued, and facts about the Santa Clara Valley."),
          leaf("1912-6", 5, "1912 program: Saratoga advertisements."),
          leaf("1912-7", 6, "1912 program: a welcome from the merchants of San Jose."),
          leaf("1912-8", 7, "1912 program: “Consider what these wonderful blossoms have done”."),
        ],
      },
      {
        w: 1562,
        h: 1016,
        leaves: [
          leaf("1912-sheet-1", 8, "1912 program, separate sheet: the full list of committees."),
          leaf("1912-sheet-2", 9, "1912 program, back of the separate sheet: The New Saratoga Inn will open about May 1, 1912."),
        ],
      },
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
    pieces: [
      {
        w: 1100,
        h: 1563,
        leaves: [
          leaf("1913-1", 0, "1913 program: cover: Fourteenth Annual Blossom Festival."),
          leaf("1913-2", 1, "1913 program: Blossom Day schedule and the Blossom Fête."),
          leaf("1913-3", 2, "1913 program: the Blossom Fête continued, afternoon speakers and Blossom Sunday."),
          leaf("1913-4", 3, "1913 program: hymns and the Oriental Fête at Nippon Mura."),
        ],
      },
    ],
  },
];

/* ---------- Programs we have found but do not hold ---------- */

export type FoundProgram = {
  year: number;
  title: string;
  /** Who printed it, or who has it. */
  where: string;
  note: string;
  url: string;
  linkLabel: string;
  plates?: Plate[];
  /** How the preview is framed: which end of a tall clipping, or the whole sheet. */
  show?: "top" | "middle" | "bottom" | "whole";
};

const cdnc = (id: string) => `https://cdnc.ucr.edu/?a=d&d=${id}`;
const clip = (src: string, w: number, h: number, alt: string, caption: string, credit: string): Plate => ({ src, w, h, alt, caption, credit });

export const FOUND_PROGRAMS: FoundProgram[] = [
  {
    year: 1920,
    title: "The Sunday chorus",
    where: "Printed in the Oakland Tribune, March 28, 1920",
    note: "Under the heading “Today's Program”: Mozart, Rossini and Haydn, with old songs between.",
    url: "https://archive.org/details/oakland-tribune-1920-03-28",
    linkLabel: "Internet Archive",
    show: "bottom",
    plates: [
      clip("/archive/sources/oakland-tribune-1920-03-28.jpg", 485, 1707, "Newspaper column on the 1920 festival, ending with the program of the chorus.", "The program begins under “Today's Program,” near the foot of the column.", "Not in our collection · Oakland Tribune, March 28, 1920 · scanned by the Internet Archive"),
      clip("/archive/sources/oakland-tribune-1920-03-28-page.jpg", 1529, 2000, "Full page of the Oakland Tribune, March 28, 1920.", "The full page.", "Not in our collection · Oakland Tribune, March 28, 1920 · scanned by the Internet Archive"),
    ],
  },
  {
    year: 1922,
    title: "The Radio Concert Program",
    where: "Original sheet at History San José",
    note: "A separate printed sheet for the radio concerts, hour by hour. It is not the main festival program.",
    url: "https://archive.org/details/2021-23-6",
    linkLabel: "The Herrold album",
    show: "whole",
    plates: [
      clip("/archive/photos/1922-radio-program.jpg", 1823, 2400, "A worn printed sheet on an album page, headed Saratoga Blossom Festival Radio Concert Program.", "“Something new every minute.” The printed program of the radio concerts, “at the Radio Field.”", "Not in our collection · History San José, Herrold album, 2021-23-6 · CC BY-NC-ND 4.0"),
    ],
  },
  {
    year: 1923,
    title: "Both days, on the front page",
    where: "Printed in the Saratoga Star, March 22, 1923",
    note: "The music for Saturday and Sunday, two days before the festival.",
    url: cdnc("STS19230322.1.1"),
    linkLabel: "California Digital Newspaper Collection",
    show: "top",
    plates: [
      clip("/archive/photos/1923-saratoga-star-program.jpg", 650, 1990, "A tall newspaper box headed Blossom Festival Program, listing the music for Saturday and Sunday.", "The program for both days, as the Saratoga Star printed it.", "Not in our collection · Saratoga Star, March 22, 1923 · California Digital Newspaper Collection"),
    ],
  },
  {
    year: 1926,
    title: "The symphony year, complete",
    where: "Printed in the Menlo Park Recorder, March 26, 1926",
    note: "Every number for both days, from the overture to “The Merry Wives of Windsor” to Earl Towner's new cantata, “Out of the West.”",
    url: "https://archive.org/details/cmen_000075",
    linkLabel: "Internet Archive",
    show: "middle",
    plates: [
      clip("/archive/sources/cmen-000075.jpg", 365, 2000, "Newspaper column headed Program For Blossom Festival Is Completed, listing the music for Saturday and Sunday.", "“The complete programs for Saturday and Sunday are as follows.”", "Not in our collection · Menlo Park Recorder, March 26, 1926 · scanned by the Internet Archive"),
      clip("/archive/sources/cmen-000075-page.jpg", 1514, 2000, "Full page of the Menlo Park Recorder, March 26, 1926.", "The full page.", "Not in our collection · Menlo Park Recorder, March 26, 1926 · scanned by the Internet Archive"),
    ],
  },
  {
    year: 1918,
    title: "“Blossom Day Programme”",
    where: "Saratoga Star, April 5, 1918, page 1",
    note: "The wartime Sunday, April 7.",
    url: cdnc("STS19180405.1.1"),
    linkLabel: "Read it at the newspaper collection",
  },
  {
    year: 1927,
    title: "“The official program”",
    where: "Los Gatos Star, April 7, 1927, page 1",
    note: "For the festival that rain drove indoors.",
    url: cdnc("LGS19270407.1.1"),
    linkLabel: "Read it at the newspaper collection",
  },
  {
    year: 1929,
    title: "“Festival Program”",
    where: "Los Gatos Star, March 21, 1929, page 1",
    note: "As planned for Saturday, March 23. It was given on the Sunday.",
    url: cdnc("LGS19290321.1.1"),
    linkLabel: "Read it at the newspaper collection",
  },
  {
    year: 1937,
    title: "“Blossom Festival Program”",
    where: "Los Gatos Times, April 2, 1937, page 1",
    note: "For Sunday, April 4, with Mayor Rossi still billed to speak.",
    url: cdnc("LGT19370402.1.1"),
    linkLabel: "Read it at the newspaper collection",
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
    id: "1921",
    src: "/archive/film/valley-1921.mp4",
    poster: "/archive/film/valley-1921-poster.jpg",
    heading: ["1921,", "from blossom to prune"],
    title: "Journeys Through the Valley of Heart's Delight, 1921 (excerpt)",
    description:
      "The Ford Motor Company's travel film of the Santa Clara Valley. This excerpt runs from the orchards in bloom to the title card “Annual County Blossom Festival at Saratoga”: the hillside crowd and its parked automobiles seen through a spray of blossom, and the chorus in white on the outdoor stage. Then, “by the alchemy of a California sun,” come the pickers on their ladders and the “largest drying grounds in the world.” Silent.",
    credit:
      "Ford Educational Library, released 1921. Ford Motor Company Collection, U.S. National Archives, FC-FC-2437 (National Archives Identifier 92285). About two and a half minutes of a film that runs nearly twelve.",
    url: "https://catalog.archives.gov/id/92285",
    host: "catalog.archives.gov",
  },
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
      "Oddball Films, clip 90003_12801_11, catalogued as “1920s Blossom Festival in Saratoga and the Town of Palo Alto.” Shown here as the library's preview copy, with its reference number on screen. The opening hillside and chorus shots also appear in the Ford Educational Library film “Journeys Through the Valley of Heart's Delight,” released in 1921, so that footage is from 1921 or earlier.",
    url: "https://www.oddballfilms.com/clip/1920s-blossom-festival-in-saratoga-and-the-town-of-palo-alto_90003_12801_11",
    host: "oddballfilms.com",
  },
];
