import json
PP='penpicturesfromg00foot'; SW='historyofsantacl00sawy'
def pp(leaf,q,label=None): return {"label":label or "Foote (ed.), Pen Pictures from the Garden of the World (1888)","url":"https://archive.org/details/%s/page/n%d"%(PP,leaf),"ia_id":PP,"leaf":leaf,"quote":q}
def sw(leaf,q): return {"label":"Sawyer, History of Santa Clara County (1922)","url":"https://archive.org/details/%s/page/n%d"%(SW,leaf),"ia_id":SW,"leaf":leaf,"quote":q}
def br(id,title,q): return {"label":"Brainard Agricultural Atlas (1885-90), %s — San José Public Library California Room"%title,"url":"https://digitalcollections.sjlibrary.org/digital/collection/sjplmaps/id/%d"%id,"ia_id":None,"leaf":None,"quote":q}
BS=lambda q: br(78,'map "Vicinity of Saratoga" (c.1885)',q)
BP=lambda q: br(115,'Map No. 24 "Saratoga Park", May 1888',q)
BT1=lambda q: br(113,'text "Our County: Saratoga Park" p.53 (1888)',q)
BT2=lambda q: br(114,'text "Our County No. 24 (continued)" p.96 (1888)',q)
BQ=lambda q: br(87,'text "Our County No. 12: The Old Quito Rancho" p.181 (Feb. 1886)',q)
def h90(q): return {"label":"Herrmann Bros., Official Map of the County of Santa Clara (1890) — Library of Congress","url":"https://www.loc.gov/item/2012592102/","ia_id":None,"leaf":None,"quote":q}
def m14(q): return {"label":"McMillan, Map of Santa Clara County ... tax-list of 1914 — Stanford Libraries","url":"https://purl.stanford.edu/xy392gj7445","ia_id":None,"leaf":None,"quote":q}
def web(label,url,q): return {"label":label,"url":url,"ia_id":None,"leaf":None,"quote":q}
SHF=lambda q: web("Saratoga Historical Foundation, 2010 Saratoga Historical Bike Ride (PDF)","https://saratogahistory.com/misc%20documents/2010-Saratoga-Historical-Bike-Ride.pdf",q)
FAL=lambda q: web("Morrison & Wong, 'Heritage orchard provides a reminder of the past', The Saratoga Falcon, 10 Dec 2018","https://saratogafalcon.org/?p=9785",q)
PAO=lambda q: web("Gentin, 'How three heritage apricot orchards tell the story of Silicon Valley's bountiful agricultural history', Palo Alto Online, 10 Aug 2023","https://www.paloaltoonline.com/environment/2023/08/10/how-three-heritage-apricot-orchards-tell-the-story-of-silicon-valleys-bountiful-agricultural-history/",q)
NRM=lambda q: web("National Register of Historic Places nomination, Paul Masson Mountain Winery (NRIS 83001239), form dated 4 Nov 1982","https://npgallery.nps.gov/GetAsset/58939b93-92d6-42a4-a791-1b9ffb965475",q)
NRV=lambda q: web("National Register of Historic Places nomination, Villa Montalvo (NRIS 78000784)","https://npgallery.nps.gov/GetAsset/b30a8c4b-8725-41cd-959d-d3a4701c40b5",q)
EST="Coordinates are the compiler's own estimate from the modern street address/landmark, NOT from a source or geocoder: verify before plotting."
R=[]
def E(name,owners,loc,lat,lon,conf,acres,crops,years,notes,sources):
    R.append({"name":name,"owners":owners,"location_text":loc,"lat":lat,"lon":lon,"location_confidence":conf,"acres":acres,"crops":crops,"years":years,"notes":notes,"sources":sources})

E("Glen Una Ranch (Handy ranch; later the Hume ranch)",
  ["Dr. George Warren Handy (bought 1883)","Handy and Maylone (c.1885 map)","Geo. W. Hume Co. (1914 map)","James A. Clayton & Company, San Jose (by 1922)"],
  "Between Los Gatos and Saratoga, south of the Saratoga-Los Gatos Road; secs. 13 (T8S R2W) and 18 (T8S R1W) on the 1890 and 1914 county maps; today's Glen Una Drive area. On the Brainard 'Vicinity of Saratoga' map the 380-acre 'Handy and Maylone' block is at the bottom centre (x~0.25-0.55, y~0.90-0.97).",
  None,None,"mapped",700,["prunes (French)","cherries","pears","grapes"],"1883-1922+",
  "Acreage: 450 a. in 1888 (150 cultivated; 125 a./18,000 trees French prunes); 380 a. 'Handy and Maylone' c.1885; 700 a., about half orchard, in 1922. Identification of Handy's ranch with Glen Una/Hume ranch is an INFERENCE from (a) the same sec. 13/18 parcels reading 'G. W. Handy' in 1890 and 'G. W. Hume Co.' in 1914, (b) Handy's daughter being named Una, and (c) J. D. Farwell being named manager of both 'Glen Una' and 'the Hume ranch' in Sawyer. No source read states the name's origin. The lead 'F. C. Hume' was NOT confirmed: the maps print 'G. W. Hume Co.' / 'Geo. W. Hume Co.'. The 'largest prune orchard in the world' claim found in print belongs to the Huggins planting (see separate entry), which may be the same land but this is not stated.",
  [pp(318,"Dr. Handy has 450 acres of land, of which 150 are under cultivation. He has 125 acres in French prunes, containing 18,000 trees, and 25 acres in cherries, pears, and grapes."),
   pp(318,"In 1883 he purchased his present ranch, between Los Gatos and Saratoga."),
   sw(299,"The famous Glen Una prune ranch is an example of what can be done on a large scale."),
   sw(299,"It consists of 700 acres, about half of which is orchard, principally prunes. J. D. Farwell, manager of the ranch, says it has yielded as high as 1,100 tons of prunes in one season."),
   sw(1524,"he entered the employ of the Hume ranch, under J. D. Farwell, continuing as teamster foreman and engineer on the ranch for twenty years. When James A. Clayton & Company of San Jose purchased the ranch"),
   h90("G. W. Handy 160A. / G. W. Handy 80A. (parcel labels, sec. 13)"),
   m14("G. W. Hume Co. 160 / Geo. W. Hume Co. 160A / Geo. W. Hume Co. 70.6 (parcel labels)"),
   BS("Handy and Maylone 380")])

