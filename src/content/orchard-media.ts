/** Fruit portraits, labels and scenes of orchard work for the orchard page. */
import SIZES from "./orchard-media-sizes.json";

export type MediaPlate = { src: string; w: number; h: number; alt: string; title: string; caption: string; credit: string };

const at = (name: keyof typeof SIZES) => ({ src: `/archive/orchards/media/${name}.jpg`, w: SIZES[name][0], h: SIZES[name][1] });

const USDA =
  "U.S. Department of Agriculture Pomological Watercolor Collection. Rare and Special Collections, National Agricultural Library, Beltsville, MD 20705";
const HSJ = "Thomas B. Dawson scrapbook on canneries, 1997-33-3. History San José. CC BY-NC-ND 4.0";
const SJPL = "Courtesy of the San José Public Library, California Room, Clyde Arbuckle Ephemera Collection";

/** `cat` is the fruit as the registry files it. */
export const FRUIT: { cat: string; name: string; line: string; plate: MediaPlate }[] = [
  {
    cat: "prunes",
    name: "Prunes",
    line: "The valley\u2019s fortune: a plum sweet enough to dry whole, stone and all.",
    plate: {
      ...at("prune-imperiale-1897"),
      title: "Imperial Epineuse prune, 1897",
      alt: "Watercolour of a dusky purple prune on its stem, with the fruit cut open below to show green-gold flesh and the stone.",
      caption: "Imperial Epineuse, painted by Deborah Griscom Passmore on August 31, 1897, from fruit sent by the California Nursery at Niles, across the bay.",
      credit: `${USDA}. POM00004916`,
    },
  },
  {
    cat: "grapes",
    name: "Grapes",
    line: "Vineyards climbed the hills where the orchards stopped.",
    plate: {
      ...at("grape-petite-syrah-1902"),
      title: "Petite Syrah grape, 1902",
      alt: "Watercolour of a long, heavy bunch of blue-black grapes.",
      caption: "Petite Syrah, painted by Bertha Heiges in 1902 from a bunch grown at Rutherford, in Napa County.",
      credit: `${USDA}. POM00006306`,
    },
  },
  {
    cat: "apricots",
    name: "Apricots",
    line: "Cut by hand, laid on trays and dried in the sun.",
    plate: {
      ...at("apricot-blenheim-1902"),
      title: "Blenheim apricot, 1902",
      alt: "Watercolour of a whole orange apricot blushed with red, and a half with its stone.",
      caption: "Blenheim, painted by Deborah Griscom Passmore on July 3, 1902, from fruit grown at Loomis, in Placer County.",
      credit: `${USDA}. POM00007507`,
    },
  },
  {
    cat: "peaches",
    name: "Peaches",
    line: "Grown for the canneries and the drying yard.",
    plate: {
      ...at("peach-peregrine-1911"),
      title: "Peregrine peach, 1911",
      alt: "Watercolour of a dark red peach, and a half showing white flesh stained red around the stone.",
      caption: "Peregrine, painted by Ellen Isham Schutt in August 1911 from fruit sent by the nurseryman Leonard Coates of Morgan Hill, in this county.",
      credit: `${USDA}. POM00005136`,
    },
  },
  {
    cat: "pears",
    name: "Pears",
    line: "Shipped fresh as well as canned and dried.",
    plate: {
      ...at("pear-comice-1911"),
      title: "Comice pear, 1911",
      alt: "Watercolour of a broad golden pear streaked with russet red, with a cut half below.",
      caption: "Comice, painted by Amanda Almira Newton on October 18, 1911, from fruit sent by A. Block of Santa Clara.",
      credit: `${USDA}. POM00006834`,
    },
  },
  {
    cat: "cherries",
    name: "Cherries",
    line: "Sold fresh, canned, and packed for the train.",
    plate: {
      ...at("cherry-royal-anne-1911"),
      title: "Royal Anne cherry, 1911",
      alt: "Watercolour of a branch crowded with red and yellow cherries among large green leaves.",
      caption: "Royal Anne, painted by Mary Daisy Arnold in July 1911 from a branch grown at Salem, Oregon.",
      credit: `${USDA}. POM00004698`,
    },
  },
  {
    cat: "plums",
    name: "Plums",
    line: "Sold fresh, where prunes were dried.",
    plate: {
      ...at("plum-santa-rosa-1933"),
      title: "Santa Rosa plum, 1933",
      alt: "Watercolour of a round crimson plum, and a half with amber flesh and its stone.",
      caption: "Santa Rosa, painted by Mary Daisy Arnold in 1933 from fruit grown at Palo Alto, in this county.",
      credit: `${USDA}. POM00005016`,
    },
  },
  {
    cat: "apples",
    name: "Apples",
    line: "A fresh fruit for the table, in among the prunes.",
    plate: {
      ...at("apple-bellflower-1904"),
      title: "Yellow Bellflower apple, 1904",
      alt: "Watercolour of a large ribbed yellow apple, with a cut half showing the core.",
      caption: "Yellow Bellflower, painted by Bertha Heiges on January 29, 1904, from fruit grown at Julian, in San Diego County.",
      credit: `${USDA}. POM00000132`,
    },
  },
  {
    cat: "walnuts",
    name: "Walnuts",
    line: "Grown alongside the fruit on more than a dozen ranches.",
    plate: {
      ...at("walnuts-1915"),
      title: "Santa Rosa walnuts, 1915",
      alt: "Early colour photograph of seven walnuts in a row on a wooden rule against a dark ground.",
      caption: "Printed as \u201cA Foot of Santa Rosa Walnuts.\u201d Grown by Luther Burbank at Santa Rosa.",
      credit: "Luther Burbank: His Methods and Discoveries, vol. 11, 1915, via the Internet Archive",
    },
  },
  {
    cat: "almonds",
    name: "Almonds",
    line: "In 1892 the state reported that nowhere had they \u201cgrown so thriftily or yielded so well\u201d as along the foothills \u201caround Saratoga and Los Gatos.\u201d",
    plate: {
      ...at("almonds-1915"),
      title: "Almonds on the stem, 1915",
      alt: "Early colour photograph of almonds on a branch, their brown hulls split open.",
      caption: "Printed as \u201cAlmonds on the Stem.\u201d The place is not given. The words beside the picture are from the State Board of Horticulture\u2019s report for 1892.",
      credit: "Luther Burbank: His Methods and Discoveries, vol. 11, 1915, via the Internet Archive",
    },
  },
  {
    cat: "olives",
    name: "Olives",
    line: "Only three of our orchards are on record for them, the Quito olive farm above all.",
    plate: {
      ...at("olive-mission-1916"),
      title: "Mission olive, 1916",
      alt: "Watercolour of five small dark olives, one cut to show the stone.",
      caption: "Mission, painted by Mary Daisy Arnold in November 1916 from fruit grown at Porterville, in Tulare County.",
      credit: `${USDA}. POM00007407`,
    },
  },
];

