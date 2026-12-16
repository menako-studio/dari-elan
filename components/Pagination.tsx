"use client";

import { useEffect } from "react";
import { setSearch, useSearch } from "@/lib/useWorkParam";

/** Current page from ?page=, clamped to the pages that exist. */
export function usePage(total: number, perPage: number) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const asked = Number(useSearch().get("page")) || 1;
  const page = Math.min(Math.max(1, Math.trunc(asked)), pages);
  return { page, pages, start: (page - 1) * perPage, end: page * perPage };
}

/** First, last and the pages around the current one; null marks a gap. */
export function pageList(page: number, pages: number): (number | null)[] {
  const keep = (n: number) => n === 1 || n === pages || Math.abs(n - page) <= 1;
  const out: (number | null)[] = [];
  for (let n = 1; n <= pages; n++) {
    if (keep(n)) out.push(n);
    else if (out[out.length - 1] !== null) out.push(null);
  }
  return out;
}

/**
 * Wall-label pagination: words for the steps, plain numbers between them.
 * Each page is its own link (?page=n), so Back returns through the pages and every page can be shared.
 */
export default function Pagination({ page, pages, anchor }: { page: number; pages: number; anchor: string }) {
  const params = useSearch();
  // Once the query from the address bar has reached the page, the works it asked for are on the wall
  useEffect(() => {
    if (params.toString() === new URLSearchParams(window.location.search).toString())
      document.documentElement.classList.remove("paged");
  }, [params]);
  if (pages < 2) return null;

  const href = (n: number) => {
    const next = new URLSearchParams(params);
    if (n > 1) next.set("page", String(n));
    else next.delete("page");
    next.delete("work");
    const qs = next.toString();
    return { next, url: qs ? `?${qs}` : "?" };
  };

  const go = (e: React.MouseEvent, n: number) => {
    // Let new-tab clicks through
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setSearch(href(n).next, "page");
    // A new page is a new wall: jump to its start rather than gliding past thousands of pixels
    document.getElementById(anchor)?.scrollIntoView({ behavior: "instant", block: "start" });
  };

  const stepTo = (n: number, label: string) => {
    // 44px targets; "Next" keeps its text on the right edge
    const step = `inline-flex min-h-11 min-w-11 items-center underline-offset-4 transition-colors ${n > page ? "justify-end" : ""}`;
    return n < 1 || n > pages ? (
      <span role="link" aria-disabled="true" className={`${step} text-muted/50`}>{label}</span>
    ) : (
      <a href={href(n).url} onClick={(e) => go(e, n)} className={`${step} underline decoration-rule hover:text-pink-deep`}>
        {label}
      </a>
    );
  };

  return (
    <nav aria-label="Pages" className="label mt-16 flex items-center justify-between gap-6 border-t border-rule pt-4 text-base md:mt-24">
      {stepTo(page - 1, "Previous")}

      <ol className="hidden items-center gap-1 sm:flex">
        {pageList(page, pages).map((n, i) =>
          n === null ? (
            <li key={`gap${i}`} aria-hidden className="px-1 text-muted">…</li>
          ) : (
            <li key={n}>
              <a
                href={href(n).url}
                onClick={(e) => go(e, n)}
                aria-current={n === page ? "page" : undefined}
                aria-label={`Page ${n}`}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center tabular-nums transition-colors ${
                  n === page ? "text-ink underline decoration-pink underline-offset-4" : "text-muted hover:text-pink-deep"
                }`}
              >
                {n}
              </a>
            </li>
          ),
        )}
      </ol>
      <p className="tabular-nums text-muted sm:hidden" aria-live="polite">
        Page {page} of {pages}
      </p>

      {stepTo(page + 1, "Next")}
    </nav>
  );
}