E("Huggins orchard (between Los Gatos and Saratoga)",["Mr. Huggins (first name not captured) and his uncle J. W. Huggins"],
  "Between Los Gatos and Saratoga (800-acre purchase c.1876). Exact parcels not identified; possibly the land later held by Dr. G. W. Handy (not stated in the source).",
  None,None,"unknown",800,["prunes","various fruits"],"c.1876-1884",
  "150 acres planted in fruit, 125 in prunes; sold early 1884 for $50,000. This is the only printed 'largest prune orchard in the world' claim found for the Saratoga-Los Gatos foothills; it is the 1888 author's opinion ('probably').",
  [pp(475,"They then came to Santa Clara County and purchased 800 acres, between Los Gatos and Saratoga."),
   pp(475,"planting 150 acres in fruit, of which 125 acres were in prunes, the rest being in various fruits"),
   pp(475,"This was probably at the time the largest prune orchard in the world.")])

E("Saratoga Orchard Company (the O'Banion & Kent orchard)",["O'Banion & Kent (planted from 1877)","James E. Gordon (bought 1885)","Saratoga Orchard Company (incorporated by Gordon)"],
  "West side of the Saratoga-Mountain View road about two miles north of the village; top-left block on the Brainard 'Vicinity of Saratoga' map (x~0.11-0.33, y~0.08-0.16).",
  None,None,"mapped",86,["apricots","prunes (French)","almonds","peaches","plums","apples","pears","cherries"],"1877-1888+",
  "Bought 1885 for $72,000; nearly 10,000 trees (3,000 apricots, 2,000 French prunes, 2,000 almonds, 1,000 peaches). Packing, canning, drying and glace-fruit buildings being erected 1888. Map gives 85.82 acres.",
  [pp(384,"purchasing the famous O'Banion & Kent orchard at Saratoga. The property consisted of eighty-six acres, all in bearing, for which he paid $72,000"),
   pp(384,"Mr. Gordon's orchard consists of nearly 10,000 trees, composed of 3,000 apricots, 2,000 French prunes, 2,000 almonds, 1,000 peaches"),
   pp(197,"the next year the planting of the famous O'Baniar & Kent Orchard (now owned by James E. Gordon) was commenced"),
   BS("James E. Gordon 85.82 (Saratoga Orchard Co.)")])

E("San Tomas Orchard",["Thomas W. Mitchell (bought 1881)","Mrs. M. M. & F. Mitchell (1914 map)"],
  "Fronting the Quito Road about one mile southeast of Saratoga [as the 1888 text puts it; on the maps it lies east-northeast of the village, west side of Quito Road]. Brainard 'Vicinity of Saratoga' map upper right (x~0.82-0.97, y~0.12-0.23).",
  None,None,"mapped",118,["cherries","prunes (French)","peaches","almonds","apples","pears","grapes"],"1881-1914+",
  "83 of 118 acres in orchard in 1888: 15 a. cherries (1,700 trees: Tartarian, Governor Wood, Royal Ann), 4,000 prune trees, 350 peach, 600 almond; vineyard 20 acres. Maps: 'T. M. Mitchell 118' (Brainard, initial as printed), 'T. W. Mitchell 117A.' (1890), 'Mrs. M.M. & F. Mitchell 95.' (1914).",
  [pp(198,"Thomas W. Mitchell is the proprietor of the San Tomas Orchard, the largest orchard in the San Tomas District. The property fronts the Quito road, and is situated about one mile southeast of Saratoga."),
   pp(198,"Fifteen acres are devoted to the culture of seventeen hundred cherry trees, principally of the Tartarian, Governor Wood, and Royal Ann varieties."),
   h90("T. W. Mitchell 117A."),m14("Mrs. M.M. & F. Mitchell 95.")])

E("Quito Olive and Vine Farm (Quito Olive Farm)",["Don José Ramón Argüello (planted 1865)","E. E. Goodrich (from 1882)"],
  "Quito Road near its junction with Saratoga Avenue, eight miles from San Jose; east side of Quito Road on the 1890 and 1914 maps.",
  None,None,"mapped",81,["olives","grapes"],"1865-1914+",
  "81 acres 'now entirely planted in olives' with vines between the rows (1886). Managed 1886 by L. Gaddi. Maps: 'E. E. Goodrich 82 1/4 A.' (1890, reading of fraction uncertain), 'E.E. Goodrich 82.25' (1914).",
  [pp(200,"THE QUITO OLIVE AND VINE FARM. This farm of eighty-one acres, distant eight miles from San Jose, is situated on the Quito road near its junction with Saratoga Avenue."),
   BQ("E. E. Goodrich—81. This is the Quito Olive Farm and is now entirely planted in olives."),
   m14("E.E. Goodrich 82.25")])

E("Wakefield Ranch",["L. H. Wakefield (bought 1883; d. 1914)","Leland Henry Wakefield (son; managed from 1906)"],
  "Fruitvale Avenue (east side) at Allendale Avenue, east of the village; Brainard 'Vicinity of Saratoga' map centre-right (x~0.55-0.78, y~0.36-0.42).",
  None,None,"mapped",104,["prunes","apricots","grapes"],"1883-1922+",
  "Divided after the father's death in 1914; the son's portion on Fruitvale and Allendale avenues was in prunes and apricots in 1922. Father's forename is not given in the passage read; the maps print 'L. H. Wakefield'.",
  [sw(1726,"In 1883 he purchased 104 acres on Fruitvale Avenue, near Saratoga and planted it to prunes, apricots and grapes and for size and quality it was the banner vineyard of Santa Clara County."),
   sw(1726,"a beautiful ranch on Fruitvale and Allendale avenues, devoted to prunes and apricots"),
   BS("L. H. Wakefield 104"),h90("L. H. Wakefield 104 A."),m14("L. H. Wakefield")])

E("Capt. William Warren ranch ('Warren Brand' prunes)",["Capt. William Warren (bought 1883)"],
  "South of the village on the west side of the Saratoga-Los Gatos Road; Brainard 'Vicinity of Saratoga' map lower left (x~0.17-0.33, y~0.76-0.87).",
  None,None,"mapped",120,["grapes","prunes","peaches","plums"],"1883-1888+",
  "35 acres vines; 55 acres prunes, peaches and plums. Early fruit grader/packer with an evaporator.",
  [pp(427,"In 1883 he removed to California and bought his present ranch of 120 acres near Saratoga"),
   pp(427,"Mr. Warren has thirty-five acres in vines, and fifty-five acres in prunes, peaches, and plums, all choice varieties."),
   pp(427,"His brand of prunes, called the \"Warren Brand,\" is used by leading grocers of San Francisco"),
   BS("Capt. Wm. Warren 120.40")])

