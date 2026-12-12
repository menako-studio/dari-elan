// Tiny blurred previews for the local sample photos, shown while the real image loads.
// Regenerate after replacing a photo: sharp(file).resize(16).webp({ quality: 50 }) as base64.
export const LOCAL_BLUR: Record<string, string> = {
  "/images/Between-the-Takes.jpg": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoQAAsAAsBMJZQAD4YNx7byorokigAA/kz+BIDlebqzsrnUOtqXwvrB8Ntz/7f8x2R7oa+GCBfhBslH4LT9WWFw/qDKo3/EABf0oeEonFsZl1LenropFIRWq0IbxM2/Jmh+eWIA",
  "/images/Lena-Beigel.jpg": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAgCdASoQAAsAAsBMJZQCdAEO/wEhavYMAAD+8Mcr0UGff7R4pN2eVE0SiUUiKB7u+2zF1H+0IDrIDfwKcIpfQ8MrMM0zQ2phhmcm/dAAAA==",
  "/images/Lena-Beigel-2.jpg": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAQBACdASoQABgAPtFWpEuoJKOhsAgBABoJYgCdAYu6tWtbJsY3joqgAAD+9cH3uX9mk4Vbko91SJGRw8UwNjjhnEolIBBT8f9SpLpdGjPxWnF6/tCNS5bVvBkA85ln3wZzGgmLT58gw2VRalOPKAobxW4kUJuXr3e9V60S2dQfwqgAAAA=",
  "/images/Silas-House.jpg": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAQCdASoQAAsAAsBMJbACdACu7ZH/cAD+9xRm6xY9C7Ro2vLL7Pxodr0wrsLmWjtDxP8gWBGbI4s1ocn2UZHe4cPS9I0x8Pm5bmJnPio5BBoHvtbrVbP2CZ49AdALWVxe+vE8klNegAAA",
  "/images/Tisa-Granicia.jpg": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACQAQCdASoQAAsAAsBMJZwAAlPzYAAA/vc+ms22mIdl3uL/Zjm6sCTyWu6SsYcLc/xvnY8IAAA=",
  "/images/Just-Play.jpg": "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADwAQCdASoQAAsAAsBMJZQCdAEQFU2xQwAA/oQeaP8mLj6qX+yGr6RCb6uAAA==",
  "/images/I-O-R.jpg": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoQAAsAAsBMJZwCw7D2Px/eYWgA/vfRojqXeicz+YdpozmeC6stezJGEmooU7egAAA=",
  "/images/slowly.jpg": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAAAQAgCdASoQAAkAAsBMJZACdAE1ivX5CZsgAM4QBOBkKF/2QTDidB9KrkVQOORUYLhX32tDA5bOUAAA",
};
