// Types and helpers for works, safe in client components: keep data fetching (Sanity, the
// Behance snapshot) in lib/data.ts so it never ships to the browser.

export type Room = "commercial" | "personal";

/** One exhibited series, normalised from Sanity or local fallback. */
export interface Work {
  id: string;
  slug: string;
  room: Room;
  title: string;
  kind?: string;
  client?: string;
  year?: string;
  story?: string;
  cover: string;
  /** Tiny blurred preview of the cover, shown while it loads. */
  blur?: string;
  /** Width / height of the cover, so walls can hang it uncropped. */
  ratio?: number;
  images: string[];
}

export interface Print {
  id: string;
  title: string;
  image: string;
  blur?: string;
  /** Width / height of the photograph, so its mat can fit it exactly. */
  ratio?: number;
  /** Print, Postcard or Framed print. */
  format?: string;
  description?: string;
  price?: string;
  link?: string;
}

export const ROOM_PATH: Record<Room, string> = {
  commercial: "/commercial",
  personal: "/personal-project",
};

export const CONTACT_EMAIL = "elanobrokoli@gmail.com";

/** "Title, kind, year" wall label, skipping what is unknown. */
export const labelOf = (w: Pick<Work, "kind" | "year">) =>
  [w.kind, w.year].filter(Boolean).join(", ");

export const inquiryHref = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
