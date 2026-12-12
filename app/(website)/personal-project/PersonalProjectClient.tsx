"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Photo from "@/components/Photo";
import WorkViewer from "@/components/WorkViewer";
import { labelOf, type Work } from "@/lib/works";
import { useWorkParam } from "@/lib/useWorkParam";

export default function PersonalProjectClient({ works }: { works: Work[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = params.get("category");
  const view = params.get("view") === "list" ? "list" : "grid";
  const [preview, setPreview] = useState<Work | null>(null);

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

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("work");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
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
            <button type="button" aria-pressed={view === "grid"} onClick={() => setParam("view", null)} className={chip(view === "grid")}>
              Grid
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setParam("view", "list")} className={chip(view === "list")}>
              List
            </button>
          </div>
        </div>
      </header>

      <section aria-label="Works" className="mx-auto min-h-[50vh] max-w-[1600px] px-5 pb-24 md:px-8">
        {view === "grid" ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {shown.map((w, i) => (
              <li key={w.id}>
                <button type="button" onClick={() => open(i)} className="group block w-full cursor-pointer text-left">
                  {/* Dim on the frame: .develop owns the photo's own opacity */}
                  <span className="relative block aspect-[3/2] overflow-hidden bg-paper-deep transition-opacity duration-500 group-hover:opacity-85">
                    <Photo
                      src={w.cover}
                      blurDataURL={w.blur}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="label mt-3 block text-[0.9375rem]">
                    <span className="group-hover:underline group-hover:decoration-pink group-hover:underline-offset-4">{w.title}</span>
                    {labelOf(w) && <span className="text-muted">, {labelOf(w)}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="label border-t border-rule text-base">
            {shown.map((w, i) => (
              <li key={w.id} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => open(i)}
                  onMouseEnter={() => setPreview(w)}
                  onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(w)}
                  onBlur={() => setPreview(null)}
                  className="grid w-full cursor-pointer grid-cols-[1fr_auto] gap-6 py-4 text-left hover:text-pink-deep md:grid-cols-[2fr_1fr_6rem]"
                >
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
      </section>

      {/* List view: a small print follows the row being read */}
      {view === "list" && preview && (
        <div aria-hidden className="pointer-events-none fixed bottom-20 right-5 z-40 hidden w-72 border border-rule bg-paper p-2 lg:block">
          <span className="relative block aspect-[3/2]">
            <Image src={preview.cover} alt="" fill sizes="288px" className="object-cover" />
          </span>
        </div>
      )}

      <WorkViewer works={shown} index={index} onChange={open} onClose={close} />
    </>
  );
}
