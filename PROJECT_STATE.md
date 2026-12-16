# PROJECT_STATE.md

## 1. Summary
- **Purpose**: darielan.com, the portfolio of Elan Budikusumah, photographer and visual storyteller based in Denpasar, Bali. The site should feel like walking through a photo exhibition: the photographs lead, the interface recedes. Primary audience: prospective clients (CTA: write to elanobrokoli@gmail.com).
- **Tagline**: *"to be the link between humans and memories."*
- **Product truth**: see `PRODUCT.md`. Direction contract: `.impeccable/surfaces/app-website-page-tsx.md`. Design system: `DESIGN.md` (when present).
- **References**: hideakihamada.com (structure and viewer), thelocalproject.com.au (mood), nevertoosmall.com (simplicity), `public/brand_guideline/darielan_BIM.pdf` (brand).

## 2. Stack
- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS v4 via `@tailwindcss/postcss`; tokens live in `app/globals.css` under `@theme` (there is no `tailwind.config.ts`)
- `next/font`: Inter (labels, UI) and EB Garamond (body, headings)
- Framer Motion (viewer crossfade), `@radix-ui/react-dialog` (viewer)
- Sanity (`next-sanity`), embedded Studio at `/studio`. When Sanity is empty or unreachable, `lib/mockData.ts` is used.

## 3. Structure
- `app/(website)/layout.tsx`: fonts, metadata, Person JSON-LD, first-visit intro curtain (CSS only, once per session), skip link, `Navigation`, footer, `AmbientAudioPlayer`.
- `app/(website)/page.tsx` + `HomeClient.tsx`: full-bleed exhibition entrance. Works list bottom-left; hover/focus crossfades the background; auto-advances every 6s (paused on hover/focus and for reduced motion).
- `app/(website)/commercial/`: editorial rows (photo, title, label, first paragraph, inquiry link).
- `app/(website)/personal-project/`: category filter from data, scattered Wall / List (`?view=list`), quiet-wall hover/click.
- `app/(website)/film/`: short films from `lib/films.ts` (files in `public/films`), quiet wall + `<dialog>` player.
- `app/(website)/journal/`: Elan's WordPress posts from `lib/journal.json` (snapshot), index by year + entry pages.
- `app/(website)/about/page.tsx`: hero, approach, portrait, contact.
- `app/(website)/shop/page.tsx`: "Prints", an inquiry catalogue (no cart). Each print links to email, or to a store URL if set in Sanity. Optional `format` (Print / Postcard / Framed print) shows under the title.
- `components/WorkViewer.tsx`: single-frame viewer opened with `?work=<slug>` (Index / Back / Next, arrow keys, caption bottom-left, "Story +", counter "1 / N").
- `components/Photo.tsx`: `next/image` wrapper with the "develop" fade-in.
- `components/Navigation.tsx`, `BrandLogo.tsx`, `Brandmark.tsx` (a CSS mask over `public/images/brandmark-mask.svg`, traced 1:1 from `darielan-brandmark-pink.svg`), `AmbientAudioPlayer.tsx` (only on `/personal-project`; Nujabes loop, starts on entry or first gesture).
- `lib/works.ts`: types, `ROOM_PATH`, `CONTACT_EMAIL`, `labelOf()`, `inquiryHref()`. Client-safe: no data in it. `lib/data.ts`: Sanity fetch with mock/Behance fallback (server pages only). `components/Pagination.tsx`: `?page=n` links for Commercial and Personal.
- `sanity/`: schemas (`commercialProject`, `personalProject`, `product`), GROQ queries.

## 4. Content rules
- No invented claims. Client names, prices and camera details appear only when filled in Sanity.
- The `category` field on both project types drives labels and the personal-work filter. Deploy the schema/Studio after changes.
- Copy written during the redesign (room intros, About approach, home/footer lines) is a draft in Elan's voice and needs his review.

## 5. Design rules (short form; DESIGN.md is the full version)
- Colors: paper `#FFFDF4`, ink `#1B1A17`, muted `#5C574E`, rule `#DDD6C6`, pink `#D36F83`, pink-deep `#A84A5E` (text-safe pink).
- Type: body Garamond 19px / 1.6. Labels Inter 14px+, sentence case, normal tracking. No thin weights, no 10–11px tracked caps.
- Square corners everywhere. Hairline rules, no shadows.
- Text over photos always sits on a scrim and has a soft text-shadow.
- Brand assets: no recolor, stretch, crop or effects; min height 25px; place the wordmark lower-left/right on imagery.
- Always `next/image` with `sizes`; `priority` only for the first hero frame.
- Respect `prefers-reduced-motion` (no auto-advance, no crossfade scale, no intro curtain).

## 6. Open items
- Next version: a CMS for everything (journal, films and Behance-sourced works are static snapshots in `lib/` today).
- Add real projects from Behance (Spaces of Belonging, What It Felt Like, Being Seen, Alone in a Crowd, Time To Be, The Spirit of the Game, Cikendi 05, Ordinary Beauty, Belonging, Sokhi) through Sanity.
- Elan to review the drafted copy.
