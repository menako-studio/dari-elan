"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image that "develops" from soft to sharp once it has loaded.
 * With a blurDataURL the tiny preview shows at once and only sharpens; without one it fades in.
 */
export default function Photo({ className = "", alt, onLoad, blurDataURL, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      blurDataURL={blurDataURL}
      placeholder={blurDataURL ? "blur" : "empty"}
      data-preview={!!blurDataURL}
      data-loaded={loaded}
      className={`develop ${className}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
}