E("The Anchorage",["Capt. James R. Herriman (bought May 1887)"],
  "Near Saratoga; exact parcel not identified. 'Herriman Ave.' is lettered north of the village on the 1890 and 1914 maps, which suggests (but does not prove) the location.",
  None,None,"approximate",23,["prunes (French)","apricots","peaches","plums","cherries"],"1887-1888+",
  "Nearly 23 acres, all in fruit: 11 a. French prunes, 5 a. apricots. Purchase year read from context as 1887.",
  [pp(319,"The ranch has nearly twenty-three acres, all in fruit, eleven acres in French prunes, five acres in apricots, the rest in peaches, plums, and cherries, and all in bearing."),
   pp(319,"The ranch is called \"The Anchorage.\"")])

E("Henry C. Hogg ranch",["Capt. Henry C. Hogg (bought 1884)","Estate of H. Hogg / A. J. Hogg (1914 map)"],
  "Saratoga-Mountain View road north of the village, west side on the Brainard map (x~0.11-0.26, y~0.27-0.31); the 1914 map shows Hogg parcels on both sides of the road near Herriman Ave.",
  None,None,"mapped",36,["prunes (French)","apricots","peaches","pears","cherries"],"1884-1914+",
  "27 acres bought 1884, 9 added 1887. Sawyer (1922) says 'some forty acres'. Son Dr. Robert L. Hogg has a separate entry.",
  [pp(371,"bought a ranch near Saratoga on the road leading from Saratoga to Mountain View. It contains nearly twenty-seven acres. In 1887 he added to it nine acres more, making in all thirty-six acres."),
   pp(371,"His ranch has 450 French prunes, in their sixth year, and 1,480 in their fifth year, 250 apricots"),
   BS("H. C. Hogg — 26.81"),m14("Est. H. Hogg / A. J. Hogg 26.06")])

E("Dr. Robert L. Hogg orchard",["Robert L. Hogg, M.D."],"'On the Saratoga Road above Saratoga' (1922); parcel not identified.",None,None,"unknown",30,["prunes","apricots"],"c.1900s-1922",
  "Improved 53 acres and sold it; held a 30-acre orchard in 1922. Also owned the Hogg Building in the village.",
  [sw(731,"He improved his orchard place, setting out most of it to an orchard of prunes and apricots. He improved fifty-three acres and sold it and now has an orchard of thirty acres")])

E("Mascot Villa",["Mrs. H. G. Maynard (bought 1887)","H. G. Maynard, Jr. (manager)"],
  "Between Los Gatos and Saratoga. The 1890 map prints 'Mrs. E. P. Maynard 40' on the north side of the Saratoga-Los Gatos Road in sec. 7 (T8S R1W): probably the same place, but the initials differ.",
  None,None,"approximate",40,["prunes (French)","peaches","pears (Bartlett)","apples","apricots"],"1887-1890",
  "35 of 40 acres in fruit: 3,000 French prune, 650 peach, 370 Bartlett pear, 570 apple, 200 apricot trees.",
  [pp(380,"The ranch contains forty acres, and is called \"Mascot Villa.\" Thirty-five acres are in fruit-trees. There are 3,000 French prune, 650 peach, 370 Bartlett pear, 570 apple, and 200 apricot trees, all in full bearing."),
   h90("Mrs. E. P. Maynard 40")])

E("William Rice orchard",["William Rice (arrived 1875)"],
  "West of the Saratoga-Mountain View road just north of the village; Brainard 'Vicinity of Saratoga' map left edge (x~0.03-0.10, y~0.39-0.43) and 'Saratoga Park' map upper right.",
  None,None,"mapped",30,["prunes","pears"],"1875-1890",
  "Originally 190 acres plus 75 added; sold down to 30 acres by 1888. One of the three pioneer foothill orchards named with Pollard and O'Banion & Kent. 1890 map gives 34 A.",
  [pp(391,"The place is all in orchard, consisting of twenty acres of prunes from four to eight years old. The rest of the land is mostly in pears, from two to four years old."),
   pp(197,"William Rice also planted an orchard in the same neighborhood."),
   BS("Wm. Rice 30"),h90("W. Rice 34A.")])

E("W. D. Pollard orchard (Pollard Ranch)",["Rev. W. D. Pollard"],
  "Two miles north of Saratoga, on the Saratoga-Mountain View road at Pollard Avenue/Herriman Avenue; Brainard map (x~0.12-0.20, y~0.31-0.37). Ranch house survives at 20271 Merrick Drive.",
  None,None,"mapped",40,["orchard fruit (kinds not stated)"],"1876-1890s",
  "20 acres planted 1876 (the OCR prints the year as '1S76' and the sentence continues 'two miles north of Saratoga'), described in 1888 as the first foothill orchard near Saratoga; 40-41 acres on the maps.",
  [pp(197,"W. D. Pollard planted twenty acres"),
   SHF("The Reverend WD Pollard owned this circa 1880 ranch house. The house was originally part of a 40 acre orchard but now sits surrounded by modern homes."),
   BS("W. D. Pollard 40 / Pollard Ave."),h90("W. D. Pollard 41 / Herriman Av.")])

E("John Hourecan farm",["John Hourecan (bought May 1863)"],
  "Saratoga Avenue (south-east side) just north-east of the village; Brainard map centre (x~0.33-0.55, y~0.42-0.50).",
  None,None,"mapped",80,["grapes (Mataro, Zinfandel, Mission)","hay"],"1863-1890",
  "Cleared from timber; 20 acres of vines 4-8 years old in 1888.",
  [pp(401,"In May, 1863, he bought eighty acres of land on the Saratoga Avenue, near Saratoga"),
   pp(401,"There are twenty acres of vines, consisting of Matero, Zinfandel, and Mission varieties"),
   BS("J. Hourecan 80"),h90("J. Hourecan 79A.")])

