import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  getCommercialProjectsQuery,
  getPersonalProjectsQuery,
  getProductsQuery,
} from "@/sanity/lib/queries";
import { MOCK_COMMERCIAL_WORKS, MOCK_PERSONAL_WORKS, MOCK_PRINTS } from "@/lib/mockData";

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

// Sanity returns image objects; local fallback uses public paths.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const src = (img: any, width = 2400): string =>
  !img ? "" : typeof img === "string" ? img : urlForImage(img)?.width(width).url() ?? "";

interface SanityProject {
  _id: string;
  title: string;
  slug?: string;
  category?: string;
  client?: string;
  date?: string;
  description?: string;
  mainImage?: unknown;
  lqip?: string;
  ratio?: number;
  gallery?: unknown[];
}

function toWork(p: SanityProject, room: Room): Work | null {
  const cover = src(p.mainImage);
  if (!cover) return null;
  const gallery = (p.gallery ?? []).map((g) => src(g)).filter(Boolean);
  return {
    id: p._id,
    slug: p.slug || p._id,
    room,
    title: p.title,
    kind: p.category || undefined,
    client: p.client || undefined,
    year: p.date ? p.date.slice(0, 4) : undefined,
    story: p.description || undefined,
    cover,
    blur: p.lqip || undefined,
    ratio: p.ratio || undefined,
    images: [cover, ...gallery.filter((g) => g !== cover)],
  };
}

async function fetchOr<T>(query: string, fallback: T[], map: (raw: never) => T | null): Promise<T[]> {
  try {
    const raw: never[] = await client.fetch(query);
    const items = (raw ?? []).map(map).filter((x): x is T => x !== null);
    return items.length ? items : fallback;
  } catch (err) {
    console.error("Sanity fetch failed, showing fallback content", err);
    return fallback;
  }
}

export const getWorks = (room: Room) =>
  fetchOr<Work>(
    room === "commercial" ? getCommercialProjectsQuery : getPersonalProjectsQuery,
    room === "commercial" ? MOCK_COMMERCIAL_WORKS : MOCK_PERSONAL_WORKS,
    (p: SanityProject) => toWork(p, room),
  );

interface SanityProduct {
  _id: string;
  title: string;
  format?: string;
  description?: string;
  price?: string;
  link?: string;
  mainImage?: unknown;
  lqip?: string;
  ratio?: number;
}

export const getPrints = () =>
  fetchOr<Print>(getProductsQuery, MOCK_PRINTS, (p: SanityProduct) => {
    const image = src(p.mainImage, 1600);
    return image
      ? { id: p._id, title: p.title, image, blur: p.lqip, ratio: p.ratio, format: p.format, description: p.description, price: p.price, link: p.link }
      : null;
  });

/** "Title, kind, year" wall label, skipping what is unknown. */
export const labelOf = (w: Pick<Work, "kind" | "year">) =>
  [w.kind, w.year].filter(Boolean).join(", ");

export const inquiryHref = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