/** The one fruit portrait we can tie to a Saratoga grower. */
export const DURACCIA: MediaPlate = {
  ...at("cherry-duraccia-1894"),
  title: "The Duraccia cherry of El Quito, 1894",
  alt: "Watercolour of a pair of near-black cherries on one stem, and a third cut open. Handwritten below: Duraccia, E. E. Goodrich, Santa Clara, Cal., El Quito P.O.",
  caption: "Painted by Deborah Griscom Passmore on July 21, 1894. Written on the sheet: \u201cDuraccia. E. E. Goodrich, Santa Clara, Cal.,\u201d and in pencil, \u201cEl Quito P.O.\u201d",
  credit: `${USDA}. POM00004450`,
};

export const SPORT: MediaPlate = {
  ...at("prune-saratoga-sport-1919"),
  title: "The prune that began near Saratoga, 1919",
  alt: "Printed photograph of a single large prune on a short stem.",
  caption: "\u201cCoates\u2019 French, 1418.\u201d One branch of an ordinary prune tree near Saratoga bore larger fruit than the rest, and a nursery grew it on. The catalogue does not say whose tree it was.",
  credit: "Leonard Coates Nursery Company, Morgan Hill, 1919. New York Botanical Garden, Mertz Library, via the Internet Archive",
};