E("Cunningham orchards (Saratoga Avenue)",["J. Cunningham (as on c.1885 map; forename not captured)","Joseph C. Cunningham","J. F. Cunningham","Ebenezer M. Cunningham"],
  "Saratoga Avenue immediately north-east of the village; Brainard map (x~0.20-0.33, y~0.42-0.56). E. M. Cunningham house: 14075 Saratoga Avenue.",
  None,None,"mapped",32,["prunes (French)","pears","apricots","apples","peaches","grapes"],"1881-1922",
  "Father's ranch 32 a., 19 in fruit (1,200 French prunes, 400 pears, 250 apricots) in 1888; sons J. C. (9.5 a.) and J. F. (6 a.). E. M. Cunningham began with 8.5 a. in Nov. 1881 and had 21 a. of bearing orchard by 1922. Luther Cunningham (prune-handling inventor) house is at 14280 Saratoga Avenue.",
  [pp(400,"Mr. Cunningham's ranch contains thirty-two acres, nineteen of which are in fruit, consisting of the following varieties: 1,200 French prunes, 400 pears, 50 apples, 250 apricots"),
   sw(711,"located at Saratoga, where he purchased eight and a half acres, the richest piece of land he could find. This he improved and set to orchard"),
   BS("J. Cunningham 31 / E. M. Cunningham 8.75 / J. C. Cunningham 10"),
   SHF("1882 home of Ebenezer and Amanda Cunningham, early civic leaders.")])

E("Farwell ranch (later Blaney)",["John W. Farwell (1856; d. 1866)","Franklin M. Farwell (d. 1905)","Jennie M. Farwell","Mr. and Mrs. Charles D. Blaney (bought after 1905)"],
  "East edge of the village between Saratoga Avenue and Fruitvale Avenue, at Farwell Avenue/Road; Brainard map (x~0.33-0.55, y~0.58-0.74).",
  None,None,"mapped",160,["prunes"],"1856-1914+",
  "160 a. of government land in 1856; 127 a. c.1885; 116.67 a. in 1890; F. M. Farwell kept 70 a. in prunes; 'C. D. Blaney 68.2' beside 'Farwell Rd.' in 1914. This is the only orchard-land connection found for the Blaney lead.",
  [sw(1347,"In 1856 he located with his family at Saratoga on 160 acres of government land."),
   sw(1348,"He engaged in orcharding in which he met with success, being principally engaged in raising prunes. He sold a portion of the estate, retaining seventy acres."),
   sw(1348,"she sold the old Farwell place to Mr. and Mrs. Blaney, retaining only a homesite"),
   BS("F. M. Farwell and Mrs. N. Farwell 127"),h90("F. M. & J. Farwell 116.67A."),m14("C. D. Blaney 68.2 / Farwell Rd.")])

E("William Cox ranch (Cox home place, Saratoga Avenue at Cox Avenue)",["William Cox","Henry C. Walter and Mary J. (Cox) Walter","Howard C. Walter"],
  "West side of Saratoga Avenue about 1.5-2 miles north-east of the village, at Cox Avenue; top centre of the Brainard map; large 'W. Cox' block on the 1890 map.",
  None,None,"mapped",315,["prunes"],"1850s-1922",
  "315 a. (c.1885), 312.38 a. (1890). By 1922 the Walters held about 20 a. of the home place plus 21 a. on Cox Avenue, all prunes, with a dryer. The 1914 map shows the block divided among John Cox 123, J. E. Cox 48, L. Cox 42, F. Cox and others.",
  [sw(900,"They have about twenty acres here and twenty-one acres on Cox Avenue devoted to prunes, now all full bearing."),
   BS("Wm. Cox 315"),h90("W. Cox 312.38A."),m14("John Cox 123. / J. E. Cox 48. / L. Cox 42.")])

E("John Cox farm",["John Cox (d. 15 Aug 1916)","Mrs. Cox (née Morrison)"],
  "Saratoga Avenue, adjoining the William Cox ranch on the south-west; Brainard map top centre (x~0.33-0.60, y~0.15-0.24).",
  None,None,"mapped",105,["prunes"],"c.1870s-1922",
  "A grain field when settled; set out to prunes; 150 acres at his death.",
  [sw(932,"Mr. and Mrs. Cox located on the farm of 105 acres on Saratoga Avenue where she still resides. A grain field then, they began setting out orchards of prunes that are now full bearing."),
   BS("John Cox 105"),h90("J. Cox 105A.")])

E("George W. Cox orchards",["George W. Cox"],"Cox Avenue (home place) and Saratoga Avenue.",None,None,"approximate",35,["prunes"],"1891-1922",
  "20 acres on Cox Avenue set to orchard 'as early as 1891' plus a 15-acre orchard on Saratoga Avenue; deep well bored 1913.",
  [sw(739,"His home place comprises twenty acres on Cox Avenue, set to orchard as early as 1891, and he also owns a fifteen-acre orchard on Saratoga Avenue, all devoted to the culture of prunes.")])

E("Sorosis Farm (Sorosis Fruit Company)",["F. M. ('Borax') Smith","Salvatore Teresi and sons, incl. Joseph A. Teresi (bought July 1921)"],
  "Both sides of Saratoga Avenue near Quito Road, north-east of the village ('Sorosis Farm Sub.' and 'F. M. Smith 170.19' tract on the 1914 map; in the 1914 crop about x~0.78-0.90, y~0.10-0.17).",
  None,None,"mapped",220,["prunes","peaches"],"c.1900s-1922+",
  "220 acres in 1921: 190 a. prunes, balance peaches; large packing plant, evaporator, dam and water right on Quito (Campbell) Creek. A. Frank Abernathy was superintendent about seventeen years; Frank Abernathy manager from 1908.",
  [sw(1671,"he purchased the Sorosis Farm, consisting of 220 acres, including the large packing plant on the place. The place is in full-bearing orchards, 190 acres being in prunes and the balance in peaches."),
   sw(1206,"entered the employ of the Sorosis Fruit Company, owned by F. M. (Borax) Smith"),
   m14("Sorosis Farm Sub. / F. M. Smith 170.19 Tract")])

E("Quito Ranch",["Edmund L. Fellows"],"Saratoga Avenue (1922 text). 1914 map shows Fellows parcels (E. T. Fellows 36; E. Fellows) on Quito Road beside the Randol heirs' 418 acres.",
  None,None,"approximate",550,["orchard fruit (kinds not stated in the passage read)"],"1890-1922",
  "Orchards set out from 1890; dry yards and a large evaporator on the ranch. Relationship between the 550-acre figure and the mapped Fellows/Randol parcels not worked out.",
  [sw(880,"helping to set out and develop the orchards of the famous Quito Ranch, of which he has been for some years the owner"),
   sw(880,"The ranch, which consists of 550 acres, is beautifully located on Saratoga Avenue.")])

