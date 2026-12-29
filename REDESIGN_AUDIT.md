# Redesign audit (Phase 1)

Branch `redesign-editorial`, taken from `main` at `a803a24`. No design or copy has been changed. This file, `CONTENT_LEDGER.md`, `content-ledger.json`, `scripts/content-ledger.mjs` and the screenshots in `docs/redesign/baseline/` are the only additions.

## 1. Baseline

Screenshots at 1440, 1024 and 390 px for all four pages are in `docs/redesign/baseline/` (33 images: every first screen, each homepage gallery, the stat row, and two "instant" captures showing what a reader sees on arrival before the fade finishes).

| Page | Height at 1440 | Height at 390 | Sideways overflow |
|---|---|---|---|
| / | 55,357 px | 92,479 px | none |
| /story | one screen | one screen | none |
| /orchards | 38,437 px | 79,101 px | none |
| /library | 30,805 px | 113,123 px | none |

Lighthouse, local production build, headless Chromium with software graphics. Good for before/after comparison only, not as absolute scores.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|
| / | 87 | 100 | 96 | 100 | 3.0 s | 0 | 30 ms |
| /story | 81 | 100 | 96 | 100 | 0.9 s | 0 | 760 ms |
| /orchards | 80 | 100 | 96 | 100 | 2.0 s | 0 | 600 ms |
| /library | 96 | 100 | 96 | 100 | 2.1 s | 0 | 10 ms |

## 2. Your ten points, checked in the code

All ten are confirmed. Two need a small correction, noted in place.

1. **Cream, soft serif, one rose italic word.** Fonts: `src/app/layout.tsx:2-25` (Fraunces, Newsreader, DM Sans from Google). Palette: `src/app/globals.css:23-25` and the colour tokens above them. The rose italic phrase appears in ten headings: `Hero.tsx:62`, `Origins.tsx:106`, `Orchard.tsx:17`, `Timeline.tsx:34`, `People.tsx:17`, `Archive.tsx:19`, `Archive.tsx:247` (each film heading), `Footer.tsx:19`, `StoryPlayer.tsx:191`, `app/orchards/page.tsx:45`, `app/library/page.tsx:89`.
2. **Vector hero.** `Hero.tsx`, `HeroBranch.tsx`, `Petals.tsx`, called from `app/page.tsx:21`. Correction: the first photograph is not far down on desktop, it is on the second screen (1,402 px at 1440). On a phone it is at 2,561 px, the fourth screen.
3. **Letterspaced uppercase sans.** One class, `.label` (`globals.css:71-78`), used 84 times across 19 component and page files. The stacked gallery label is `GalleryHeading.tsx:23-25`.
4. **Centered quote under a flower, then four stats.** `Origins.tsx:69-82` and `Origins.tsx:86-97`.
5. **Animated counters show false dates.** `Counter.tsx`, used at `Origins.tsx:91`. Recorded frames for "The first festival": 1846, 1855, 1865, 1873, 1878, 1884, 1887, 1890, 1892, 1894 … 1899, then 1900. The other three count up from 4, 771 and 1,927. With JavaScript off the right figures show.
6. **Scroll reveals.** `Reveal.tsx`, 27 uses in 8 files, styles at `globals.css:105-145`. Measured: 423 text elements on the homepage are at opacity 0 on load, at every width. Correction in the site's favour: with JavaScript off nothing is hidden and all four pages read in full (9,319 words on the homepage).
7. **Six identical numbered pastel tiles.** `Orchard.tsx:28` (three-column grid), `:39` (tint), `:42` (01 to 06).
8. **Initials in a uniform grid.** `People.tsx:28` (grid), `:57` (initials function), `:90-93`. 21 entries, each the same size, though one has an 817-character biography and most have about 200.
9. **Pill, "or press ↓", grain, arrows.** Floating pill `KeyboardNav.tsx:104`; "or press ↓" `Hero.tsx:93`; grain `layout.tsx:68` with `globals.css:56-57`; arrows at `RollCall.tsx:71`, `Origins.tsx:113`, `Timeline.tsx:326`, `Timeline.tsx:331`, `Orchard.tsx:126`, `Footer.tsx:66`.
10. **Header at about 1025 px.** `Nav.tsx:108` switches to the full row at 1024 px, but the row needs 1280 px. Measured: from 1024 to 1087 px the site title wraps to three lines and its first line is cut off above the screen; from 1088 to 1279 px it sits on two lines; it fits from 1280 px.

## 3. What the list missed

