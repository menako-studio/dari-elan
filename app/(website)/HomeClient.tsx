"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Photo from "@/components/Photo";
import { LOCAL_BLUR } from "@/lib/blur";
import { labelOf, ROOM_PATH, type Work } from "@/lib/works";

const CYCLE_MS = 6000;

export default function HomeClient({ works }: { works: Work[] }) {
  const [active, setActiveState] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only fetch a wall photo once it is showing or next in line, not all of them up front.
  const [mounted, setMounted] = useState(() => new Set([0, 1]));
  const setActive = (i: number) => {
    setActiveState(i);
    setMounted((m) => (m.has(i) && m.has((i + 1) % works.length) ? m : new Set([...m, i, (i + 1) % works.length])));
  };

  // The wall turns slowly on its own until the visitor starts reading the index.
  useEffect(() => {
    if (paused || works.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((active + 1) % works.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [paused, works.length, active]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = works[active];

  return (
    <>
      <section aria-label="Exhibition entrance" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink text-white">
        {works.map((w, i) => mounted.has(i) && (
          <Image
            key={w.id}
            src={w.cover}
            alt={i === active ? `${w.title} by Elan Budikusumah` : ""}
            aria-hidden={i !== active}
            fill
            priority={i === 0}
            sizes="100vw"
            placeholder={w.blur ? "blur" : "empty"}
            blurDataURL={w.blur}
            className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
            }`}
          />
        ))}
        {/* Scrims keep the wall labels legible on bright photographs */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/80 via-black/55 to-transparent md:h-[75%] md:via-black/45" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-black/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] flex-col gap-10 px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] md:flex-row md:items-end md:justify-between md:px-8 md:pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
          <nav
            aria-label="Index of works"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <ul className="label group/index space-y-1.5 text-base">
              {works.map((w, i) => (
                <li key={w.id}>
                  <Link
                    href={`${ROOM_PATH[w.room]}?work=${w.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`transition-opacity duration-300 ${
                      i === active ? "opacity-100" : "opacity-90 group-hover/index:opacity-80"
                    } hover:!opacity-100`}
                  >
                    <span className="font-medium">{w.title}</span>
                    {labelOf(w) && <span className="text-white/95">, {labelOf(w)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="label mt-5 flex gap-6 text-[0.9375rem]">
              <Link href="/commercial" className="underline underline-offset-4 hover:text-white/75">
                Commercial
              </Link>
              <Link href="/personal-project" className="underline underline-offset-4 hover:text-white/75">
                Personal
              </Link>
            </div>
          </nav>

          <div className="max-w-sm md:text-right">
            <p className="font-serif text-2xl italic leading-snug md:text-[1.75rem]">
              to be the link between humans and memories.
            </p>
            <p className="label mt-3 text-[0.9375rem]">Ubud &amp; Canggu, Bali</p>
            <p className="label mt-1 text-[0.9375rem] text-white/90" aria-live="polite">
              Now showing: {current?.title}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-36">
        <div className="md:col-span-5 md:pt-8">
          <h2 className="font-serif text-[2rem] leading-[1.2] md:text-[2.625rem]">
            What we make is ultimately a reflection of who we are.
          </h2>
          <div className="mt-8 max-w-[34rem] space-y-5 text-muted">
            <p>
              Our perspective, values, curiosity, as well as the pain and joy we have experienced, all leave
              their mark on our work.
            </p>
            <p>
              In the end, every piece of work becomes a record of a person&rsquo;s way of thinking: how they observe
              the world, make sense of it, and turn those experiences into something others can see, feel, and
              connect with.
            </p>
          </div>
          <Link href="/about" className="label mt-8 inline-block text-base underline decoration-pink underline-offset-4 hover:text-pink-deep">
            About Elan
          </Link>
        </div>
        <figure className="md:col-span-7">
          <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
            <Photo
              src="/images/Lena-Beigel.jpg"
              blurDataURL={LOCAL_BLUR["/images/Lena-Beigel.jpg"]}
              alt="Lena Beigel seated beside her terracotta ceramics on white plinths"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <figcaption className="label mt-3 text-muted">Lena Beigel, Ceramics, Bali</figcaption>
        </figure>
      </section>
    </>
  );
}
