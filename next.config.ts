import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    // AVIF first: photographs with film grain come out far smaller than WebP
    formats: ["image/avif", "image/webp"],
    // Fewer widths = fewer variants to encode on a cold cache; 2560 covers 1440px at 2x
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    // Photos never change under the same URL (Sanity assets are content-addressed)
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
