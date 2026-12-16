// Fallback content shown when Sanity is empty or unreachable.
// Only facts Elan has already published: no invented clients, prices or camera data.
import { LOCAL_BLUR } from "@/lib/blur";
import { BEHANCE_WORKS } from "@/lib/behanceWorks";
import type { Print, Work } from "@/lib/works";

// Elan's Behance projects, sorted into rooms (lib/behanceWorks.ts)
export const MOCK_COMMERCIAL_WORKS: Work[] = BEHANCE_WORKS("commercial");
export const MOCK_PERSONAL_WORKS: Work[] = BEHANCE_WORKS("personal");

export const MOCK_PRINTS: Print[] = [
  {
    id: "mock-print-between-the-takes",
    title: "Between the Takes",
    image: "/images/Between-the-Takes.jpg",
    blur: LOCAL_BLUR["/images/Between-the-Takes.jpg"],
    ratio: 3 / 2,
  },
  {
    id: "mock-print-lena-beigel",
    title: "Lena Beigel",
    image: "/images/Lena-Beigel-2.jpg",
    blur: LOCAL_BLUR["/images/Lena-Beigel-2.jpg"],
    ratio: 2 / 3,
  },
  {
    id: "mock-print-just-play",
    title: "Just Play",
    image: "/images/Just-Play.jpg",
    blur: LOCAL_BLUR["/images/Just-Play.jpg"],
    ratio: 3 / 2,
  },
];