export const LABELS: MediaPlate[] = [
  {
    ...at("label-zanjero-peaches"),
    title: "Zanjero Brand White Heath peaches, about 1890",
    alt: "Sepia fruit label with a man in a hat leaning on a shovel beside heaped fruit, lettered Zanjero Brand, White Heath Peaches.",
    caption: "Los Gatos Canneries, the next town over.",
    credit: "Courtesy of Los Gatos Library, AG035",
  },
  {
    ...at("label-golden-gate-prunes"),
    title: "Golden Gate Brand prunes",
    alt: "A colour label of purple prunes, leaves and pink blossom around an oval reading Genuine Imperiale Epineuse Prunes, San Jose, California.",
    caption: "Blossom and fruit on one label. Imperiale-Prune Orchard, San Jose; dated by the library to between 1898 and 1908. The colour bar is part of the library\u2019s scan.",
    credit: "Jay T. Last Collection of Graphic Arts and Social History, The Huntington Library, San Marino, California. priJLC_FOOD_FtVeg_001947",
  },
  {
    ...at("label-sjfpc-apricots"),
    title: "Dessert apricots, two bears and an eagle",
    alt: "A scrapbook page with two colour can labels: a trade mark of two bears and an eagle around a can, and Fruits of California Dessert Apricots with a heap of fruit.",
    caption: "San Jos\u00e9 Fruit Packing Co., founded by the Dawson family, who started canning behind their house in 1872. Undated.",
    credit: HSJ,
  },
  {
    ...at("label-elk-prunes"),
    title: "Elk Brand, Cupertino",
    alt: "A red label with an elk\u2019s head: Elk Brand Fancy California French Prunes, packed by Johnson Bros., Cupertino, Santa Clara Co., California.",
    caption: "The nearest label to Saratoga we have found: \u201cPacked by Johnson Bros., Cupertino, Santa Clara Co., California.\u201d About 1925.",
    credit: "Courtesy of the California History Center, via Silicon Valley History Online",
  },
  {
    ...at("label-hearts-delight"),
    title: "Heart\u2019s Delight apricots",
    alt: "A blue and gold label with a view of orchard rows running to purple hills: Heart\u2019s Delight Apricots, Richmond Chase Company, San Jose.",
    caption: "The valley itself as the trade mark: orchard rows running to the hills. Richmond Chase Company, San Jose; dated 1920 by the library.",
    credit: SJPL,
  },
  {
    ...at("label-richmond"),
    title: "Richmond Brand Santa Clara prunes",
    alt: "A deep blue label with ripe prunes on the branch: Richmond Brand Santa Clara Prunes, packed by Richmond-Chase Co., San Jose, California.",
    caption: "\u201cSanta Clara\u201d was a selling point. A label for a 30-pound box; dated 1920 by the library.",
    credit: SJPL,
  },
  {
    ...at("label-sjfpc-plums"),
    title: "Green gage plums",
    alt: "A scrapbook page with the label Fruits of California Green Gage Plums above the bears-and-eagle trade mark.",
    caption: "San Jos\u00e9 Fruit Packing Co. Undated.",
    credit: HSJ,
  },
  {
    ...at("label-sunsweet-1918"),
    title: "Sunsweet, 1918",
    alt: "A page printed in red and black, with a box of bright orange dried apricots spilling open.",
    caption: "From the growers\u2019 own cooperative, which sold the valley\u2019s fruit under one name. California Prune and Apricot Growers, San Jose, 1918.",
    credit: "Library of Congress, via the Internet Archive",
  },
  {
    ...at("label-sjfpc-peaches"),
    title: "Yellow peaches and comb honey",
    alt: "A scrapbook page of pasted labels: Yellow Peaches, part of a California Comb Honey label, and a picture of a child titled The Jewel.",
    caption: "San Jos\u00e9 Fruit Packing Co., pasted into a scrapbook around a picture that has nothing to do with it. Undated.",
    credit: HSJ,
  },
  {
    ...at("label-dawson-jelly"),
    title: "J. M. Dawson\u2019s orange jelly",
    alt: "A torn scrapbook page with a label reading Orange Jelly, J. M. Dawson and Co., San Jose, above an unrelated Japanese-style scene.",
    caption: "The Dawsons began canning behind their San Jose house in 1872. The scene pasted below is unrelated. Undated.",
    credit: HSJ,
  },
  {
    ...at("card-herbert-prunes-1900"),
    title: "How to cook a prune",
    alt: "A printed card: Directions for Cooking California Prunes, John B. Herbert, San Jose, Santa Clara County.",
    caption: "\u201cDo not boil the prunes.\u201d A grower\u2019s card, dated 1900 by the library.",
    credit: SJPL,
  },
];

