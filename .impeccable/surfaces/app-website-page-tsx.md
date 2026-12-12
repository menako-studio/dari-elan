---
version: 1
slug: "app-website-page-tsx"
primary_target: "app/(website)/page.tsx"
related_targets: ["app/(website)/commercial/page.tsx","app/(website)/personal-project/page.tsx","app/(website)/about/page.tsx","app/(website)/shop/page.tsx"]
---

# Surface: darielan website (all public rooms)

Mode: Experience. Audience: prospective clients (brands, homes/hospitality, couples, portraits) arriving from Instagram/Behance. Job: feel how Elan sees, then reach him. Constraints: BIM brand (ivory, Nostalgia Pink, ink; Inter + Garamond; wordmark rules), readable type, no invented clients/prices/EXIF, shop is inquiry only, Sanity-driven with mock fallback.

## Direction contract

THESIS: The site is a quiet gallery Elan walks you through, after hideakihamada.com: the photograph fills the wall, the words are wall labels. It refuses the magazine card grid with eyebrows, tracked micro-caps and fake metadata the old build shipped.

OWN-WORLD: Warm ivory paper (#FFFDF4) and soft ink (#1B1A17); Nostalgia Pink only for the lino brandmark, focus, selection and the active state. Garamond (EB Garamond 400/500) carries titles and Elan's words at 18-20px body; Inter 400/500 at 14-15px sentence case carries wall labels and navigation. Square corners, hairline rules, no shadows, no cards, words instead of glyph icons ("Index", "Back", "Next", "Close").

STORY: Visitor lands in a full-bleed photograph, reads the index of works, hovers to preview each room, opens a work into a one-image-at-a-time viewer with a counter and Elan's story behind "Story +", and every room ends with a plain line to write to Elan.

FIRST VIEWPORT: Home: one photograph covering 100svh; white wordmark top-left, text nav top-right; index list bottom-left (title, kind, year, 15px), hovering crossfades the wall photo; tagline and location bottom-right. Primary action: the index entries (open the viewer) plus "Work with Elan" in nav.

FORM: Exhibition hall plus single-frame viewer (pinned by user: "hideakihamada.com ... kiblat", "kamu bebas me-replikasi hingga animasinya"). seed: none (pinned). Signature interaction: hover-to-crossfade index; viewer advances by click halves and arrow keys. Motion grammar: 700ms crossfades on an expo ease-out, first-visit brandmark curtain, images rise from 0.0 opacity only once.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
