# dari elan

Portfolio of Elan Budikusumah, photographer and visual storyteller in Bali. Built to feel like a photo exhibition: full-bleed entrance, single-frame viewer, quiet rooms for commercial and personal work, and a prints catalogue by inquiry.

> *"to be the link between humans and memories."*

## Stack
Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, Radix Dialog, Sanity (embedded Studio at `/studio`).

## Run
```bash
npm install
npm run dev
```

## Check before shipping
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Content
Projects and prints come from Sanity. While the dataset is empty, the site shows the sample works in `lib/mockData.ts`. Only fill client names, prices and other claims in Sanity when they are real.

## Docs
- `PRODUCT.md`: who the site is for and what it must do
- `PROJECT_STATE.md`: structure and working rules
- `DESIGN.md`: design system (colors, type, components)
- `public/brand_guideline/darielan_BIM.pdf`: brand identity manual
