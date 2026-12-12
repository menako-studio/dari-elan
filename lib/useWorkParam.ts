"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Work } from "@/lib/works";

// The query string, read without useSearchParams: that hook turns a statically rendered room into a
// client-only page, so its photos would not be in the HTML until JavaScript has loaded.
const CHANGE = "de:search";
const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
};

export function useSearch() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  return useMemo(() => new URLSearchParams(search), [search]);
}

/** Replaces the query string in place; Next.js keeps its router in sync with native history calls. */
export function setSearch(next: URLSearchParams) {
  const qs = next.toString();
  window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  window.dispatchEvent(new Event(CHANGE));
}

/** Keeps the open series in ?work=<slug> so every frame is a shareable link. */
export function useWorkParam(works: Work[]) {
  const params = useSearch();
  const slug = params.get("work");
  const index = slug ? works.findIndex((w) => w.slug === slug) : -1;

  const open = (i: number) => {
    const next = new URLSearchParams(params);
    if (i < 0) next.delete("work");
    else next.set("work", works[i].slug);
    setSearch(next);
  };

  return { index, open, close: () => open(-1) };
}
