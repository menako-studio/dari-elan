---
name: dari elan
description: Elan Budikusumah's online photo exhibition. To be the link between humans and memories.
colors:
  paper: "#FFFDF4"
  paper-deep: "#F3EFE3"
  ink: "#1B1A17"
  muted: "#5C574E"
  rule: "#DDD6C6"
  pink: "#D36F83"
  pink-deep: "#A84A5E"
  photo-white: "#FFFFFF"
typography:
  display:
    fontFamily: "EB Garamond, Garamond Premiere Pro, Garamond, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "EB Garamond, Garamond Premiere Pro, Garamond, Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "EB Garamond, Garamond Premiere Pro, Garamond, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.25
  tagline:
    fontFamily: "EB Garamond, Garamond Premiere Pro, Garamond, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "EB Garamond, Garamond Premiere Pro, Garamond, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.005em"
  label-min:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.005em"
rounded:
  none: "0px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  row: "48px"
  row-md: "80px"
  section: "96px"
  section-md: "144px"
  container: "1600px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  text-link-hover:
    textColor: "{colors.pink-deep}"
  nav-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "80px"
  nav-header-over-photo:
    backgroundColor: "transparent"
    textColor: "{colors.photo-white}"
  story-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "32px"
  photo-mat:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.none}"
---

# Design System: dari elan

## Overview

**Creative North Star: "The Quiet Gallery"**

The site is a small exhibition Elan walks you through. The photograph fills the wall; everything else is a wall label set in plain words. Warm ivory paper, soft ink, hairline rules and square corners. Nostalgia Pink appears only where the brand stamps it: the lino brandmark, focus, selection, active underlines.

Pacing is slow on purpose. Photographs develop from soft to sharp once, the home wall crossfades every six seconds until the visitor starts reading the index, and the viewer shows one frame at a time. Navigation is words ("Index", "Back", "Next", "Story +", "Menu", "Close"), never glyph icons.

Readability is a hard floor, not a style choice: Garamond body at 19px/1.6, Inter labels never under 14px, sentence case, regular or medium weight only, and any text over a photograph sits on a scrim with a soft text shadow.

**Key Characteristics:**
- Full-bleed photograph as the first viewport; words sit on the wall edges.
- Two voices: Garamond for titles and Elan's words, Inter for wall labels and controls.
- Flat paper: no shadows, no cards, no rounded corners; hairline `rule` borders divide.
- Pink is a stamp, not a fill.
- One shared ease (`cubic-bezier(0.16, 1, 0.3, 1)`), 700ms crossfades.

## Colors

A warm paper-and-ink palette with one brand accent used sparingly.

