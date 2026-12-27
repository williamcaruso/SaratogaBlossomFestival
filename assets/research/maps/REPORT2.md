# Orchard registry — second pass (additions, updates, map pins)

`registry.json` was not modified. This pass wrote three data files beside it:

| File | Contents |
|---|---|
| `registry_additions.json` | 130 new entries, same schema and key order as `registry.json` |
| `registry_updates.json` | extra owners, crops, notes and sources for 35 of the 55 existing entries |
| `pins.json` | 67 pixel positions on the three web map copies |

## Counts

**New entries: 130** (none duplicates an existing registry name).

| Where they came from | Entries |
|---|---|
| Brainard Agricultural Atlas text pages and maps, read from the page images | 49 |
| Internet Archive county histories (Foote 1888, Sawyer 1922) | 22 |
| Pacific Rural Press 1880–1915, 1888 grape-growers' directory, 1899–1900 Husted directory, 1892 prune pamphlet, 1911 Palo Alto Woman's Club booklet | 31 |
| City of Saratoga Heritage Resource Inventory, 1993 *Saratoga's Heritage*, Saratoga Historical Foundation newsletters | 34 |
| less six pairs merged because two sources described the same place | −6 |

Location confidence: 73 mapped, 36 approximate, 21 unknown. The entries carry 360 source citations; the updates carry a further 113.

**Pins: 67** — 25 on the 1914 map, 23 on the 1888 Brainard map, 19 on the 1890 map; 58 confident, 9 not. They cover 32 of the 55 existing entries and 35 of the 130 new ones.

## What was checked, and how

- **Internet Archive quotes** (book and periodical entries): machine-checked as verbatim against the archive's OCR text; no mismatches, none over 40 words. A few keep the OCR's own misspellings, explained in the entry notes.
- **City and historical-foundation quotes**: machine-checked as verbatim substrings of the fetched text.
- **Brainard atlas quotes and all map labels**: my own transcriptions from the page images. There is no OCR for these, so they could not be machine-checked. Doubtful readings are flagged in `notes`.
- **Pins**: every pin was rendered on a contact sheet (a 400-pixel window of the map with the pin marked) and looked at; each sits on its lettered name. An earlier draft had about 50 misplaced coordinates, which this check caught and corrected. No pin was placed from memory or from a modern address.

## What was read

**Brainard Agricultural Atlas**
- Quito district text (pp. 181, 185) with Map 12: 32 entries along Quito Road, McCoy Avenue and Saratoga Avenue.
- Los Gatos No. 4 text (p. 35) with Map 4: 8 entries on the Saratoga–Los Gatos road side.
- Saratoga Park text and Map 24: 9 entries, including four wineries lettered on the map.
- Sheets 113, 114 and 87 were re-read for updates to existing entries.

**County maps**: 1914 McMillan and 1890 Herrmann, used to confirm and locate; no entry rests on a name and acreage alone.

**Books and periodicals on the Internet Archive**
- Foote, *Pen Pictures* (1888) and Sawyer (1922).
- Pacific Rural Press, 58 bound volumes searched, 1880–1915 (the richest printed source).
- Husted directory 1899–1900 (`bub_gb_aqtKAQAAIAAJ`; the archive misdates it 1887).
- Viticultural Commissioners' grape-growers' directory, 1888.
- State Board of Horticulture, *California Prune Industry* (1892).
- Palo Alto Woman's Club, *Santa Clara Valley* (1911).

**Heritage sources**: City of Saratoga Heritage Resource Inventory records, the 1993 *Saratoga's Heritage* survey, and Saratoga Historical Foundation newsletters.

## Notable finds

- **Rawdon Dell is corrected.** The city file says John H. Ellsworth bought the 56.68 acres in 1878; John Smith (the man in Sawyer) was the next generation. The 1890 map letters "J. H. & S. Ellsworth 56.63" on that side of Saratoga Avenue, and the Pacific Rural Press describes the Ellsworth brothers' orchard, vineyard and wine-making there in 1888.
- **Oakwood and the Odd Fellows Home tract are the same land** (Dexter family 1880–1906, bought by the Odd Fellows in 1906), per the city record. They are two entries in the existing registry.
- **Huggins orchard**: A. G. Huggins with partner A. M. Stoddart, 150 acres planted 1880 on the west side of the road midway between Saratoga and Los Gatos. Foote says Chrisman's and Handy's orchards were "known as the Huggins and Stoddard Prune Orchard".
- **Glen Una**: the name is in print by 1887; 400 acres of bearing prunes in 1893.
- **Hutton ranch position reconciled**: "H. Hutton 227" lies on the west side of Quito Road on Brainard's Map 12, which agrees with Sawyer.
- **Four wineries are lettered on Brainard's Saratoga Park map**: Thodt, Bernard and Baille, Maclay, Wadsworth. The map is the only evidence, and the entries say so.
- **The 1890 map letters "McCall Road"** along what is now Fruitvale Avenue, and a 280-acre "Mt. Eden Orchard Vineyard & Land Co." tract in the hills.
- **Heritage Orchard ownership chain**: Marion → F. C. Cox → Kitchen → Seagrave(s), with city purchases in 1972, 1973 and 1977.
- **Kenyon ranch**: the 1890 map's "J. M. Kenyon 163" matches the foundation's 163 acres, so the family was there well before the 1908 date in Sawyer.

