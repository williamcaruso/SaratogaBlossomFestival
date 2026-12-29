# Redesign, Phase 2: the homepage in the programme edition

Branch `redesign-editorial`. The homepage is rebuilt; /story, /orchards and /library have only inherited the new colours and typefaces and are not yet designed (Phase 3). Screenshots at 1440, 1024 and 390 px are in `docs/redesign/phase2/` (16 views at each size); the "before" set is in `docs/redesign/baseline/`.

## What changed

- **Type.** Libre Caslon Text and Libre Caslon Display, with Libre Franklin only for the strip of years and small working labels. All three are under the SIL Open Font License (licence files checked in the Google Fonts repository) and are served from this site, not from Google. Fraunces, Newsreader and DM Sans are gone.
- **Colour.** One ink, sampled from the lettering on the 1912 program cover (`#44553a`), on a near-white stock. No rose, no cream, no tinted bands, no gradients.
- **Opening.** The name set in capitals and small capitals as the 1912 cover sets it, a dateline, Andrew P. Hill's 1913 photograph of the foothills in bloom with its full caption, one sentence and three links.
- **The page grid.** One CSS grid with named lines (`full`, `wide`, `margin`, `text`, `note`). Text runs in a 40rem column; years sit in the left margin; sources sit in the right margin on wide screens and under the paragraph on small ones.
- **Timeline.** Every year opens with a dateline (ordinal in small capitals, then the date in italic). Years with little on record are set as two or three lines. A strip of all 42 years stays under the header for jumping.
- **Origins.** The quote is a plain blockquote, the four counters are a static table, and the 1902 order of the day is set inside a ruled frame beside the printed original.
- **Blossoms.** One table of six trees with the bloom calendar in the margin. Flowers are drawn finished and open only when selected.
- **People.** Williams at length; the other twenty as an index. No initials.
- **Collection.** Each program at reading size beside its label. Photographs in three sizes according to the pixels we hold, never enlarged. Films on the page, not in a dark band.
- **Removed.** Petals, counters, scroll fades, parallax, grain, the floating arrow pill, "or press ↓", the pause-motion button, the tilted paper stack, drop shadows, the sepia tint on photographs, pill buttons, arrows on links, the drop cap, the flower ornaments, the progress line, and the "Gallery I to VI" labels. The arrow keys still step through the page.

## Checks run

| Check | Result |
|---|---|
| Type check, lint, production build | pass |
| Every homepage entry in the content ledger present in the new page | all present (the four not found are a status flag, two notes that are now a sentence, and the email subject line) |
| All 300 quotations | present, verbatim |
| Anchors: #y1900 to #y1941, #program-1902/1912/1913, #era-*, #film-*, #wanted | all present, no dead in-page links, no duplicate ids |
| Heading order | no skipped levels |
| Sideways overflow, 320 to 1920 px | none |
| Header at 1024 and 1025 px | one line, 57 px |
| axe, 1440 and 390 px | 0 violations |
| JavaScript off | all text visible, 10,058 words |
| Text hidden on load | 0 elements (was 423) |

Not yet done: Lighthouse comparison, a click-through of every viewer and film, and tests on a real phone. These belong to Phase 3.

## Copy, before and after

Body entries, quotations, captions, credits and the disclaimer are unchanged. These are the framing lines that were rewritten.