### Primary
- **Nostalgia Pink** (#D36F83): the BIM brand color. Brandmark, text selection, underline decoration on active nav and primary text links. Never body text (contrast is too low on paper) and never a fill.
- **Pressed Rose** (#A84A5E): the readable pink. Hover text on links and controls, and the 2px focus outline.

### Neutral
- **Ivory Paper** (#FFFDF4): page, header, viewer and panel background.
- **Deep Paper** (#F3EFE3): the mat behind photographs while they load, print mats in Prints, the tinted About band (at 50%).
- **Soft Ink** (#1B1A17): all primary text, outline button borders, hero backdrop behind photos.
- **Warm Grey** (#5C574E): secondary text: captions, descriptions, counters, inactive filters.
- **Hairline** (#DDD6C6): 1px rules between rows, header and footer borders, panel borders.
- **Photo White** (#FFFFFF): text and wordmark over photographs only.

### Named Rules
**The Stamp Rule.** Pink marks; it never fills. Underline decorations, the brandmark, selection and focus are its whole territory.

## Typography

**Display Font:** EB Garamond (web stand-in for Garamond Premiere Pro), with Georgia, serif
**Label Font:** Inter, with system sans

**Character:** Garamond carries the voice of the photographer; Inter is the gallery's printed wall label. Neither shouts.

### Hierarchy
- **Display** (400, 2.75rem mobile / 4.5rem desktop, line-height 1): room titles (Commercial, Personal work, Prints).
- **Headline** (400, 2rem / 2.75rem, 1.15-1.2): section statements, footer line "Have a story you would like kept?".
- **Title** (400, 1.875rem / 2.25rem, ~1.25): work titles in room lists; viewer title 1.375rem at 500.
- **Tagline** (400 italic, 1.5rem / 1.75rem): "to be the link between humans and memories." Italic is reserved for the tagline.
- **Body** (400, 1.1875rem = 19px, 1.6): Elan's words, story panel; max width 32-36rem.
- **Label** (Inter 400/500, 0.9375rem default, 1rem for actions, 0.875rem floor, 1.45, +0.005em): nav, captions, filters, viewer controls, footer.

### Named Rules
**The Readable Wall Rule.** Body never below 19px Garamond at 1.6. Labels never below 14px Inter, always sentence case, never tracked caps. Weights stay at 400 or 500; no light or thin cuts.

## Layout

A 1600px max container with 20px gutters (32px from `md`). Rooms use a 12-column grid at `md`: titles span 6, intro text sits at columns 8-12 aligned to the bottom. Sections breathe at 96px (144px desktop) vertically; list rows at 48px (80px desktop) separated by hairline rules.

- **Home:** first section is 100svh (min 560px) full-bleed; index bottom-left, tagline and location bottom-right.
- **Commercial:** alternating 8/4 rows, image side flips on odd rows; images 3:2.
- **Personal:** a scattered wall (after Elan's own moodboard): prints hang uncropped at their own aspect ratio on a 12-column grid, two per row, from a repeating 8-slot pattern of column starts and drops (`WALL` in `PersonalProjectClient.tsx`); phones hang one per row drifting across 6 columns. Captions read `(01) Title` in Inter. A list view keeps the floating 288px preview print on `lg`.
- **Film:** the same quiet wall as a 2/4/5-column grid of vertical frames (landscape films span two); muted loops play on hover, a native `<dialog>` plays with sound.
- **Journal:** Read mode. Entries grouped by year (sticky year at `md`), Garamond titles, date and Elan's own excerpt; an entry page is a 36rem column of 19px Garamond with `white-space: pre-line` for his line breaks.
- **Prints:** 3-column grid. Each print sits in a passe-partout sized to the photograph (the same 20px / 32px border on all four sides, using its aspect ratio from Sanity), and every print hangs on a shared bottom line inside a 4:5 wall space on desktop.
- **Viewer:** full viewport, three rows: controls top, photo `object-contain` middle, caption bottom-left and counter bottom-right.

## Elevation & Depth

Flat. There are no box shadows anywhere; depth comes from photographs and hairline borders. The sticky header uses `paper` at 95% with a small backdrop blur. The only shadow is a text shadow, used solely for text sitting on a photograph.

### Shadow Vocabulary
- **Photo label shadow** (`text-shadow: 0 1px 14px rgba(0,0,0,0.5)`; header variant `0 1px 10px rgba(0,0,0,0.45)`): white text over photographs, always together with a scrim.

### Named Rules
**The Scrim Rule.** Text over a photograph always gets a black gradient scrim (top 45%, bottom up to 80%, left 35% on home) plus the soft text shadow. No exceptions for "bright enough" photos.

## Shapes

Square corners everywhere, enforced globally (`border-radius: 0 !important`) per the brand manual. Borders are 1px `rule` dividers or 1px `ink` outlines on buttons. Photographs are clipped to fixed aspect boxes (3:2 works, 1:1 portrait); prints are never cropped, their mat follows the photograph.

## Components

### Buttons
- **Shape:** square, 1px ink border (`rounded.none`).
- **Outline (primary action):** "Work with Elan", "Write to Elan", print inquiries. Inter label at 15-16px, padding 10px 20px to 12px 24px, ink border, transparent fill.
- **Hover:** fills ink, text turns paper. Over the home photo: white 70% border, hover fills white with ink text.
- **Text actions:** most actions are underlined text: `ink` with a `pink` underline decoration and 4px offset, hover to `pink-deep`. Secondary links use a `rule` underline.

### Filters (chips)
- Plain Inter text buttons with `aria-pressed`. Active: ink with pink underline. Inactive: `muted`, hover to ink.

### Navigation
- Inter 15px, wordmark left (28-32px tall), words right, "Work with Elan" outline button last.
- Home: fixed, transparent, white text over the photo; settles onto paper with a `rule` bottom border after the hero. Other rooms: sticky on paper.
- Active link: pink underline. Below 1024px (`lg`): "Menu" / "Close" word toggle opening a full-screen paper panel with 2rem Garamond links divided by rules, tagline and pink brandmark at the foot.

### Exhibition Wall (home)
Full-bleed photos stacked; only the active one shows. Crossfade 700ms on the gallery ease with a 1.03 to 1 settle. Auto-advances every 6s; pauses while the index is hovered or focused; never runs under reduced motion. Hovering or focusing an index entry swaps the wall. "Now showing" announced politely.

### Work Viewer
Single-frame dialog on paper. Words for every control: "Index" (close), "Back", "Next"; disabled controls fade to `muted` at 50%. Click left/right halves, swipe (>50px horizontal), or arrow keys. Next runs through a series' frames and into the next series. Caption bottom-left: Garamond 22px title, muted kind/client line, "Story +" / "Story –" toggle. Counter `n / total` bottom-right in tabular numbers. Story opens as a paper panel with a hairline border, 19px Garamond, ending in a "Write to Elan about this work" link.

### Photo
Every content photo uses the develop effect: from 10px blur to sharp over 1.1s, once. When a tiny blurred preview exists (`blurDataURL`: Sanity LQIP, or `lib/blur.ts` for local photos) the preview shows at once with clean edges and the photo sharpens from it on arrival; without one the photo also fades in from opacity 0. An inline script in the layout marks each photo as arrived on its `load` event, so the develop never waits for hydration. Sits on a `paper-deep` mat while loading. Contained photos pass `style={{ objectFit: "contain" }}` so the preview matches the photo's bounds.

### Quiet Wall (Personal, Film)
Prints and frames rest at `saturate(0.25) brightness(0.8)` so the room stays quiet. Hover or keyboard focus brings one to true colour and a 1.02 scale over 700ms on the gallery ease, its title to `pink-deep`, and the rest of the wall down to 55% opacity. Touch screens have no hover: the print crossing the middle band of the screen comes into colour (films also play, muted). A click lifts the print to 1.05 while the others fall to 15% over 260ms, then the viewer opens; reduced motion opens at once.

### Pagination (Commercial, Personal)
Rooms show 8 stories (Commercial) or 12 prints (Personal) a page. A hairline rule, then "Previous" left and "Next" right as underlined words, with page numbers between them in Inter; the current page is ink with a pink underline (`aria-current="page"`), the rest `muted`, gaps as "…" (first, last and the pages around the current one). Below `sm` the numbers give way to "Page 2 of 7". Each page is a real link (`?page=n`) pushed onto history, so Back walks back through pages; changing page scrolls to the top of the works. Wall numbering `(13)` continues across pages.

### Sound Control
Personal room only, bottom-right, paper 95% with a rule border. "Sound on" / "Sound off" words and the track name in muted. Nujabes, Luv (sic) pt5 (trimmed to start at 0:19) loops from entering the room; where the browser blocks sound it starts on the visitor's first click or key press. Turning it off holds for the visit.

### Intro Curtain
First visit per session: paper curtain with the pink brandmark and italic tagline. The mark fades in over 0.7s and out at 0.95-1.25s, before the paper lifts at 1.2s over 0.8s, so the tagline never overlaps the page's text. CSS-only, skipped under reduced motion and without JS.

## Do's and Don'ts

### Do:
- **Do** set body text in Garamond at 19px/1.6 and labels in Inter at 14px or more, sentence case.
- **Do** put every word over a photograph on a black gradient scrim plus `0 1px 14px rgba(0,0,0,0.5)` text shadow.
- **Do** use words for controls ("Index", "Back", "Next", "Close", "Story +").
- **Do** use `pink-deep` for hover text and focus; keep `pink` to underlines, selection and the brandmark.
- **Do** use the gallery ease `cubic-bezier(0.16, 1, 0.3, 1)` and 700ms for image crossfades; respect reduced motion.
- **Do** end every room with a plain way to write to Elan.
- **Do** keep the wordmark and brandmark at 25px height or more, uncropped and unstretched; ink, pink or white only.

### Don't:
- **Don't** round corners, add box shadows, or wrap work in cards.
- **Don't** use tracked uppercase micro-labels, eyebrows or kickers.
- **Don't** use light, thin or hairline font weights, or labels under 14px.
- **Don't** set body text or small labels in Nostalgia Pink.
- **Don't** use glyph icons where a word will do.
- **Don't** recolor, stretch, crop, rotate or add effects to the wordmark or brandmark.
- **Don't** invent clients, prices, testimonials or EXIF.
