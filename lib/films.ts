// Short films from Elan's "Porto Video" folder, re-encoded for the web (540p H.264, public/films/<slug>.mp4 + .jpg poster).
// shortcut: files live in public/ (74 MB); move them to Sanity files or Vimeo when the CMS round lands.
export interface Film {
  slug: string;
  title: string;
  kind: string;
  /** Width / height. */
  ratio: number;
}

const V = 9 / 16;

export const FILMS: Film[] = [
  { slug: "chega-hilton-wedding", title: "Chega at Hilton", kind: "Music", ratio: V },
  { slug: "gala-kala-mey", title: "Gala Kala, Mey", kind: "Campaign", ratio: 16 / 9 },
  { slug: "tisa-granicia-icad", title: "Tisa Granicia at ICAD", kind: "Exhibition", ratio: V },
  { slug: "a-day-with-kresnan", title: "A Day with Kresnan", kind: "Food and drink", ratio: V },
  { slug: "nbj-azalia-hall-recap", title: "NBJ at Azalia Hall", kind: "Music", ratio: V },
  { slug: "something-good", title: "Something Good", kind: "Campaign", ratio: V },
  { slug: "inner-circle-beyond-the-game", title: "Inner Circle, Beyond the Game", kind: "Event", ratio: V },
  { slug: "puri-sembada-icad", title: "Puri & Sembada at ICAD", kind: "Exhibition", ratio: V },
  { slug: "chega-imah-seniman-pagi", title: "Chega at Imah Seniman", kind: "Music", ratio: V },
  { slug: "studio-profile", title: "Studio profile", kind: "Profile", ratio: V },
  { slug: "day-1", title: "Day 1", kind: "Campaign", ratio: V },
  { slug: "puppy-therapy-bali", title: "Puppy Therapy Bali", kind: "Event", ratio: V },
  { slug: "chega-wangirupa-studio", title: "Chega at Wangirupa Studio", kind: "Music", ratio: V },
  { slug: "momentum-padel-club", title: "Momentum Padel Club", kind: "Edit", ratio: V },
  { slug: "daily", title: "Daily", kind: "Personal", ratio: V },
  { slug: "trip", title: "Trip", kind: "Personal", ratio: V },
];
