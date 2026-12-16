# dari elan

Portfolio of Elan Budikusumah, photographer and visual storyteller in Denpasar, Bali. Built to feel like a photo exhibition: a full-bleed entrance, a single-frame viewer, and quiet rooms for commercial work, personal work, film and a journal, plus a prints catalogue by inquiry.

> *"to be the link between humans and memories."*

## Rooms

| Route | What it is |
| --- | --- |
| `/` | Full-bleed entrance with an index of works |
| `/commercial` | Editorial rows, 8 stories a page |
| `/personal-project` | Scattered wall of prints (or a list), 12 a page, with the room sound |
| `/film` | Short films on a quiet wall, played in a dialog |
| `/journal` | Elan's WordPress posts, by year, one page per entry |
| `/about` | Who Elan is, and the nine petals of the mark |
| `/shop` | Prints: a catalogue by inquiry, no cart |
| `/studio` | Embedded Sanity Studio |

Pages of Commercial and Personal are real links (`?page=2`), so Back works and pages can be shared. A work opens in the viewer with `?work=<slug>`.

## Stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Radix Dialog, Sanity (`next-sanity`). Fonts: EB Garamond and Inter.

## Run
```bash
npm install
npm run dev
```
Open <http://localhost:3000>. To see production speed, `npm run build && npm start`.

### Environment
All optional. The defaults point at the project's Sanity dataset.

| Variable | Default |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `b52q1nyq` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-01-01` |

## Check before shipping
```bash
npm run lint
npx tsc --noEmit
npm run build
```
Also look at the rooms at 375, 768, 1024 and 1440px wide.

## Content
Where the content lives today:

- **Commercial and Personal**: Sanity first. While the dataset is empty, the site shows 80 projects (868 photos) imported from Elan's Behance, kept in `lib/behance.json` and sorted into rooms and categories in `lib/behanceWorks.ts`. Photos are in `public/images/works/`, resized to 1600px.
- **Film**: `lib/films.ts`, with files in `public/films/` (540p MP4 and poster each).
- **Journal**: `lib/journal.json`, a snapshot of 133 posts from elanbudikusumah.wordpress.com. Wording is Elan's own.
- **Prints**: Sanity, with the sample prints in `lib/mockData.ts` until then. An optional *Format* (Print, Postcard, Framed print) shows under the title.
- **Sound**: `public/musics/nujabes-luv-sic-pt5.mp3` plays in the Personal room only (from 0:19, starts on entering or on the first click).

Film, Journal and the Behance import are static snapshots. Moving them into Sanity is the next version's CMS work. Fill client names, prices and other claims in Sanity only when they are real. Copy on About and the room intros is a draft for Elan to review.

## Speed notes
- Data fetching lives in `lib/data.ts` (server only). `lib/works.ts` holds only types and helpers, so client components never pull the Behance snapshot or the Sanity client into the browser bundle.
- The photo viewer is loaded after a room hydrates, and the brandmark is a cached SVG mask rather than inline paths.
- Hero images use `preload` with `fetchPriority`; `priority` is deprecated in Next 16.

## Docs
- `PRODUCT.md`: who the site is for and what it must do
- `PROJECT_STATE.md`: structure and working rules
- `DESIGN.md`: design system (colors, type, components, the quiet wall, pagination)
- `public/brand_guideline/darielan_BIM.pdf`: brand identity manual
