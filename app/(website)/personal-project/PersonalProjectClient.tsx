"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Photo from "@/components/Photo";
import dynamic from "next/dynamic";
import Pagination, { usePage } from "@/components/Pagination";
import { type Work } from "@/lib/works";
import { setSearch, useSearch, useWorkParam } from "@/lib/useWorkParam";

// The viewer (Radix dialog + framer-motion) renders nothing until a work opens, so its code
// loads after the room hydrates instead of delaying the first paint.
const WorkViewer = dynamic(() => import("@/components/WorkViewer"), { ssr: false });

/**
 * Where each print hangs on the scattered wall, as a repeating pattern of rows with two prints each.
 * start: first of 12 columns; span: columns for a landscape print (portraits take one less); drop: rem from the row top.
 */
const WALL: { start: number; span: number; drop: number }[] = [
  { start: 2, span: 3, drop: 7 },
  { start: 7, span: 3, drop: 0 },
  { start: 4, span: 4, drop: 3 },
  { start: 10, span: 3, drop: 0 },
  { start: 1, span: 3, drop: 2 },
  { start: 6, span: 4, drop: 9 },
  { start: 3, span: 3, drop: 1 },
  { start: 9, span: 3, drop: 6 },
];
// Phones: one print per row, drifting left and right across 6 columns
const PHONE = ["1 / span 4", "3 / span 4", "2 / span 4", "1 / span 5", "2 / span 5"];

const OPEN_DELAY = 260;
// Six wall rows a page: enough to wander, short enough to reach the end
const PER_PAGE = 12;
const pad = (n: number) => String(n).padStart(2, "0");

export default function PersonalProjectClient({ works }: { works: Work[] }) {
  const params = useSearch();
  const category = params.get("category");
  const view = params.get("view") === "list" ? "list" : "wall";
  const [preview, setPreview] = useState<Work | null>(null);
  const [opening, setOpening] = useState<number | null>(null);
  const wallRef = useRef<HTMLUListElement>(null);

  // Only offer filters that actually have work behind them.
  const categories = useMemo(
    () => [...new Set(works.map((w) => w.kind).filter((k): k is string => !!k))],
    [works],
  );
  const shown = useMemo(
    () => (category ? works.filter((w) => w.kind === category) : works),
    [works, category],
  );
  const { index, open, close } = useWorkParam(shown);
  const { page, pages, start, end } = usePage(shown.length, PER_PAGE);
  const onPage = shown.slice(start, end);

  // Touch screens have no hover: the print crossing the middle of the screen comes into colour instead
  useEffect(() => {
    if (view !== "wall" || window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-lit", e.isIntersecting)),
      { rootMargin: "-38% 0px -38% 0px" },
    );
    wallRef.current?.querySelectorAll(".wall-print").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [view, shown]);

  const lift = (i: number) => {
    if (opening !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return open(i);
    setOpening(i);
    // The viewer covers the wall as it opens, so the wall can settle back behind it
    setTimeout(() => {
      open(i);
      setOpening(null);
    }, OPEN_DELAY);
  };

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("work");
    next.delete("page");
    setSearch(next);
  };

  const chip = (active: boolean) =>
    `cursor-pointer transition-colors ${active ? "text-ink underline decoration-pink underline-offset-4" : "text-muted hover:text-ink"}`;

  return (
    <>
      <header className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-6 md:grid-cols-12">
          <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Personal work</h1>
          <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
            Photographs I make for no one in particular: small presences, ordinary light, the days in between.
          </p>
        </div>

        <div className="label mt-12 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 border-t border-rule pt-5 text-base">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-x-6 gap-y-2">
            <button type="button" aria-pressed={!category} onClick={() => setParam("category", null)} className={chip(!category)}>
              All ({works.length})
            </button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setParam("category", c)} className={chip(category === c)}>
                {c}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Layout" className="flex gap-4">
            <button type="button" aria-pressed={view === "wall"} onClick={() => setParam("view", null)} className={chip(view === "wall")}>
              Wall
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setParam("view", "list")} className={chip(view === "list")}>
              List
            </button>
          </div>
        </div>
      </header>

      <section id="works" aria-label="Works" className="mx-auto min-h-[50vh] scroll-mt-20 md:scroll-mt-24 max-w-[1600px] px-5 pb-32 md:px-8 md:pb-48">
        {view === "wall" ? (
          <ul
            ref={wallRef}
            data-opening={opening !== null || undefined}
            className="wall grid grid-cols-6 gap-x-4 gap-y-16 pt-8 md:grid-cols-12 md:gap-x-6 md:gap-y-12 md:pt-16"
          >
            {onPage.map((w, n) => {
              const i = start + n;
              const slot = WALL[n % WALL.length];
              const ratio = w.ratio ?? 3 / 2;
              const span = ratio < 1 ? slot.span - 1 : slot.span;
              return (
                <li
                  key={w.id}
                  className="wall-print"
                  data-opening={opening === i || undefined}
                  style={
                    {
                      "--phone": PHONE[n % PHONE.length],
                      "--desk": `${Math.min(slot.start, 13 - span)} / span ${span}`,
                      "--row": Math.floor(n / 2) + 1,
                      "--drop": `${slot.drop}rem`,
                    } as CSSProperties
                  }
                >
                  <button type="button" onClick={() => lift(i)} className="block w-full cursor-pointer text-left">
                    <span className="wall-frame relative block overflow-hidden bg-paper-deep" style={{ aspectRatio: ratio }}>
                      <Photo
                        src={w.cover}
                        blurDataURL={w.blur}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 70vw, 34vw"
                        className="object-cover"
                      />
                    </span>
                    <span className="label mt-2.5 flex gap-2 text-[0.9375rem]">
                      <span className="tabular-nums text-muted">({pad(i + 1)})</span>
                      <span className="wall-title">{w.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="label border-t border-rule text-base">
            {onPage.map((w, n) => (
              <li key={w.id} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => open(start + n)}
                  onMouseEnter={() => setPreview(w)}
                  onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(w)}
                  onBlur={() => setPreview(null)}
                  className="grid w-full cursor-pointer grid-cols-[3rem_1fr_auto] gap-6 py-4 text-left hover:text-pink-deep md:grid-cols-[3rem_2fr_1fr_6rem]"
                >
                  <span className="tabular-nums text-muted">({pad(start + n + 1)})</span>
                  <span className="font-serif text-xl">{w.title}</span>
                  <span className="hidden text-muted md:block">{w.kind}</span>
                  <span className="tabular-nums text-muted md:text-right">{w.year}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {shown.length === 0 && (
          <p className="py-24 text-center text-muted">Nothing in this category yet.</p>
        )}
        <Pagination page={page} pages={pages} anchor="works" />
      </section>

      {/* List view: a small print follows the row being read */}
      {view === "list" && preview && (
        <div aria-hidden className="pointer-events-none fixed bottom-20 right-5 z-40 hidden w-72 border border-rule bg-paper p-2 lg:block">
          <span className="relative block" style={{ aspectRatio: preview.ratio ?? 3 / 2 }}>
            <Image src={preview.cover} alt="" fill sizes="288px" className="object-cover" />
          </span>
        </div>
      )}

      <WorkViewer works={shown} index={index} onChange={open} onClose={close} />
    </>
  );
}