E("Tester home place",["Nathan L. Tester","William Tester"],"On the Santa Clara-Saratoga road (which stretch is not stated).",None,None,"unknown",254,["prunes"],"to 1922",
  "Three deep irrigating wells. May lie well north-east of Saratoga; included because the road name is the only locator.",
  [sw(615,"The home place of the Testers is located on the Santa Clara-Saratoga road and consists of 254 acres set to prunes")])

E("Lawrence Russell orchard",["Lawrence Russell (bought 1889)"],
  "West side of the Saratoga-Mountain View road about a mile north of the village; 'L. Russell 79.5' on the 1914 map (crop about x~0.44-0.48, y~0.33-0.40).",
  None,None,"mapped",80,["prunes","apricots"],"1889-1922",
  "Russell organised the first co-operative fruit packing association in the county, at Saratoga.",
  [sw(541,"on the Mountain View road, in 1889, he purchased eighty acres"),
   sw(1142,"Near that town he purchased eighty acres of land, which he devoted to prunes and apricots"),
   sw(1142,"He organized and conducted the first cooperative fruit packing association in the county, located at Saratoga"),
   m14("L. Russell 79.5")])

E("Rawdon Dell",["John Smith (arrived 1888)"],
  "'On the Saratoga Road' (1922). 'John Smith 32' is printed on the 1914 map on the north-west side of Saratoga Avenue about half a mile north-east of the village — same acreage, so probably this place.",
  None,None,"mapped",32,["apricots","prunes","cherries"],"1888-1922",
  "House built 1916. Match of the text to the mapped parcel rests on name + acreage only.",
  [sw(931,"his beautiful orchard home, \"Rawdon Dell,\" of thirty-two acres located on the Saratoga Road"),
   sw(931,"He came into possession of land, which he immediately planted to orchard of apricots, prunes and cherries."),
   m14("John Smith 32")])

E("Carmichael orchards",["Neil Carmichael (bought 1913)","Daniel Carmichael"],
  "Neil: immediately north of the village ('N. Carmichael 20' on the 1914 map, between the Mountain View road and Saratoga Creek). Daniel: Mountain View Road adjoining Saratoga (from 1920); earlier 32 a. at Milliken's Corners.",
  None,None,"mapped",21,["prunes","apricots"],"1913-1922",
  "Neil 21 acres; Daniel 22 acres.",
  [sw(919,"in 1913 he purchased the twenty-one acres of land, his present home, devoted to prunes and apricots"),
   sw(924,"owned an orchard of thirty-two acres at Milliken's Corners, but he sold it in 1920 and bought the present orchard of twenty-two acres"),
   m14("N. Carmichael 20")])

E("Hugh Macdonald orchard",["Hugh Macdonald (from 1900)"],"Saratoga Springs Road (i.e. toward Congress Springs, west of the village).",None,None,"approximate",39,["orchard fruit (kinds not stated)"],"1900-1922",
  "Cleared the land and set out the trees himself.",
  [sw(810,"In 1900 Mr. Macdonald removed to his present home on the Saratoga Springs Road, which consists of thirty-nine acres. He cleared the land and set out the trees")])

E("Garrod ranch (Garrod Farms)",["David Garrod","Ralph Vince Garrod"],
  "Head of Calabazas Creek, four and a half miles north-west of Saratoga (Mt. Eden district); today Garrod Farms, 22645 Garrod Road.",
  37.283,-122.062,"approximate",146,["prunes","apricots","walnuts","pears","apples","peaches","grapes"],"1893-present",
  "Bought autumn 1893, occupied spring 1894. "+EST+" Later-history figures (66 a. growing to 240 a.; orchards replaced by stables in the 1950s) appeared only in web search snippets and were not verified.",
  [sw(1352,"In the fall of 1893 the family purchased their present ranch of 146 acres"),
   sw(1352,"of Calabasas Creek, four and a half miles northwest of Saratoga"),
   sw(1352,"full-bearing orchards of prunes, apricots, walnuts, pears, apples, peaches and vineyard")])

E("Louis J. Bonnet orchard",["Louis Joseph Bonnet (bought 1913)"],"Mt. Eden Road, about four miles north-west of Saratoga.",None,None,"approximate",17.1,["prunes","apricots"],"1913-1922",
  "Also leased the Campbell and Kennedy orchards (20 a. each) and earlier Mrs. Elizabeth A. Doidge's orchard on Pierce Road.",
  [sw(1757,"in 1913 he purchased his present orchard of seventeen and a tenth acres on Mt. Eden Road, about four miles northwest of Saratoga")])

E("Adrien Bonnet mountain ranch",["Adrien Bonnet"],"Three miles above Saratoga on the Summit or Turnpike road (Congress Springs road).",None,None,"approximate",600,["orchard fruit (kinds not stated)","grapes"],"c.1880s-1900s",
  "Cleared from forest (over 7,000 cords of wood cut). Later a 23-acre vineyard and orchard on the Saratoga road. A 'Bonnet' parcel is lettered in sec. 9/16 T8S R2W on the 1890 map (reading uncertain).",
  [sw(1339,"cleared and planted to orchard and vineyard, and in time came to own 600 acres three miles above Saratoga on the Summit or Turnpike road")])

E("Frank Abernathy orchards",["Frank Abernathy"],"Five orchards 'in the vicinity of Saratoga'; one ranch at Congress Junction.",None,None,"unknown",143,["prunes","apricots","peaches","pears"],"1908-1922",
  "Manager of the Sorosis Fruit Company 1908-1922. The source says 'five different orchards' (OCR prints 'live').",
  [sw(1209,"different orchards in the vicinity of Saratoga, embracing 143 acres, devoted principally to raising prunes, although he also grows apricots, peaches, and pears")])

E("Titus ranch",["H. W. Titus and J. H. Langtry (1890 map)","Frank Di Fiore (bought by 1922)","Domenic A. Di Fiore (resident)"],
  "South side of Prospect (Bubb) Road north of Saratoga; 'H. W. Titus & J. H. Langtry 392.62' on the 1890 map and 'Titus Langtry Tr.' on the 1914 map.",
  None,None,"mapped",67.5,["prunes","walnuts"],"c.1865-1922",
  "67.5 acres is the part bought by Di Fiore; the 1890 Titus & Langtry holding was 392.62 acres. Ranch house said to be 57 years old when it burned in January 1922.",
  [sw(1303,"purchased the Titus ranch of sixty-seven and a half acres near Saratoga on the Prospect Road, devoted to prunes and walnuts"),
   h90("H. W. Titus & J. H. Langtry 392.62")])