## Doubtful items (all flagged in the entries)

- **Merged pairs resting on surname only**: the Boisseranc, Crowell and McGrew directory listings were folded into the entries of the same surname. The Brandenburg, Gardner and Kenyon merges are firmer.
- **Gardner (167 acres) and Kenyon (163 acres)** are both said to underlie West Valley College; whether they are the same land at different dates or adjoining tracts is unresolved.
- **Van Fleet dry yard** overlaps the existing Fairview Farm entry; whether it stood on that parcel is not stated.
- **Reynolds Ranch (Kerwin Ranch)** may be related to the existing Thomas Kerwin vineyard; not established.
- **Bella Vista Ranch**: a possible identification with 14901 Fruitvale Avenue is given as uncertain.
- **Yocco citrus orchard**: "one mile south of Saratoga" may be a slip for Los Gatos.
- **Los Gatos and Saratoga winery**: the source contradicts itself on position, and the note's mention of Austin Corners is not from any source read.
- **Hutchinson and Proctor**: links to the 1888 grape directory rest on surname only. The 1888 map has an "S. P. Hutchinson 160", which I did not pin.
- **Pfeffer**: the 1890 map spells it "Pfeiffer"; pinned as not confident.
- **Dover ranch**: pinned on the 1914 "B. Bonny" lot on the assumption that this is Bruce Bonney; not confident.
- **Rawdon Dell pin** stays not confident: "John Smith 32" is a common name, though the Ellsworth evidence now supports it.
- **Wm. Deno quote** joins text across a column break in the atlas.
- **Thin one-line entries**: Merriam, Sperry, McCarthy, Weed, Park, S. E. Johnson.
- **Eight entries have no crop stated in any source**: Argonaut Ranch, Sterne-Andres, Van Fleet dry yard, August Johnson, Stirling Neuk, Joseph Pon, Evans, Reid. Each says so plainly.

## Pins: limits

- The 1914 web copy covers only the central area (east to Quito Road). Places confirmed on the full 1914 scan but outside the web copy, such as Sorosis, Goodrich and the McCoy Avenue orchards, could not be pinned.
- **23 existing entries are unpinned** because their names were not found lettered on the three web copies: Huggins, Saratoga Orchard Company, Quito Olive Farm, The Anchorage, George W. Cox, Sorosis, Quito Ranch, Tester, Hugh Macdonald, Garrod, Louis Bonnet, Adrien Bonnet, Abernathy, Summit Rock, Heritage Orchard, Novakovich, Ashley & Smith, Goodenough, Graves, Kerwin, Sunny Hill, Bella Vista, Prospect Vineyard.
- **95 new entries are unpinned.** Most of the Quito Road and Los Gatos-side entries are located on Brainard Maps 12 and 4, which are not among the three web copies; adding those two sheets to the site would let roughly 40 more be pinned.
- I did not search the web copies for every heritage-inventory entry (for example McGrew, August Johnson, Crowell, Sterne, Hannah McCarty); those remain to be looked for.

## Could not be accessed or was not read

- Guinn's 1904 *Coast Counties* volume and *Sunshine, Fruit and Flowers* (1895–96) were not found on the Internet Archive.
- The 1891 grape directory with acreages is scanned sideways and its OCR is unusable.
- Polk 1908 directory and the 1915 and 1923 county booklets have no text files and were not mined.
- State Agricultural Society Transactions were not searched; Pacific Rural Press volumes 36, 59, 69, 70, 75–76 and 83–84 were unavailable.
- Munro-Fraser 1881, Barrows & Ingersoll 1893 and the Horticulture Board reports yielded nothing usable for Saratoga.
- Web: Wayback Machine index timed out; several city files are scans without text; the Miller-Melone National Register nomination, hmdb and Densho were not reachable.
- No results were found for Kosich, Mardesich, Pasetta, Maridon, Kirkorian, Mattson or for Japanese-American growers — a real gap for the 20th century.
- Brainard's Lincoln School sheet (Map 14) was not read in detail, and the "Vicinity of Saratoga" sheet was not re-read.

## Leads not made into entries

- **Map names without enough evidence**: Saratoga Farming Co. (80 acres), Echo Ranch, Boys Outing Farm, Grande Vue (Mrs. L. B. Sadler, 44), J. Carlson (20.18, 1890), Azule Springs (Ryland), "Merriam 35" on the Los Gatos road (possibly C. M. Merriam).
- **Grain farms in the Brainard text**: R. McCoy, Kindler, Randol, Kiley, Scully, Farrington, Lovell.
- **Pacific Rural Press one-line mentions**: C. Sadler, J. Shiner, W. H. Stewart, J. R. Johns, A. M. Van Pelt, Ellis Bros., Robert Ames, H. W. Postlethwaite, E. S. Williams, Coyle, Philip Theasby, J. Luther Bowers.
- **1899–1900 directory**: about 40 more "orchardist" or "vineyardist" names (leaves 574–578) with no second source.
- **Out of scope**: Cupertino-district places on atlas p. 96, and the far Los Gatos-side and Doyle/Williams Road farms.
