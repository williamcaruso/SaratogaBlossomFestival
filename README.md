# The Saratoga Blossom Festival — A Virtual Museum

A free, single-page virtual museum of the Saratoga Blossom Festival (1900–1941)
and the orchards that inspired it.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Built with Next.js (App Router), Tailwind CSS and Motion.

## Editing the museum

All words and facts live in `src/content/` — no component code needs to change.

| File | What it holds |
| --- | --- |
| `timeline.ts` | One entry per year, 1900–1941. Add a year to `KNOWN`; years without an entry show as "Records wanted". |
| `people.ts` | The cast of characters. |
| `rolls.ts` | Committee rolls transcribed from the 1902, 1912 and 1913 programs. |
| `origins.ts` | The founding story, headline numbers, and the 1902 "hour by hour". |
| `blossoms.ts` | The six orchard species and their bloom windows. |
| `archive.ts` | Photographs, program pages and the 1931 film, with captions and credits. |
| `today.ts` | The present day, outbound links, and footer credits. |
| `site.ts` | Site settings. Set `contactEmail` to show a "Share a record" button. |

Every historical claim should carry a `sources` entry. Where the record is
uncertain the text says so; please keep it that way.

## Assets

- `assets/` — the original source files (scans, photos, film), named for preservation. Not served. See `assets/INVENTORY.md`.
- `public/archive/` — web-ready copies: `photos/`, `programs/` (one JPEG per
  page of the program PDF) and `film/`.

## The blossoms

`src/components/Blossom.tsx` draws every flower as parametric SVG (petal shape,
colors, stamens per species). Petals open with CSS animations when an ancestor
has `data-in="true"`; `Reveal` sets that on scroll. Animations are disabled for
visitors who prefer reduced motion.
# SaratogaBlossomFestival
# SaratogaBlossomFestival