11. **Fake paper.** The program is shown as a tilted stack of three sheets with drop shadows (`Archive.tsx:43-51`), and a photograph is tilted two degrees (`Origins.tsx:118`). Photographs carry deep soft shadows (`Origins.tsx:50`, `Today.tsx:46`, `Archive.tsx:51`, `FilmPlayer.tsx:11`).
12. **Pills everywhere.** Era links `Timeline.tsx:54`; registry filters `OrchardRegistry.tsx:78,163`; map chips `InteractiveMap.tsx:296`, `MapViewer.tsx:43,55`; buttons `Archive.tsx:129`, `Today.tsx:79`, `Footer.tsx:30`, `StoryPlayer.tsx:134,197,242`.
13. **Blossom ornaments.** A flower logo that rotates on hover (`Nav.tsx:89`), a flower above the quote (`Origins.tsx:71`), a ring of petals around each set of initials (`People.tsx`), a flower marker on every timeline year.
14. **Rose drop cap.** `Origins.tsx:31`.
15. **Scroll progress line and blurred glass header.** `Nav.tsx:79` and `Nav.tsx:201`.
16. **Pulsing ring on the film play button.** `FilmPlayer.tsx:36`.
17. **Parallax on three images** (`Origins.tsx:48,116`, `Today.tsx:44`) and petals on two more places than the hero (`Today.tsx:16`, `app/story/page.tsx:17`).
18. **Hover lift and `transition-all`.** `Archive.tsx:101`; `MiniTimeline.tsx:100,105,116`.
19. **The museum metaphor in the copy.** "Gallery I" to "VI", "Virtual Museum", "Enter the museum", "Back to the entrance", "on these walls", "Back to the museum".
20. **A three-column masonry wall** gives all 46 photographs about the same width (`Archive.tsx:208`), whether the scan is 600 px or 2,600 px.
21. **Tinted section bands** (the pink People section) used to separate galleries.
22. **Length on a phone.** The library is 113,123 px tall at 390 px and the homepage 92,479 px. The redesign should shorten by layout, not by cutting content.
23. **/story at 390 px:** the "The museum" link at top left sits on top of the branch and is hard to read.

## 4. Factual inconsistencies for you to resolve

I have changed none of these.

| # | Where | What conflicts |
|---|---|---|
| A | `origins.ts:39` stat "41 springs from the first festival to the last" · `timeline.ts` 42 entries, all marked held · `story.ts:50` and `StoryPlayer.tsx:194` "forty-two" · `wanted.ts` "forty-two years", "the other thirty-nine" | 1900 to 1941 inclusive is 42 springs. 41 is the difference between the years. |
| B | `origins.ts:41` "20,000 visitors in the busiest year, by the Historical Foundation's account" | The timeline itself reports larger figures: 1915 "last year 25,000 people attended"; 1921 headline "Floral trees charm 50,000" (the entry explains this counted the whole valley, with about 15,000 at the amphitheater); 1908 papers estimated 15,000, which Williams called "doubtless excessive". |
| C | `Timeline.tsx:41-45` intro: "Years marked *records wanted* are open invitations" | No year is marked that way. All 42 have status "held", so the marker never appears. |
| D | `timeline.ts:188-196` 1907, status "held" | The entry says the storm "washed Saratoga's Eighth Annual Blossom Festival to shreds" and that "more than a score of guests came anyway". Held, attempted, or washed out? It also bears on A, and on `origins.ts:15` "with rare interruptions", since the timeline records no interruption at all. |
| E | `timeline.ts` 1937, status "held" | Rests on the woodcut alone; the entry says no program or report has turned up. (Raised before, still open.) |
| F | Ordinals in the timeline | 1914 fifteenth, 1916 seventeenth, 1917 "seventeenth annual" by the Tribune's count, 1921 "21st Annual", 1922 twenty-second, 1923 "twenty-fourth annual" (no twenty-third), 1924 Silver Jubilee, 1940 41st. The period sources disagree with each other; the site quotes some and states others plainly. Worth one sentence saying the numbering was never consistent. |
| G | `wanted.ts` "The festival printed a program every spring for forty-two years" | Nothing on the site supports a program every year. We hold three and know of two more. |
| H | `app/orchards/page.tsx:54` "10 maps and aerials" · `:62` "20 old maps" | Both are right (10 sheets to browse, 20 overlays) but they read as a contradiction eleven lines apart. |
| I | `origins.ts:14` "Glen Una Ranch, then called the world's largest prune orchard" | Unsourced on the site. (Raised before, still open.) |
| J | `Hero.tsx:74` and `story.ts:50` | "invited the world" twice, plus `origins.ts:15`, three times in all. Copy, not fact; listed because you asked. |

## 5. Image inventory

46 photographs, 3 programs (16 page scans), 3 films, 10 map sheets, 6 present-day photographs. Sizes are the web copies in `public/archive`.

**Can run full width (2,400 px or more):** `phelan-1913` and `foothills-1913` (Andrew P. Hill, California State Library), `orchard-road`, `panorama-1919` (2,600 × 557, E. R. Freeman).

