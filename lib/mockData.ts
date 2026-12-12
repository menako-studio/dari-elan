// Fallback content shown when Sanity is empty or unreachable.
// Only facts Elan has already published: no invented clients, prices or camera data.
import { LOCAL_BLUR } from "@/lib/blur";
import type { Print, Work } from "@/lib/works";

export const MOCK_COMMERCIAL_WORKS: Work[] = [
  {
    id: "mock-between-the-takes",
    slug: "between-the-takes",
    room: "commercial",
    title: "Between the Takes",
    kind: "Documentary, music video",
    year: "2026",
    cover: "/images/Between-the-Takes.jpg",
    blur: LOCAL_BLUR["/images/Between-the-Takes.jpg"],
    images: ["/images/Between-the-Takes.jpg"],
    story:
      "Being part of the behind-the-scenes process for Syarikat Idola Remaja's music video, inspired by the feeling of coming home in Indonesia, was a memorable experience.\n\nBehind every scene, there were countless visual details that made me want to pick up my camera and capture them.",
  },
  {
    id: "mock-lena-beigel",
    slug: "lena-beigel",
    room: "commercial",
    title: "Lena Beigel",
    kind: "Ceramics, Bali",
    cover: "/images/Lena-Beigel.jpg",
    blur: LOCAL_BLUR["/images/Lena-Beigel.jpg"],
    images: ["/images/Lena-Beigel.jpg", "/images/Lena-Beigel-2.jpg"],
    story:
      "A glimpse into the world of ceramics, where hands shape clay into vessels of quiet strength and subtle imperfection.",
  },
  {
    id: "mock-silas-house",
    slug: "silas-house",
    room: "commercial",
    title: "Silas House",
    kind: "Architecture, Bandung",
    cover: "/images/Silas-House.jpg",
    blur: LOCAL_BLUR["/images/Silas-House.jpg"],
    images: ["/images/Silas-House.jpg"],
    story:
      "Natural light, raw textures and the quiet structure of a home in Bandung.",
  },
  {
    id: "mock-tisa-granicia",
    slug: "tisa-granicia",
    room: "commercial",
    title: "Tisa Granicia",
    kind: "Profile",
    year: "2026",
    cover: "/images/Tisa-Granicia.jpg",
    blur: LOCAL_BLUR["/images/Tisa-Granicia.jpg"],
    images: ["/images/Tisa-Granicia.jpg"],
    story:
      "A body of work is never created by chance. It is shaped by the way we think, the way we live, and how we respond to every experience that comes our way.\n\nEvery small decision, every habit we build, every conversation we have, and every perspective we choose gradually influences the way we create.",
  },
];

export const MOCK_PERSONAL_WORKS: Work[] = [
  {
    id: "mock-just-play",
    slug: "just-play",
    room: "personal",
    title: "Just Play",
    kind: "Personal",
    cover: "/images/Just-Play.jpg",
    blur: LOCAL_BLUR["/images/Just-Play.jpg"],
    images: ["/images/Just-Play.jpg"],
    story:
      "Photography is not just about framing. It is learning about life, therapy, and translating emotions into light and shadow.",
  },
  {
    id: "mock-ior",
    slug: "i-o-r",
    room: "personal",
    title: "I O R",
    kind: "Stillness",
    cover: "/images/I-O-R.jpg",
    blur: LOCAL_BLUR["/images/I-O-R.jpg"],
    images: ["/images/I-O-R.jpg"],
    story:
      "Even the smallest presence can steady the heart, easing the weight of lonely moments and turning the day into something a little gentler.",
  },
  {
    id: "mock-slowly",
    slug: "slowly",
    room: "personal",
    title: "Slowly",
    kind: "Personal",
    year: "2024",
    cover: "/images/slowly.jpg",
    blur: LOCAL_BLUR["/images/slowly.jpg"],
    images: ["/images/slowly.jpg"],
  },
];

export const MOCK_PRINTS: Print[] = [
  {
    id: "mock-print-between-the-takes",
    title: "Between the Takes",
    image: "/images/Between-the-Takes.jpg",
    blur: LOCAL_BLUR["/images/Between-the-Takes.jpg"],
    description: "Archival print. Sizes and paper on request.",
  },
  {
    id: "mock-print-lena-beigel",
    title: "Lena Beigel",
    image: "/images/Lena-Beigel-2.jpg",
    blur: LOCAL_BLUR["/images/Lena-Beigel-2.jpg"],
    description: "Archival print. Sizes and paper on request.",
  },
  {
    id: "mock-print-just-play",
    title: "Just Play",
    image: "/images/Just-Play.jpg",
    blur: LOCAL_BLUR["/images/Just-Play.jpg"],
    description: "Archival print. Sizes and paper on request.",
  },
];
