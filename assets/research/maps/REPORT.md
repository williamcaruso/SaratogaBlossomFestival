# Research report — Saratoga orchard maps and registry

Compiled 2026-12-27. Companion files: `MAPS.md` (every map and aerial found), `registry.json` (55 orchards/ranches), 41 downloaded images in this folder. `_scripts/` holds the helper scripts (including `build_registry.py`, which generates `registry.json`, and `verify_quotes.py`); `_work/` holds scratch data (OCR text, API listings, PDFs) and can be deleted.

## What was found

**Maps and aerials (41 files).**
- 14 vertical aerial photographs from UC Santa Barbara's FrameFinder: 7 frames of the 1939 Fairchild/USDA flight C-5750, 5 of the 1948 California Division of Forestry flight CDF5, 2 of the 1956 USDA flight CIV-1956. All 1:20,000; individual orchard blocks and tree rows are visible. The 1939 set is the best picture of the orchard landscape at full extent.
- Three county ownership maps, as high-resolution crops of the Saratoga area: Thompson & West 1876 (Rumsey), Herrmann Bros. 1890 (Library of Congress), McMillan 1914 (Stanford). The 1890 and 1914 maps print owner and acreage on every parcel.
- 11 pages of Henry Brainard's Agricultural Atlas (San José Public Library), c.1885–88: 5 district maps and 6 pages of text. The "Vicinity of Saratoga" and "Saratoga Park" maps name every owner with acreage and some ranch names; the text gives tree counts by variety for individual places. This is the richest source for "what fruit was grown where".
- 11 USGS topographic sheets 1897–1955 (federal, public domain). The 1953 Cupertino 7.5′ sheet shows orchards in green pattern.
- 2 Sanborn fire-insurance sheets of the village, 1918.

**Registry (55 entries, 152 source citations).** 35 are located on a period map ("mapped"), 14 "approximate", 6 "unknown". Acreage is given for 54, crops for 50 (one of those, Fairview Farm, records only a fruit-drying business). Main sources: Foote, *Pen Pictures from the Garden of the World* (1888); Sawyer, *History of Santa Clara County* (1922); Brainard atlas text and maps; the 1890 and 1914 county maps; two National Register nominations; a Saratoga Historical Foundation tour guide; two newspaper articles for the surviving Heritage Orchard and Novakovich ranch.

## How far the citations can be trusted

- **Book quotes (Pen Pictures, Sawyer):** every one was machine-checked against the Internet Archive OCR text and the `leaf` number corrected to the page where the words occur (`_scripts/verify_quotes.py`: 0 mismatches). Hyphenated line breaks and obvious OCR slips were normalised (e.g. the OCR prints "O'Baniar", "1S76", "live" for "five"); where I could not match the OCR exactly I shortened the quote rather than repair it. `leaf` is the Internet Archive leaf index, not the printed page number (e.g. Pen Pictures leaf 371 = printed p. 301; Sawyer leaf 932 = printed p. 838).
- **Brainard atlas text quotes:** transcribed by me from the page images. There is no OCR to check against. Wording is as I read it; small punctuation slips are possible.
- **Map "quotes"** (Brainard maps, 1890, 1914): these are parcel labels as I read them off the image, several labels joined with " / ". They are readings, not continuous text. Small numerals (fractions, decimals) are the likeliest errors.
- **Web quotes:** Palo Alto Online and Saratoga Falcon text was fetched and checked; the Saratoga Historical Foundation and National Register quotes come from text extracted from their PDFs.
- **Coordinates:** only 5 entries have lat/lon (Garrod, Mountain Winery, Montalvo, Heritage Orchard, Novakovich). These are my own estimates from a modern address or landmark, not geocoded and not from any source; each says so in `notes`. All other entries have null coordinates and a text position, usually with fractional x/y on the named map file, so they can be placed by georeferencing the map.
- **`acres`** is one representative figure; where sources differ the alternatives are in `notes`.

## What is uncertain

