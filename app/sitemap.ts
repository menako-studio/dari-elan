import type { MetadataRoute } from "next";

const SITE = "https://darielan.com";
const ROOMS = ["", "/commercial", "/personal-project", "/about", "/shop"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROOMS.map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
