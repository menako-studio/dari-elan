"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Work } from "@/lib/works";

/** Keeps the open series in ?work=<slug> so every frame is a shareable link. */
export function useWorkParam(works: Work[]) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const slug = params.get("work");
  const index = slug ? works.findIndex((w) => w.slug === slug) : -1;

  const open = (i: number) => {
    const next = new URLSearchParams(params.toString());
    if (i < 0) next.delete("work");
    else next.set("work", works[i].slug);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return { index, open, close: () => open(-1) };
}
