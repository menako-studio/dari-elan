import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/journal";

const SITE = "https://darielan.com";
const ROOMS = ["", "/commercial", "/personal-project", "/film", "/journal", "/about", "/shop"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ROOMS.map((path) => ({
      url: `${SITE}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...POSTS.map((p) => ({ url: `${SITE}/journal/${p.slug}`, lastModified: p.date, priority: 0.4 })),
  ];
}
