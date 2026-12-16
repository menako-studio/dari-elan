# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Prospective clients of Elan Budikusumah: brands, property and hospitality owners, couples and people commissioning portraits. They arrive from Instagram or a referral, want to feel how Elan sees before they talk money, and leave by contacting him about a project.

## Product Purpose

darielan is Elan's online photo exhibition. Visiting it should feel like walking slowly through a quiet gallery: the photographs lead, the interface recedes. Success is a visitor who stays with the work, understands Elan's way of seeing, and reaches out (email, Instagram, or a print inquiry).

## Positioning

A photographer's own room, not a stock portfolio grid: quiet, warm, unhurried images of people, homes and light, told as small stories with Elan's own words. Brand tagline: "to be the link between humans and memories."

## Operating Context

- Content is edited by Elan in the embedded Sanity Studio at `/studio` (commercial projects, personal projects, products). Pages fall back to local mock data when Sanity is empty.
- Ambient music (Nujabes, Luv (sic) pt5 from 0:19) plays on the personal-project room only, starting on entry or on the first click where the browser blocks sound.

## Capabilities and Constraints

- Next.js 16 App Router, Tailwind v4, Framer Motion, Sanity.
- Shop is an inquiry catalogue, not a store: no cart, no checkout. Each edition leads to an email inquiry.
- Location: Denpasar, Bali, Indonesia. Contact: elanobrokoli@gmail.com, Instagram @elanbudikusumah, Behance, LinkedIn.
- Undecided: real print prices, real client names, real EXIF per photo. These come from Sanity only.

## Brand Commitments

- dari elan Brand Identity Manual: `public/brand_guideline/darielan_BIM.pdf`.
- Primary wordmark (cursive "dari elan") and brandmark (botanical lino stamp) in `components/BrandLogo.tsx`, `components/Brandmark.tsx`, `public/images/darielan-*.svg`. Do not crop, stretch, rotate, recolor or stylize. Min height 25px. Placement lower-left or lower-right of imagery.
- Colors: warm ivory background, Nostalgia Pink (#D36F83), black ink.
- Typography: Inter regular and Garamond Premiere Pro (EB Garamond as web stand-in).
- Text must be comfortably readable; no hairline-thin or tiny decorative type.

## Evidence on Hand

- Photographs: `public/images/*.jpg` (Tisa Granicia, Between the Takes, I O R, Lena Beigel 1 & 2, Silas House, Just Play, slowly), portrait `elan.jpeg` (276px, small).
- Elan's own writing on the existing pages (Tisa Granicia, Between the Takes, I O R, Lena Beigel, manifesto quote).
- No real client list, testimonials, press, prices or EXIF. Do not fabricate them.

## Product Principles

1. The photograph is the exhibit; everything else is a wall label.
2. Slow is the point: pacing, space and sequence carry the story.
3. Words are Elan's: short, introspective, readable.
4. Every room ends with a quiet way to reach Elan.
5. Show only what is true.

## Accessibility & Inclusion

Body text at least 16px, labels at least 12px, WCAG AA contrast on ivory, keyboard-operable viewer, reduced-motion respected.