| Where | Before | After |
|---|---|---|
| Page title | The Saratoga Blossom Festival: A Virtual Museum | The Saratoga Blossom Festival, 1900 to 1941 |
| Header | Saratoga Blossom Festival · Virtual Museum | Saratoga Blossom Festival |
| Header links | ORIGINS, BLOSSOMS, TIMELINE, PEOPLE, ARCHIVE, TODAY, MAP, LIBRARY, PAUSE MOTION | Origins, Blossoms, Year by year, People, Collection, Today, Story, Orchard map, Sources |
| Opening label | A free virtual museum · Saratoga, California | Saratoga, California · 1900 to 1941 |
| Opening sentence | Each spring, beginning in 1900, a foothill village invited the world to walk among its orchards in bloom. This is the story of that festival: who made it, what it looked like, and what remains. | Each spring when its orchards bloomed, the village of Saratoga set a day and asked the Bay cities down to see them. This is the record of that festival: its programs, photographs and films, and what the newspapers said, year by year. |
| Opening links | Watch the story · 5 min / Enter the museum · or press ↓ | How it began, in 1900 / The collection: programs, photographs and films / The story told aloud, with pictures (about five minutes) |
| Origins label | Gallery I · Inception | (removed) |
| Stat row | Four animated counters | A table with the same four figures and labels |
| 1902 day, label and heading | From the 1902 program / A festival day, *hour by hour* | One festival day, from its program / Order of the Day. Third Annual Blossom Festival, Tuesday, April 8, 1902 |
| 1902 day, link | Read the original program → | The printed original: the inside of the 1902 program, with the same order of the day among the merchants' advertisements. See the whole program. |
| Blossoms heading | Gallery II · The orchard in bloom / Six trees, *one long spring* | What was in bloom, and when |
| Blossoms intro | The festival had no fixed date. It was held when the orchards said so, and they spoke in sequence, one species after another, from the first almond in February to the last pear in April. Click any sprig to watch it open. | The festival had no fixed date. Each year it was set by the state of the bloom, which moved through the valley from the first almond in February to the last pear in April. / Six kinds of tree, in the order they flower. Select a drawing to watch the flower open. |
| Bloom calendar label | Bloom calendar · Typical year | In bloom: (the period, beside each bar) |
| Link to the map | See the orchards on the map, and the families who grew them → | The orchard map shows who grew what, and where. |
| Timeline heading | Gallery III · Year by year / Every festival, *1900–1941* | Year by year, 1900 to 1941 |
| Timeline intro | One entry for every spring. Where the record is rich, we tell the story; where it is thin, we say so. If you hold a program, a clipping or a family photograph, it belongs here. | One entry for each spring. Where the record is rich the entry runs long; where it is thin it says so. / 42 springs, 41 festivals held. If you hold a program, a clipping or a family photograph from any of them, it belongs here. |
| Timeline, per entry | Who ran it / Source / Read the 1912 program → / Watch the film → | (roles join the table of facts) / Sources. / Read the 1912 program / Watch the film |
| People heading | Gallery IV · Cast of characters / The people *behind the bloom* | The people who ran it |
| People intro | A minister with a nickname, a senator with a villa, a hall-keeper, a schoolteacher, a Welsh tenor and, behind them, most of the village. The festival was never one person's work. | A minister, a senator, the keeper of the village hall, a schoolteacher, a Welsh tenor and, in the printed committee lists, most of the village. |
| Roll call | Roll call · From the printed programs / It took a village, and the programs list it, name by name. / Transcribed from the originals in the archive. Spellings follow the printed page, including its inconsistencies. Is your family here? | The committee rolls / 276 names from the three programs we hold, transcribed as printed. Spellings follow the page, including its inconsistencies. Is your family here? |
| Roll call link | See the original pages → | See the printed pages |
| Collection heading | Gallery V · The archive / Paper, silver *& celluloid* | The collection |
| Collection intro | Three original programs, the photographs and three reels of film. Open anything to look closely. The programs can be read page by page. | Three printed programs, 46 photographs and three films. Select anything to see it larger. The programs can be read page by page. |
| Program label | Read all 10 pages | 10 pages. Select one to read it. |
| Call for records | Wanted for the archive / Send us a record → / or write to … | (added) We hold the programs of 1902, 1912 and 1913. Copies of 1901 and 1918 are catalogued on Calisphere. For the other 37 springs we have none. / Write to archive@… The subject line is filled in for you. |
| Program table legend | In the archive / Known in a library / Wanted | Filled: in the collection. Outlined: known in a library. Plain: wanted. |
| Photographs label | Photographs · 46 plates | Photographs / 46 plates, each shown no larger than the copy we hold allows. The full caption is in the viewer. |
| Films | The screening room · 3 reels / Reel 1 / 1921, *from blossom to prune* / March 1931, *in motion* / The 1920s, *faces in the crowd* | Films / each film under its catalogue title, e.g. "Journeys Through the Valley of Heart's Delight, 1921 (excerpt)" |
| Today label | Gallery VI · Today | (removed; the heading "The orchard is still here" is unchanged) |
| Today button | Visit the Heritage Orchard · City of Saratoga ↗ | Visiting the Heritage Orchard: the City of Saratoga's page |
| Today links heading | Visit, read, take part | Places to visit and things to read |
| Footer heading | This museum is *unfinished*, on purpose. | What is still missing |
| Footer text | …we would love to add it, with credit, so the next visitor finds a fuller picture than you did. | …we would like to add it, with credit, so the next reader finds more than you did. |
| Footer button | Share a record → | Write to archive@… |
| Footer link | Back to the entrance ↑ | Back to the top |

Three phrases you flagged remain because they are inside body entries, which I left alone: "Saratoga set a date by the bloom and invited the world" (origins essay), the same phrase in the /story narration, and "It began as a thank-you for rain". Say if you want those edited too.
