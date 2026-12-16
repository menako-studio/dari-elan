"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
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
  // Arriving by a Next.js <Link>, the router writes the new URL only after this page has rendered and fires
  // no event, so the first read is the previous page's query: read again once that commit has settled.
  useEffect(() => {
    const t = setTimeout(() => window.dispatchEvent(new Event(CHANGE)));
    return () => clearTimeout(t);
  }, []);
  return useMemo(() => new URLSearchParams(search), [search]);
}

/**
 * Updates the query string; Next.js keeps its router in sync with native history calls.
 * `push` adds a history entry instead of replacing the current one: "viewer" marks it as the viewer's
 * own entry (closing steps back over it), "page" is an ordinary step Back should return through.
 */
export function setSearch(next: URLSearchParams, push: false | "viewer" | "page" = false) {
  const qs = next.toString();
  const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  if (push) window.history.pushState(push === "viewer" ? { viewer: true } : null, "", url);
  else window.history.replaceState(window.history.state?.viewer ? { viewer: true } : null, "", url);
  window.dispatchEvent(new Event(CHANGE));
}

// A back() is in flight: a second close (double tap, Escape plus click) must not step back twice
let closing = false;

/** Keeps the open series in ?work=<slug> so every frame is a shareable link. */
export function useWorkParam(works: Work[]) {
  const params = useSearch();
  const slug = params.get("work");
  const index = slug ? works.findIndex((w) => w.slug === slug) : -1;

  const open = (i: number) => {
    // Opened on this page with its own history entry: step back, so the phone's Back button and Close agree
    if (i < 0 && window.history.state?.viewer) {
      if (closing) return;
      closing = true;
      window.addEventListener("popstate", () => (closing = false), { once: true });
      return window.history.back();
    }
    const next = new URLSearchParams(params);
    if (i < 0) next.delete("work");
    else next.set("work", works[i].slug);
    // Opening pushes an entry; moving between series replaces it
    setSearch(next, i >= 0 && index < 0 && "viewer");
  };

  return { index, open, close: () => open(-1) };
}