E("Summit Rock Ranch",["Angelo Di Fiore"],"'Above Saratoga', reached by seven miles of private road (Summit Rock is on the ridge west of Saratoga).",None,None,"approximate",240,["grapes"],"to 1922",
  "50 of 240 acres in grapes.",
  [sw(1007,"240 acres above Saratoga; fifty acres now in grapes"),sw(1007,"It is known as the Summit Rock Ranch, and in order to reach this vineyard he was obliged to build seven miles of private road.")])

E("La Cresta (Paul Masson Mountain Winery); earlier the Rodoni place",["Alexander Rodoni (1880s; lost to foreclosure 1892)","Paul Masson / Paul Masson Champagne Co. (by 1896)","Martin Ray (1936)","unnamed 'present owners' of the 1982 form (from 1943)"],
  "Hills above Saratoga west of Pierce Road, secs. 3-4 and 9-10 T8S R2W ('A. Rodoni 160A.' 1890; 'Paul Masson Champagne Co.' 160 + 80 + 160 and 'P.M.C. Co 80' in 1914). Today The Mountain Winery, 14831 Pierce Road.",
  37.259,-122.058,"approximate",160,["grapes"],"1880s-1943+",
  "Rodoni had 12 acres of grapes by the late 1880s; Masson had more than 50 acres under cultivation. "+EST+" The 1943 buyer is not named in the lines read.",
  [NRM("Alexander Rodoni, a teamster, had acquired 160 acres in the hills above Saratoga, and in the latter part of the decade he had twelve acres producing grapes."),
   NRM("By 1896 Masson had acquired the property, intending to cultivate \"a choice variety of wine grapes\""),
   NRM("he had more than fifty acres under cultivation at the hilltop winery he now called \"La Cresta.\""),
   NRM("In 1936 Masson sold La Cresta to local stockbroker Martin Ray, who in turn sold it to its present owners in 1943."),
   h90("A. Rodoni 160A."),BP("A. Radoni 80"),m14("Paul Masson Champagne Co. 160")])

E("Villa Montalvo",["Senator James D. Phelan","Montalvo Association (trustee)"],
  "End of Montalvo Road, about half a mile south of the Saratoga-Los Gatos Road; 'James Phelan 80' (sec. 13 T8S R2W) and 'Jas. Phelan 39.4' on the 1914 map.",
  37.244,-122.030,"approximate",177,[],"1911/12-present",
  "A country estate, not a commercial orchard: no fruit plantings are documented in the sources read (Sawyer describes the surrounding valley orchards seen from it). 177 acres per the National Register form; the 1911 purchase of 160 acres is stated on the NPS web page (seen only as a search summary, not verified verbatim). "+EST,
  [NRV("known as \"Villa Montalvo\", consisting of 177 acres more or less, at the end of Montalvo Road"),
   sw(305,"the stately Villa Montalvo, the home of Senator Phelan"),
   m14("James Phelan 80 / Jas. Phelan 39.4")])

E("Heritage Orchard (Central Park Orchard)",["Marion family (original owners per 2023 article)","Walter Seagrave / Seagrave(s) family","City of Saratoga (1974)","Novakovich family (managers 1975-c.2020)"],
  "Between Saratoga Avenue and Fruitvale Avenue beside the Saratoga Library, 13650 Saratoga Avenue.",
  37.2705,-122.0155,"approximate",13.9,["apricots","prunes","cherries"],"pre-1974-present",
  "Declared a Heritage Landmark 1984. Sources disagree on spelling (Seagrave/Seagraves) and size (13.9 vs 14 acres). No pre-1970s primary source for this parcel was found; the Marion/Seagrave chain rests on one 2023 newspaper article. "+EST,
  [FAL("In 1984 the Saratoga City Council declared the 13.9 acre Central Park Orchard a Heritage Landmark to ensure that the land would remain undeveloped."),
   PAO("The land was originally owned by the Marion family and later sold to Walter Seagrave"),
   PAO("The Seagrave family sold the property to the city in 1974 to build a larger library on-site."),
   PAO("Saratoga's 14-acre orchard is the largest remaining heritage orchard, and it grows apricots, prunes and cherries in a public park."),
   SHF("It was formerly owned by the Seagraves family and the 14 acres are presently maintained by neighbor Novakovich.")])

E("Novakovich Ranch (Novakovich Orchards)",["Novakovich family (in Saratoga from 1925)","Leah Novakovich (2018)"],
  "14251 Fruitvale Avenue, across from West Valley College.",37.264,-122.013,"approximate",None,["cherries","apricots","peaches","nectarines"],"1925-present",
  "Acreage and purchase year of this ranch not found. House c.1890 pre-dates the family. Fruit list is from the 2018 article's seasonal sales list. "+EST,
  [SHF("Circa 1890 Queen Anne house with modified tank house and barns. One of the last working ranches in Saratoga."),
   FAL("The Yugoslavian family, which immigrated to California in 1911 and to Saratoga in 1925, also purchased another orchard located across the street from West Valley College.")])

E("Hutton ranch",["H. Hutton (c.1885 map)","Warner Hutton"],
  "East side of Fruitvale Avenue / Wild Cat Creek, east of the village; Brainard map right side (x~0.78-0.95, y~0.33-0.50). Warner Hutton house: 13777 Fruitvale Avenue.",
  None,None,"mapped",227,[],"c.1885-1896+",
  "Crops not stated in the sources read. 227 a. on the Brainard map; '200 acre ranch' in the 2010 guide.",
  [BS("H. Hutton 227"),SHF("Originally built by Warner Hutton on a 200 acre ranch he acquired from his parents.")])

