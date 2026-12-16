"use client";

import Image, { type ImageProps } from "next/image";

/**
 * next/image that "develops" from soft to sharp once it has loaded.
 * With a blurDataURL the tiny preview shows at once and only sharpens; without one it fades in.
 * The layout's inline script sets data-loaded, so this works before hydration too.
 */
export default function Photo({ className = "", alt, blurDataURL, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      blurDataURL={blurDataURL}
      placeholder={blurDataURL ? "blur" : "empty"}
      data-preview={!!blurDataURL}
      // The layout's inline script may set data-loaded before React hydrates
      suppressHydrationWarning
      className={`develop ${className}`}
    />
  );
}