**Can run wide, to about 1,200 px on screen (1,600 to 2,000 px):** the five 1934 Examiner photographs (Bancroft Library), six 1912 Overland Monthly plates, three 1917 News Letter plates, `chorus-1920`, `tree-1921`, `college-1924`, `queen-1924`, `hertz-towner-1926`, `children-1916`, two 1921 Ford film frames, `candy-kids-1917`, `auto-party-1917`.

**Text column only (1,000 to 1,500 px):** `poster` (1,200 × 807), `birdseye` (1,150 × 815), `children`, `burros`, `orchards-1925`.

**Small, inset only (under 1,000 px):** `wagons`, `interurban`, `float-1914`, `crowd-1919`, `chorus-1919`, `postcard`, `woodcut-1937`, the 1931 film frames, the Oddball frames.

**Programs:** 1902 (2 pages), 1912 (10), 1913 (4), each 1,236 × 1,600 or the reverse. Large enough to read in the column and to open full size.

**Rights and credit flags**

- `float-1914`, `candy-kids-1917`, `auto-party-1917`: dealer's scans, shown with watermark.
- `woodcut-1937`: courtesy of The Annex Galleries; permission not yet confirmed.
- `orchard-road`: "Catalogue details to be confirmed".
- The Oddball Films reel: the library's preview copy with its number on screen.
- `poster`: credited to "collection of the museum's organizers", undated.
- The six Heritage Orchard photographs by Somesh Kumar: taken from Google; permission not recorded.
- `children`: Saratoga History Museum, as reproduced by Arcadia (2009).

**Two limits that shape Phase 2**

- The two images that say "Blossom Festival" on their face, the inscribed bird's-eye view and the colour poster, are both too small to open the page at full width. The full-width candidates are the 1913 Hill photographs and the 1919 panorama. A larger scan of the bird's-eye view from the California Historical Society (CHS-45523) would fix this.
- There is no portrait of Edwin Sidney Williams in the archive, nor of anyone else in the People list except Hertz and Towner (1926) and Shirley Johnstone (1934). "Portraits only where genuine ones exist" therefore means almost no portraits, unless we find some.

## 6. Two directions

### A. The programme

**Concept.** The 1912 and 1913 programs are the festival's own printed voice, and they share a format: one green ink on plain stock, a ruled frame, a title in capitals and small capitals, a dateline ("Saratoga, California ❧ Saturday, March 23, 1912"), and a single orchard photograph across the sheet. The site becomes a longer edition of that sheet: a book printed in one ink, with photographs dropped in at their own tone.

**Typefaces.** Libre Caslon Text for reading and Libre Caslon Display for titles (one family, SIL Open Font License, self-hosted). The program titles are a Caslon-style old-face roman, and Caslon has true small capitals and old-style figures for years and prices. Second family, used only for map controls, filters and the registry table: Libre Franklin (also OFL), a revival of the plain American gothic the programs use for officers' names. I will set specimens beside the scans before committing.

**Palette, sampled from the scans.** Ink green from the 1912 cover lettering (samples around `#5a7a58`; to be darkened to the solid stroke colour for AA contrast). Paper from the unfaded part of the 1913 sheet (`#fbf3e6`), lightened toward white so it is paper and not "cream". Text in near-black. Green is the only colour and appears in titles, rules and links. No rose.

**One distinctive detail.** Every timeline year opens with the program's own dateline: ordinal in small capitals, a rule, then place and date in italic, exactly as the 1912 cover sets it. Years with nothing but a date are that one line and nothing more.

### B. The paper and the poster

**Concept.** Most of what we know comes from newspapers, and the timeline's titles are already real headlines: "Floral trees charm 50,000", "Washed to shreds", "Another Blossom Festival". The site is set like a careful newspaper file: white page, black ink, headline, dateline, column, clipping beside it. The colour poster supplies the one moment of colour, at full strength at the top, and its black band becomes the masthead.

**Typefaces.** Libre Franklin for headlines in sentence case, as the papers set them (Franklin Gothic dates from 1902). Old Standard TT for text: it is drawn from the "modern" romans that The Pacific and the Overland Monthly were set in. Both OFL, self-hosted. Risk: Old Standard is light and small on the body at 18 px; if it does not hold up on a phone I would propose a sturdier text face before going further.

**Palette, sampled from the poster.** Black from the lower band (`#1b1416`), white page, and the poster's sky blue (`#59a9b6`) as the single accent, used for rules and the masthead lettering, never for body text because it does not meet contrast on white.

**One distinctive detail.** Each claim sits beside its clipping. On wide screens the saved passage is the sidenote, as a small image of the actual column, one click from the full page. On a phone it folds under the paragraph.

### Which I would choose

A. It comes from objects only this festival has, it gives the long timeline a natural rhythm (a dateline per year), and it suits the quiet, book-like result you describe. B is livelier and makes the sources more visible, but a white page with a gothic headline is closer to something any town's site could wear, and it depends on a text face I am less sure of.