E("Saratoga Park (Haswell place; incl. the 'John Brown place')",["F. B. Haswell, Oakland"],
  "Bohlman Road south of the village, secs. 13-14 T8S R2W; Brainard 'Saratoga Park' map lower centre (x~0.47-0.70, y~0.66-0.98).",
  None,None,"mapped",320,["prunes (French)","apples","pears","peaches","plums","olives","grapes (table, raisin, wine)","berries"],"1888",
  "320 acres in 1888, of which 220 were subdivided as one-acre 'villa plats'; about 70 acres planted, c.1,800 trees and 20,000 vines, 4 acres of new olives. The added 160 acres had been the home of the widow of abolitionist John Brown.",
  [BT1("we find there are about 70 acres planted, and substantially as follows: 1000 French prunes, 200 apple, 50 German prunes, 20 Hungarian prunes, 125 pear, 25 cherry, 10 fig, 20 almond, 100 peach and 100 plum."),
   BT1("The vineyard comprises 20,000 vines of table, raisin and wine grapes"),
   BT1("Saratoga Park consists of 220 acres of land. The Park is subdivided into 220 parcels, containing 1 acre each, roads inclusive.")])

E("Springer Brothers orchard",["J. S. Springer","W. R. Springer"],
  "West side of the Saratoga-Mountain View road, extending back half a mile; Brainard maps ('Springer Bros. 81', left edge of the 'Vicinity of Saratoga' map, x~0.03-0.10, y~0.19-0.33).",
  None,None,"mapped",81,["apricots","peaches (Salway)","prunes (French)","walnuts (English)","oranges"],"c.1884-1888",
  "70 of 81 acres in orchard; 500 walnut trees (7,000 lb crop); own evaporator, though fruit went to the Los Gatos cannery in 1888.",
  [BT2("J. S. Springer and W. R. Springer; 81 acres; this place is on the Mountain View road, and extends back half a mile"),
   BT2("the present orchard will run to apricots, Salway peaches, French prunes and English walnuts")])

E("O. B. Kimball orchard",["O. B. Kimball"],"Reached by a private road through the Springer Bros. property, west of the Mountain View road; top of the 'Saratoga Park' map.",None,None,"mapped",32,["prunes","plums","apricots","peaches","grapes (Muscat, raisins)","pears","apples","cherries","oranges"],"1888",
  "28 acres in orchard, 21 in prunes (grafted on old almond stocks); 2.5 a. Muscat vineyard.",
  [BT1("We find 28 acres planted in orchard, 21 acres being prunes 4 and 5 years old, 400 plums 7 years old, 300 to 400 apricots 7 and 8 years old and 100 peaches 5 years old.")])

E("Diseren place (Pierce Road)",["F. Disaren","Mrs. I. H. Disaren"],"Pierce Road north-west of the village; 'I. S. Disaren 40' on the Saratoga Park map (x~0.47-0.60, y~0.17-0.26); 'I. H. Diseren 40.25' on the 1890 map.",None,None,"mapped",40,["prunes","apricots","peaches","almonds","pears","apples","grapes (table)"],"1888-1890",
  "Spelling varies between sources (Disaren/Diseren). 16 acres still in wood in 1888.",
  [BT1("The orchard consists of 300 prunes 5 years old and 350 1 year old, 300 apricots 5 years old, 200 peaches 5 years old and 350 4 years old"),h90("I. H. Diseren 40.25")])

E("Doidge orchard (Pierce Road)",["R. Doidge (d. 1884 per Sawyer)","Mrs. Elizabeth A. Doidge"],"Pierce Road; 'R. Doidge 25' on the Saratoga Park map (x~0.39-0.43, y~0.22-0.29).",None,None,"mapped",25,["apricots","peaches","prunes","apples","pears","cherries","grapes (Zinfandel, Mataro)"],"c.1880-1913",
  "About 20 acres planted in 1888. Leased 1911-13 to Louis J. Bonnet. (The 1888 text still lists 'R. Doidge' although Sawyer says Mr. Doidge died in 1884.)",
  [BT1("R. Doidge.—25 acres; about 20 acres planted, the remainder still in brush. There are 100 apricots 4 years old, 300 peaches, 500 prunes, 50 apple and 25 pears and cherries"),
   sw(1757,"In 1911 he leased Mrs. Elizabeth A. Doidge's orchard on Pierce Road for two years")])

E("Loyst Brothers ranch",["J. W. Loyst","A. I. Loyst"],"Off Pierce Road north-west of the village; 'Loyst Bros' on the Saratoga Park map (top, x~0.25-0.45, y~0.10-0.20); 'Loyst Bros. 161 A.' in 1890; 'Loyst 65' in 1914.",None,None,"mapped",164,["grapes (Zinfandel, Charbono)","hay","apricots","apples","pears"],"1888-1914",
  "About 25 acres of vines; grapes sold to the Saratoga winery, in which they were stockholders.",
  [BT1("We find on this place about 25 acres of vines. About 7000 of the vines are Zinfandel and twice as many Charbono, and from 5 to 6 years old."),h90("Loyst Bros. 161 A.")])

E("Corpstein ranch",["N. Corpstein","J. P., L. and J. Corpstein (1914 map)"],"North-west of the village, sec. 35 T7S R2W on the 1914 map (three 40-acre Corpstein parcels).",None,None,"mapped",160,["family orchard (apple, pear, plum, prune, peach, apricot, cherry, orange, almond)","grapes","hay"],"1888-1914",
  "50-60 acres cleared in 1888; 2-acre vineyard.",
  [BT1("N. Corpstein—160 acres. On this place there are some 50 or 60 acres cleared, the rest still in timber and brush."),m14("J. P. Corpstein 40 / L. Corpstein 40 / J. Corpstein 40")])

E("E. H. Guppy vineyard",["E. H. Guppy"],"North-west corner of the Saratoga Park map, near Azule Springs (x~0.12-0.22, y~0.07-0.12).",None,None,"mapped",60,["grapes (Zinfandel, Mataro)"],"1888",
  "Original 24 acres all vineyard on resistant roots; 35 more acres bought, 10 in hay.",
  [BT1("The original 24 acres is all in vineyard except the fine family orchard of about an acre")])

E("Ashley & Smith place",["Ashley Smith (manager)"],"South-west of the village; 'Ashley & Smith' at the lower-left edge of the Brainard 'Vicinity of Saratoga' map (x~0.04-0.10, y~0.86-0.89).",None,None,"mapped",20,["peaches (Crawford)","pears","apples (Newtown pippins)","cherries","plums","nursery stock","vegetables under glass"],"c.1885-1888",
  "About 850 trees; 100-foot forcing house.",
  [BT2("Ashley & Smith.—20 acres; this place has an orchard of about 850 trees, of which 400 are early and late Crawford peaches, 100 Benne Hardy pears, 125 Newtown pippins")])