const SJPL_PHOTO = "Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection";
const SUNSWEET = "California Prune and Apricot Growers, 1918. Library of Congress, via the Internet Archive";
const HABS = "Historic American Buildings Survey, Library of Congress";

/** The work, in the order it was done. */
export const WORK: { name: string; plates: MediaPlate[] }[] = [
  {
    name: "In the orchard",
    plates: [
      {
        ...at("work-saratoga-bloom-1900"),
        title: "Saratoga in bloom, 1900",
        alt: "Black and white photograph of blossoming orchard rows running toward the hills.",
        caption: "Orchards near the foothills of Saratoga. Lettered on the print: “Foothills Saratoga.”",
        credit: `John O. Tucker. ${SJPL_PHOTO}`,
      },
      {
        ...at("work-saratoga-buggy-1910"),
        title: "A buggy at the gate, 1910",
        alt: "A horse and buggy at a picket fence, with orchards on the hills behind.",
        caption: "The Saratoga foothills and orchards.",
        credit: "John O. Tucker. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-saratoga-valley-1910"),
        title: "The valley from Saratoga, 1910",
        alt: "Wide view over a valley of orchards, with newly planted trees in the foreground.",
        caption: "Looking northeast from Saratoga over a newly planted orchard.",
        credit: "John O. Tucker. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-irrigation-1900"),
        title: "Letting the water in, 1900",
        alt: "A wide ribbon of water running between rows of orchard trees.",
        caption: "Irrigating an orchard in Santa Clara County.",
        credit: SJPL_PHOTO,
      },
      {
        ...at("work-moth-cocoons-1900"),
        title: "Moth cocoons, picked by hand, 1900",
        alt: "Fourteen workers seated around a large heap of cocoons, with a man and a woman standing behind them.",
        caption: "Fourteen Japanese orchard workers in Santa Clara with the tussock moth cocoons they had taken off the trees by hand. The heap would then be burned. Their names are not recorded.",
        credit: "Alice Iola Hare. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-bean-sprayer-1915"),
        title: "The Bean Giant Triplex, about 1915",
        alt: "A wheeled orchard sprayer with a long tank lettered Bean Giant Triplex.",
        caption: "An orchard sprayer from the Bean Spray Pump Company, whose main plant was in San Jose.",
        credit: "Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-spraying-1935"),
        title: "Spraying, 1935",
        alt: "Men with tractors and spray rigs among bare orchard trees.",
        caption: "On the back: “Keeping an orchard healthy called for a lot of work. It meant spraying, dusting, pruning, irrigating.” Santa Clara County.",
        credit: "Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-pear-pickers-1900"),
        title: "Picking pears, 1900",
        alt: "Pickers with ladders and boxes between rows of tall pear trees.",
        caption: "“Picking pears in orchard of A. Block, Santa Clara Valley, California.”",
        credit: "Alice Iola Hare. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-apricot-harvest-1915"),
        title: "Apricot harvest, 1915",
        alt: "A picking crew with tall ladders and pails under rows of apricot trees.",
        caption: "A crew at Berryessa, across the valley. Printed caption: “This golden apricot harvest at Berryessa brought $400 per acre.”",
        credit: "Santa Clara County Board of Supervisors, 1915. UC Davis Library, via California Revealed",
      },
      {
        ...at("work-plums-boxed-1900"),
        title: "Plums for the dry yard, 1900",
        alt: "A box heaped with plums beneath heavily laden branches.",
        caption: "Plums picked in Santa Clara County, to be dried into prunes.",
        credit: SJPL_PHOTO,
      },
      {
        ...at("work-prune-harvest-1936"),
        title: "A family picking prunes, 1930s",
        alt: "One adult and three children gathering fallen prunes into buckets under the trees.",
        caption: "San José State University titles this photograph “Chavez Family Picking Prunes in Saratoga, CA.” The public library dates its copy 1936 and gives the place only as Santa Clara County.",
        credit: "Gabriel Moulin. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
    ],
  },
  {
    name: "Dipping, cutting and drying",
    plates: [
      {
        ...at("work-dipping-shed-card"),
        title: "At the dipping shed",
        alt: "Colored postcard of five men and a child at an open-sided shed with a prune dipper.",
        caption: "Five men and a child at a prune dipper in Santa Clara County. The library dates the postcard 1900 to 1910.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-dipping-1918"),
        title: "Dipping the prunes, 1918",
        alt: "Booklet page with photographs of a prune dipping machine and a yard covered in drying trays.",
        caption: "Prunes were dipped to help the skins dry, then spread in the sun. The booklet does not say where in California.",
        credit: SUNSWEET,
      },
      {
        ...at("work-cutting-shed"),
        title: "The cutting shed",
        alt: "A wooden shed at the end of tram tracks, with stacked trays beside it.",
        caption: "Cutting and tray scraping shed at the Stevens Ranch, Coyote, south of San Jose. Rails carried the loaded trays. Date not recorded.",
        credit: HABS,
      },
      {
        ...at("work-crandall-orchard"),
        title: "F. W. Crandall’s orchard",
        alt: "Rows of drying trays laid out between orchard trees on rolling ground.",
        caption: "Trays drying among the trees. Crandall managed the Sorosis Farm at Saratoga and also had a dryer in Los Gatos; the library does not say which place this is.",
        credit: "Courtesy of Los Gatos Library, BER060",
      },
      {
        ...at("work-dutard-drying-1910"),
        title: "Setting out the trays, 1910",
        alt: "Men working among stacks of trays on a wide drying yard, with rails running through it.",
        caption: "Drying fruit at the Dutard Ranch, San Jose.",
        credit: SJPL_PHOTO,
      },
      {
        ...at("work-los-gatos-drying-card"),
        title: "Two men to a tray, Los Gatos",
        alt: "Colored postcard of two men lifting a large wooden tray in a yard covered with drying prunes.",
        caption: "A prune yard in Los Gatos. The library dates the postcard 1900 to 1920.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-tray-cars-card"),
        title: "A horse on the tray line",
        alt: "Colored postcard of a horse pulling small rail cars stacked with trays through a drying yard.",
        caption: "Rail cars moving stacks of prune trays in Santa Clara County. The library dates the postcard 1900 to 1910.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-drying-card"),
        title: "Prune drying, Santa Clara Valley",
        alt: "Colored postcard of long rows of drying trays, with workers among stacked trays behind.",
        caption: "Postcard number 2547 from the publisher Edward H. Mitchell. Undated.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-apricot-trays-1918"),
        title: "A field of apricots, 1918",
        alt: "Booklet page with photographs of apricot trays covering the ground to the tree line.",
        caption: "Apricots drying, from the growers’ own picture story of the trade. The place in California is not given.",
        credit: SUNSWEET,
      },
      {
        ...at("work-mr-hunt"),
        title: "Mr. Hunt turns the prunes, 1930s",
        alt: "A man in a hat and tie drawing a rake across a tray of drying prunes.",
        caption: "Prunes had to be turned as they dried. The name is written on the back of the photograph. Santa Clara County.",
        credit: "Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-prune-sorting-1930"),
        title: "Sorting prunes, about 1930",
        alt: "Men and women sorting prunes on large trays in an open-sided shed.",
        caption: "A drying shed in Santa Clara County.",
        credit: "John C. Gordon. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-tray-room"),
        title: "Where the trays waited",
        alt: "Interior of a timbered shed with tram tracks in the floor and fruit trays stacked along the wall.",
        caption: "Fruit tray storage room at the Stevens Ranch, Coyote. Date not recorded.",
        credit: HABS,
      },
    ],
  },
  {
    name: "Packing house and cannery",
    plates: [
      {
        ...at("work-cherry-packers-1904"),
        title: "The cherry packers, 1904",
        alt: "Nine cherry packers, seven women and two men, posed at the door of a wooden shed.",
        caption: "Nine packers at DiFiore’s cherry orchard in San Jose.",
        credit: SJPL_PHOTO,
      },
      {
        ...at("work-ainsley-1900"),
        title: "Peaches in glass, Campbell, about 1900",
        alt: "A dozen or so men and women pausing at packing tables covered with glass jars.",
        caption: "“Packing peaches in glass at J.C. Ainsley Co’s packing house, Campbell, Cal.”",
        credit: "Alice Iola Hare. Courtesy of the San José Public Library, California Room, Clyde Arbuckle Photograph Collection",
      },
      {
        ...at("work-flickinger-card"),
        title: "Sorting cherries",
        alt: "Colored postcard of women and children sorting cherries at long tables inside a cannery.",
        caption: "Women and children at the Flickinger orchard cannery, Berryessa. The library dates the postcard 1915 to 1920.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-wagons-1918"),
        title: "Off to the packing house, 1918",
        alt: "Booklet page with photographs of wagons piled with sacks and a man examining fruit.",
        caption: "Dried fruit arriving by the wagonload and being inspected. The place in California is not given.",
        credit: SUNSWEET,
      },
      {
        ...at("work-packers-1918"),
        title: "Women packing, 1918",
        alt: "Booklet page with photographs of grading machinery and rows of women in white caps packing fruit.",
        caption: "Grading by size, then packing by hand. The place in California is not given.",
        credit: SUNSWEET,
      },
      {
        ...at("work-cannery-card"),
        title: "Inside a San Jose cannery",
        alt: "Postcard of a cannery floor, with women preparing fruit at tables and a group of workers posed nearby.",
        caption: "The cannery is not identified. The library dates the postcard 1925 to 1930.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-hunt-camp"),
        title: "Where the cannery workers lived, about 1910",
        alt: "Tinted postcard of small cottages among trees, lettered Hunt Brothers Company Camp Ground, Los Gatos.",
        caption: "Housing across the road from the Hunt Brothers cannery in Los Gatos, which could hire as many as 800 people in the busy season.",
        credit: "Courtesy of Los Gatos Library, AG023",
      },
    ],
  },
  {
    name: "The war comes to the orchard, 1918",
    plates: [
      {
        ...at("work-soldiers-1918"),
        title: "Soldiers save the prunes, 1918",
        alt: "Soldiers and farm workers around a wagon loaded with trays of prunes.",
        caption: "Soldiers from Camp Fremont helped with the prune harvest when heavy storms threatened to spoil it. Dated October 1918. The county is not recorded.",
        credit: "Underwood & Underwood. National Archives, 31482134",
      },
      {
        ...at("work-children-pits-1918"),
        title: "Children gathering pits, 1918",
        alt: "Children in sun hats crouched on the ground in front of tall stacks of drying trays.",
        caption: "“School children gathering waste fruit pits for gas masks, at Berryessa, Santa Clara County, California.” October 1918.",
        credit: "R. H. Beck. National Archives, 26424000",
      },
      {
        ...at("work-boys-pits-1918"),
        title: "Pits for gas masks, about 1918",
        alt: "Four boys in caps and overalls sitting around a box of fruit pits.",
        caption: "“Japanese School Boys at Berryessa, Santa Clara County, Cal., gathering pits for gas masks.”",
        credit: "R. H. Beck. National Archives, 20808870",
      },
    ],
  },
  {
    name: "The last of it",
    plates: [
      {
        ...at("work-drying-1964"),
        title: "Still drying, 1964",
        alt: "Color snapshot of two young men leaning over a tray of orange fruit, with a hillside orchard behind.",
        caption: "Two young men drying fruit in San Jose. From the Conniff family.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
      {
        ...at("work-bluehill-1968"),
        title: "Houses where the orchards were, about 1968",
        alt: "Aerial photograph of new streets and houses with a few patches of orchard left. One block is outlined in red.",
        caption: "Saratoga-Sunnyvale Road at Bluehill Drive. The ink marks are on the print.",
        credit: "Courtesy of the San José Public Library, California Room",
      },
    ],
  },
];

export const WORK_FILMS = [
  {
    src: "/archive/film/fruit-harvest-1921.mp4",
    poster: at("film-harvest-1921").src,
    title: "Ladders, trays and cannery, 1921",
    note: "Silent, two minutes. Apricot pickers on tall ladders, a sea of prune trays, and women at work in a cannery. The film is about Santa Clara County; it does not name the orchards.",
    credit: "Ford Motion Picture Laboratories, 1921. National Archives",
  },
  {
    src: "/archive/film/drying-yard-1946.mp4",
    poster: at("film-drying-1946").src,
    title: "Cutting and drying, about 1946",
    note: "In color, shown without its sound. Women cut fruit onto trays, the trays go through the sulphur houses, then out to the sun. The film does not say where this was.",
    credit: "Del Monte Food Products, about 1946. Prelinger Archives, via the Internet Archive",
  },
];
