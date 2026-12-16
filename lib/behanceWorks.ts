// Works imported from Elan's Behance (behance.net/elanobrokoli): photos in public/images/works/<slug>/,
// project data in lib/behance.json. Room and kind are a first sort for Elan to check.
// shortcut: static snapshot, replace with Sanity documents when the CMS round lands.
import projects from "@/lib/behance.json";
import type { Room, Work } from "@/lib/works";

interface Project {
  slug: string;
  title: string;
  year: number | null;
  description: string | null;
  blur: string;
  images: { src: string; w: number; h: number }[];
}

// Commissioned work, by kind. Everything not listed hangs in Personal.
const COMMERCIAL: Record<string, string> = {
  "spaces-of-belonging": "Home",
  "what-it-felt-like": "Couple",
  "tisa-granicia": "Profile",
  "the-spirit-of-the-game": "Sport",
  "cikendi-05": "Place",
  "between-the-takes": "Documentary, music video",
  belonging: "Wedding",
  sokhi: "Brand",
  "lena-beigel": "Ceramics, Bali",
  soulm: "Music",
  vegetare: "Exhibition",
  "a-taste-of-comfort": "Food",
  "puppy-theraphy": "Event",
  "light-on-flavor": "Food",
  "silas-house": "Architecture, Bandung",
  "edge-of-the-city": "Architecture",
  "surface-depth": "Architecture",
  "design-city-trilogy": "Design",
  closer: "Fashion",
  "love-in-daily-9": "Couple",
  "love-in-daily-8": "Couple",
  "wedding-day-1": "Wedding",
  "family-portrait-4": "Family",
  "family-portrait-3": "Family",
  "love-in-daily-7": "Couple",
  "family-potrait-2": "Family",
  coffee: "Food",
  "love-in-daily-6": "Couple",
  "y-o-l-o-juice-bar": "Food",
  "love-in-daily-3": "Couple",
  hanoor: "Fashion",
  "heejou-bag": "Product",
  "denali-bag": "Product",
  "love-in-daily-5": "Couple",
  "journey-to-the-unknown": "Fashion",
  "banye-2": "Fashion",
  sons: "Fashion",
  "love-in-daily-4": "Couple",
  jardin: "Architecture",
  "kopi-si-mawar": "Food",
  "family-portrait": "Family",
  "love-in-daily-2": "Couple",
  "tosca-landy": "Architecture",
  "kendil-studio": "Architecture",
  hipercatlab: "Brand",
  banye: "Fashion",
  daily: "Food",
  "morning-checkpoint": "Architecture",
  "love-in-daily": "Couple",
};

const PERSONAL: Record<string, string> = {
  "i-memories": "Story",
  "ii-loss": "Story",
  "iii-epilogue": "Story",
  "alone-in-a-crowd": "City",
  "ordinary-beauty": "City",
  "twilight-in-the-city": "City",
  "where-the-day-slows-down": "City",
  "strolling-day": "City",
  "being-seen": "People",
  "the-way-we-grow": "People",
  "good-friend": "People",
  "portrait-of-grace": "People",
  "portrait-of-jose": "People",
  "the-beauty-of-silence": "People",
  "embrace-the-pain": "People",
  imperfection: "People",
  departure: "People",
  connection: "People",
  "just-play": "Personal",
};

/** Elan's earlier captions win over the imported ones where a work was already on the site. */
const OVERRIDE: Record<string, Partial<Work>> = {
  "between-the-takes": { story: "Being part of the behind-the-scenes process for Syarikat Idola Remaja's music video, inspired by the feeling of coming home in Indonesia, was a memorable experience.\n\nBehind every scene, there were countless visual details that made me want to pick up my camera and capture them." },
  "lena-beigel": { story: "A glimpse into the world of ceramics, where hands shape clay into vessels of quiet strength and subtle imperfection." },
  "silas-house": { story: "Natural light, raw textures and the quiet structure of a home in Bandung." },
  "just-play": { year: undefined, story: "Photography is not just about framing. It is learning about life, therapy, and translating emotions into light and shadow." },
  "i-o-r": { kind: "Stillness", year: undefined },
  slowly: { title: "Slowly", kind: "Personal", year: "2024" },
};

const roomOf = (slug: string): Room => (slug in COMMERCIAL ? "commercial" : "personal");

const toWork = (p: Project): Work => ({
  id: `behance-${p.slug}`,
  slug: p.slug,
  room: roomOf(p.slug),
  title: p.title,
  kind: COMMERCIAL[p.slug] ?? PERSONAL[p.slug] ?? "Stillness",
  year: p.year ? String(p.year) : undefined,
  story: p.description ?? undefined,
  cover: p.images[0].src,
  blur: p.blur,
  ratio: p.images[0].w / p.images[0].h,
  images: p.images.map((i) => i.src),
  ...OVERRIDE[p.slug],
});

const ALL = (projects as Project[]).map(toWork);
export const BEHANCE_WORKS = (room: Room) => ALL.filter((w) => w.room === room);