E("Rev. S. Goodenough orchard",["Rev. S. Goodenough (bought 1881)"],"Saratoga Avenue in the Moreland district, about 4 miles north-east of Saratoga ('S. Goodenough 50' on the 1890 map, east side of the avenue north of Williams Road).",None,None,"mapped",50,["prunes (French, Silver)","pears (Bartlett)","apples (Newtown Pippin)","apricots","plums","cherries","grapes"],"1881-1890",
  "Outside Saratoga proper; included as a Saratoga Avenue orchard of the 'vicinity'.",
  [BQ("Rev. S. Goodenough—50 acres; his orchard contains 2000 French prunes, 400 Silver prunes, 600 Bartlett pears, 700 Newtown Pippin apples, 640 apricots, 250 Washington plums, 250 Egg plums, 75 cherries"),
   pp(539,"During the first year of his ownership twenty acres were planted with French and Silver prunes and Bartlett"),h90("S. Goodenough 50")])

E("Graves farms (Saratoga Avenue / Prospect Road)",["Sylvester Graves","Jacob Graves"],"Sylvester: both sides of Saratoga Avenue at Williams Road (Moreland district; 'S. Graves 190A.' on the 1890 map). Jacob: 193 acres bounded by Saratoga Avenue and Prospect Road.",None,None,"mapped",334,["prunes (French, Silver)","apricots","peaches","pears","cherries","grapes","oranges","grain"],"1855-1890",
  "S. Graves 334 a. in three places (1886), only 34 a. orchard, the rest stock and grain. Jacob Graves 193 a.: 15 a. orchard and vineyard, part 25 years old, plus an orange grove of about 20 trees.",
  [BQ("S. Graves—334 acres in three places, 34 acres on the west side of the avenue and 300 acres on the east side"),
   BQ("Jacob Graves—193 acres; he has about 30 acres on the west side of the creek. There are 15 acres in orchard and vineyard; part of the orchard is 25 years old"),
   pp(596,"It contains 193 acres bounded by Saratoga Avenue and Prospect road")])

E("Thomas Kerwin vineyard",["Thomas Kerwin"],"Saratoga and Mountain View road, Lincoln School District, about five miles south-west of Santa Clara (i.e. 2-3 miles north of Saratoga).",None,None,"approximate",100,["grapes (wine)","hay","grain"],"1888",
  "65 acres vineyard: Cabernet, Malbec, Chasselas, Grenache, Carignan, Mataro, Zinfandel, Trousseau, Charbono. 'F. Kerwin's fine orchard' is mentioned on the same road in the 1888 Brainard text.",
  [pp(560,"in the Lincoln School District, about five miles southwest of Santa Clara"),pp(560,"Sixty-five acres are in vineyard, producing the following varieties of wine grapes: Cabernets, Malbec, Golden Chasselas, Grenache, Carignan")])

E("Fairview Farm",["Albert N. Van Fleet (bought 1884)"],"Fruitvale Avenue (east side) between Los Gatos and Saratoga; Brainard map centre-right (x~0.55-0.66, y~0.66-0.73).",None,None,"mapped",45,["dried fruit (drying yard)"],"1884-1890",
  "Chiefly a fruit-drying business: in 1887 dried thirty tons of fruit a day for thirty days with two evaporators and 50-100 hands. What was grown on the 45 acres is not stated. 30 A. on the 1890 map.",
  [pp(357,"bought his place of forty-five acres on Fruit Vale Avenue, between Los Gatos and Saratoga"),
   pp(357,"Mr. Van Fleet engaged in fruit-drying in 1884"),BS("A. N. Van Fleet 45 / Fairview Farm"),h90("A. N. Van Fleet 30A.")])

E("Oakwood",["F. Dexter"],"East of Fruitvale Avenue; Brainard map (x~0.66-0.78, y~0.58-0.74).",None,None,"mapped",80,[],"c.1885-1890",
  "Name and owner from the map only; crops not known. 81.35 A. in 1890.",[BS("Oakwood / F. Dexter 80"),h90("F. Dexter 81.35 A.")])

E("Sunny Hill",["T. C. Edwards"],"East of Fruitvale Avenue; Brainard map right (x~0.78-0.86, y~0.53-0.58).",None,None,"mapped",27,[],"c.1885",
  "Name and owner from the map only; crops not known.",[BS("T. C. Edwards 27 / Sunny Hill")])

E("Bella Vista Ranch",[],"'At Saratoga' (not further located).",None,None,"unknown",100,["orchard fruit (kinds not stated)"],"1920-1922",
  "Owner not named in the passage read; Emory E. Poston foreman from 1 Oct 1920.",
  [sw(1841,"foreman of the Bella Vista Ranch at Saratoga, which comprises a fine tract of 100 acres devoted principally to orchard")])

E("Prospect Vineyard",["Capt. J. C. Merithew"],"'Back again toward Cupertino' from Regnart's road (Cupertino district, north of Saratoga); not on the Saratoga sheets read.",None,None,"unknown",40,["grapes","orchard fruit"],"1888",
  "40 acres with about 10 in orchard; made his own wine and brandy. Spelling in source: 'Merrithew'.",
  [BT2("you find the \"Prospect Vineyard\" of Capt. J. C. Merrithew, 40 acres, with about 10 acres in orchard")])

E("Odd Fellows Home tract",["Independent Order of Odd Fellows of California"],"Fruitvale Avenue about a mile south of Saratoga (14500 Fruitvale Avenue); 'Odd Fellows Home of Cal. 80' on the 1914 map.",None,None,"mapped",82,[],"1912-present",
  "Institutional tract, included as a mapped landmark between orchards; no crops stated in the sources read.",
  [sw(252,"the Odd Fellows' Home, located on Fruitvale Avenue about a mile south of Saratoga"),sw(252,"There are eighty-two acres in the tract."),m14("Odd Fellows Home of Cal. 80")])

for e in R:
    for s in e['sources']:
        n=len(s['quote'].split()); assert n<40,(e['name'],n,s['quote'])
json.dump(R,open('/Users/williamcaruso/Projects/saratogablossom/assets/research/maps/registry.json','w'),indent=1,ensure_ascii=False)
print(len(R),'entries;',sum(len(e['sources']) for e in R),'source citations;',sum(1 for e in R if e['location_confidence']=='mapped'),'mapped')
