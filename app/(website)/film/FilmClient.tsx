"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Brandmark from "@/components/Brandmark";
import type { Film } from "@/lib/films";

const src = (f: Film) => `/films/${f.slug}.mp4`;

/** Film room: the same quiet wall as Personal work. Frames wake (colour and motion) when reached for. */
export default function FilmClient({ films }: { films: Film[] }) {
  const [kind, setKind] = useState<string | null>(null);
  const [playing, setPlaying] = useState<Film | null>(null);
  // True from opening a film until it plays, and whenever it stalls to buffer
  const [buffering, setBuffering] = useState(false);
  const wallRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const kinds = useMemo(() => [...new Set(films.map((f) => f.kind))], [films]);
  const shown = kind ? films.filter((f) => f.kind === kind) : films;

  // Touch screens: the frame crossing the middle of the screen plays, silently
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          e.target.toggleAttribute("data-lit", e.isIntersecting);
          const v = e.target.querySelector("video");
          if (!v || still) return;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { rootMargin: "-38% 0px -38% 0px" },
    );
    wallRef.current?.querySelectorAll(".wall-print").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [shown]);

  const wake = (v: HTMLVideoElement | null, on: boolean) => {
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (on) v.play().catch(() => {});
    else v.pause();
  };

  const show = (f: Film) => {
    setPlaying(f);
    setBuffering(true);
    dialogRef.current?.showModal();
  };

  const chip = (active: boolean) =>
    `cursor-pointer py-2 transition-colors ${active ? "text-ink underline decoration-pink underline-offset-4" : "text-muted hover:text-ink"}`;

  return (
    <>
      <header className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-6 md:grid-cols-12">
          <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Film</h1>
          <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
            Short films from concerts, weddings, exhibitions, kitchens and ordinary days. Hold a frame to let it
            move; open it to hear it.
          </p>
        </div>
        <div role="group" aria-label="Filter by kind" className="label mt-12 flex flex-wrap gap-x-6 border-t border-rule pt-5 text-base">
          <button type="button" aria-pressed={!kind} onClick={() => setKind(null)} className={chip(!kind)}>
            All ({films.length})
          </button>
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={chip(kind === k)}>
              {k}
            </button>
          ))}
        </div>
      </header>

      <section aria-label="Films" className="mx-auto max-w-[1600px] px-5 pb-28 md:px-8">
        <ul ref={wallRef} className="wall grid grid-cols-2 items-start gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6 md:gap-y-16 xl:grid-cols-5">
          {shown.map((f, i) => (
            <li key={f.slug} className={`wall-print ${f.ratio > 1 ? "col-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => show(f)}
                onMouseEnter={(e) => wake(e.currentTarget.querySelector("video"), true)}
                onMouseLeave={(e) => wake(e.currentTarget.querySelector("video"), false)}
                className="block w-full cursor-pointer text-left"
              >
                <span className="wall-frame relative block overflow-hidden bg-paper-deep" style={{ aspectRatio: f.ratio }}>
                  <video
                    src={src(f)}
                    poster={`/films/${f.slug}.jpg`}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                    tabIndex={-1}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </span>
                <span className="label mt-2.5 flex gap-2 text-[0.9375rem]">
                  <span className="tabular-nums text-muted">({String(i + 1).padStart(2, "0")})</span>
                  <span>
                    <span className="wall-title">{f.title}</span>
                    <span className="text-muted">, {f.kind}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialogRef}
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-ink/60"
      >
        {playing && (
          <div className="flex h-full flex-col">
            <div className="label mx-auto flex w-full max-w-[1600px] items-baseline justify-between gap-6 px-5 py-5 text-base md:px-8">
              <p>
                <span className="font-serif text-[1.375rem]">{playing.title}</span>
                <span className="text-muted">, {playing.kind}</span>
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} className="cursor-pointer hover:text-pink-deep">
                Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:px-8">
              <video
                key={playing.slug}
                src={src(playing)}
                poster={`/films/${playing.slug}.jpg`}
                controls
                autoPlay
                playsInline
                onCanPlay={() => setBuffering(false)}
                onPlaying={() => setBuffering(false)}
                onWaiting={() => setBuffering(true)}
                className="h-full w-full object-contain"
              />
              {buffering && (
                <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center">
                  <Brandmark className="mark-loading h-14 w-auto text-pink" />
                  <span className="sr-only">Loading film</span>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
