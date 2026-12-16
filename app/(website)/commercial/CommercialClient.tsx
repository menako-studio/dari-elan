"use client";

import Photo from "@/components/Photo";
import dynamic from "next/dynamic";
import Pagination, { usePage } from "@/components/Pagination";
import { inquiryHref, labelOf, type Work } from "@/lib/works";
import { useWorkParam } from "@/lib/useWorkParam";

// The viewer (Radix dialog + framer-motion) renders nothing until a work opens, so its code
// loads after the room hydrates instead of delaying the first paint.
const WorkViewer = dynamic(() => import("@/components/WorkViewer"), { ssr: false });

// Eight stories a page keeps the room to a walk, not a scroll marathon
const PER_PAGE = 8;

export default function CommercialClient({ works }: { works: Work[] }) {
  const { index, open, close } = useWorkParam(works);
  const { page, pages, start, end } = usePage(works.length, PER_PAGE);

  return (
    <>
      <header className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-24 md:pt-24">
        <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Commercial</h1>
        <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
          Commissioned stories for people, homes and makers across Indonesia, photographed with the same
          patience as my own work.
        </p>
      </header>

      <section id="works" aria-label="Works" className="mx-auto max-w-[1600px] scroll-mt-20 px-5 pb-24 md:scroll-mt-24 md:px-8 md:pb-32">
        <ol start={start + 1}>
          {works.slice(start, end).map((w, n) => {
            const i = start + n;
            const flip = n % 2 === 1;
            return (
              <li key={w.id} className="grid gap-6 border-t border-rule py-12 md:grid-cols-12 md:gap-8 md:py-20">
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`Open ${w.title}`}
                  className={`group relative block aspect-[3/2] cursor-pointer overflow-hidden bg-paper-deep md:col-span-8 ${
                    flip ? "md:order-2 md:col-start-5" : ""
                  }`}
                >
                  <Photo
                    src={w.cover}
                    blurDataURL={w.blur}
                    alt=""
                    fill
                    sizes="(max-width: 768px) calc(100vw - 40px), 66vw"
                    preload={n === 0}
                    fetchPriority={n === 0 ? "high" : undefined}
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                </button>

                <div className={`flex flex-col md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
                  <h2 className="font-serif text-[1.875rem] leading-tight md:text-[2.25rem]">{w.title}</h2>
                  <p className="label mt-1 text-base text-muted">
                    {[labelOf(w), w.client].filter(Boolean).join(" · ")}
                  </p>
                  {w.story && <p className="mt-6 line-clamp-6 max-w-[32rem]">{w.story.split(/\n\n+/)[0]}</p>}
                  <div className="label mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base md:mt-auto md:pt-8">
                    <button type="button" onClick={() => open(i)} className="cursor-pointer underline decoration-pink underline-offset-4 hover:text-pink-deep">
                      View {w.images.length > 1 ? `${w.images.length} photographs` : "the photograph"}
                    </button>
                    <a href={inquiryHref(`A project like "${w.title}"`)} className="underline decoration-rule underline-offset-4 hover:text-pink-deep">
                      Ask about a similar project
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <Pagination page={page} pages={pages} anchor="works" />
      </section>

      <WorkViewer works={works} index={index} onChange={open} onClose={close} />
    </>
  );
}