- **Glen Una.** No source read says where the name comes from or states that Handy's ranch became Glen Una. The link is inferred: same sections 13/18 are "G. W. Handy" in 1890 and "G. W. Hume Co." in 1914; Handy had a daughter Una (Pen Pictures); Sawyer names J. D. Farwell as manager of both "Glen Una" and "the Hume ranch". The "largest prune orchard in the world" phrase was found only for the Huggins planting of c.1876 "between Los Gatos and Saratoga", which may or may not be the same land.
- **Masson purchase date.** The National Register form says Masson had the Rodoni land "by 1896" (citing the *Saratoga Item*); a web search summary attributed 1901 to Wikipedia. I used the form. The 1943 buyer is not named in what I read.
- **Villa Montalvo.** 177 acres per the National Register form (poor OCR); "160 acres in 1911" is from an NPS web page seen only as a search summary. No source describes it as an orchard; `crops` is empty.
- **Heritage Orchard.** 13.9 vs 14 acres; "Seagrave" vs "Seagraves". The Marion → Seagrave → city (1974) chain rests on one 2023 article.
- **Name matches by coincidence of name and acreage only:** Rawdon Dell = "John Smith 32" (1914); Mascot Villa = "Mrs. E. P. Maynard 40" (1890; text says Mrs. H. G. Maynard); The Anchorage near "Herriman Ave."
- **Spellings vary between sources** (Disaren/Diseren, Radoni/Rodoni, Beuhlman/Bohlman, Merithew/Merrithew, Hourecan). Brainard prints "T. M. Mitchell" for Thomas W. Mitchell.
- **1939 flight date.** Frames are stamped 8-1-39; the FrameFinder record gives 1939-01-02 as the flight begin date.
- **Entries with no crop information** (Hutton, Oakwood, Sunny Hill, Odd Fellows) are there for the map, not as orchard evidence.
- Two registry entries (Goodenough, Graves) are 3–4 miles north-east in the Moreland district, and Tester and Prospect Vineyard are loosely located; drop them if "vicinity" should be tighter.

## Leads that were wrong or not confirmed

- **"F. C. Hume" at Glen Una:** not confirmed. Both the 1914 map and Sawyer give "G. W. Hume Co." / "the Hume ranch".
- **1948 aerials as a USDA "CIV" flight:** wrong. The 1948 coverage is California Division of Forestry flight CDF5 (state, not federal). "CIV" is the USDA county code on the 1939 and 1956 frames.
- **USGS Los Gatos 15′ quad covering Saratoga:** it does not (starts at 37.25 N / 122.00 W). The village is on Palo Alto 15′, and on Cupertino 7.5′ from 1953.
- **No evidence found** (in Sawyer 1922, Pen Pictures 1888, or the maps read) for orchards under the names Pettis, King, Kirkorian, Carlson, Maridon, Bellicitti, Mattson, Seagraves, Novakovich, Hakone or Three Oaks. That is absence from these sources only: most of these would post-date 1922. Novakovich and Seagrave(s) are documented from modern sources only.
- **Blaney:** not an orchardist in the sources; C. D. Blaney bought the old Farwell prune ranch (Sawyer; "C. D. Blaney 68.2" on the 1914 map).
- **Rodoni:** Sawyer's "John Rodoni" is a contractor; the vineyard owner is Alexander Rodoni (National Register form, 1890 map).
- **NPGallery asset 05000069**, fetched as the Warner Hutton House nomination, was a different property; not used.

## What could not be accessed, and why

- **1903 McMillan official county map, Saratoga sheet(s):** Stanford has the 8-sheet map as separate records; I found six sheets, none covering Saratoga. Stanford's search pages (SearchWorks/EarthWorks) returned empty or blocked responses to scripted requests, so I could not list the remaining sheets.
- **1929 county map:** no online copy found.
- **Library of Congress search API:** intermittent HTTP 503 throughout. I retrieved the 1890 map and the Sanborn sheets by direct IIIF path but could not search for further LOC maps (e.g. other Sanborn years).
- **City of Saratoga Heritage Resource Inventory:** not located as a document; the city's Laserfiche portal holds it in pieces that I did not retrieve. This is the most likely source for orchard houses with addresses.
- **Calisphere, UC Berkeley geodata:** blocked or empty for scripted requests; the SJPL collection was reached directly instead.
- **David Rumsey full-resolution download:** the image server caps single requests at 1536 px; the 1876 crop was stitched from tiles. Only the Saratoga part of the sheet was fetched.
- **Not consulted at all (time):** *Sunshine, Fruit and Flowers* (1895/96), Guinn (1904), county directories, State Board of Horticulture reports, Florence Cunningham's *Saratoga's First Hundred Years*, the *Saratoga Item* / *Los Gatos Mail* (CDNC). Brainard's earlier series "The Santa Clara Valley" (May 1885), which his 1886 text says describes the Mitchell and Hutton places, was not found.
- **Downloaded but not read:** Brainard text pages sjplmaps 75, 76 (Los Gatos vicinity) and 88 (Quito p. 2); Brainard map 14 (Lincoln School) and map 4; the two Sanborn sheets; the 1876 map was only skimmed. These will hold more registry entries.

## Gaps in the registry

- Almost nothing between 1922 and the 1970s: no source read covers the 1920s–40s owners (the period of the 1939 and 1948 aerials), so the aerials cannot yet be labelled with contemporary owner names. The nearest ownership map is 1914.
- Many parcels read off the 1890 and 1914 maps (listed in the working notes, e.g. Sage, Kenyon, Shaner, Malpas, Pourroy, Rispaud, Garcin, Boys Outing Farm, Blaner Corporation) were not made into entries because the maps give owner and acreage but no crop.
- Japanese-American, Italian and Slavic growers of the 1910s–40s are nearly absent from the county histories used.
