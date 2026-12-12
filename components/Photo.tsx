"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image that "develops" from soft to sharp once it has loaded. */
export default function Photo({ className = "", alt, onLoad, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      data-loaded={loaded}
      className={`develop ${className}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
}
