import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { getPrints } from "@/lib/data";
import { inquiryHref } from "@/lib/works";

export const revalidate = 60;
export const metadata: Metadata = { title: "Prints" };

// Wall space each print hangs in on desktop; prints of unknown shape fill it
const WALL = 4 / 5;

export default async function ShopPage() {
  const prints = await getPrints();

  return (
    <>
      <header className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-20 md:pt-24">
        <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Prints</h1>
        <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
          Photographs from the archive. Write to Elan for sizes, paper and availability.
        </p>
      </header>

      <ul className="mx-auto grid max-w-[1600px] gap-x-8 gap-y-16 px-5 pb-28 md:grid-cols-3 md:px-8">
        {prints.map((p) => (
          <li key={p.id} className="flex flex-col">
            {/* Every print hangs on the same bottom line; its mat is the same width on all four sides */}
            <div className="flex items-end justify-center md:aspect-[4/5]">
              <div
                className="bg-paper-deep p-5 md:p-8"
                style={{ width: `${Math.min(1, (p.ratio ?? WALL) / WALL) * 100}%` }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: p.ratio ?? WALL }}>
                  <Photo
                    src={p.image}
                    blurDataURL={p.blur}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) calc(100vw - 80px), 33vw"
                    className={p.ratio ? "object-cover" : "object-contain"}
                  />
                </div>
              </div>
            </div>
            <h2 className="mt-5 font-serif text-[1.625rem] leading-tight">{p.title}</h2>
            {p.format && <p className="label mt-1.5 text-[0.9375rem] text-muted">{p.format}</p>}
            {p.description && <p className="mt-2 text-muted">{p.description}</p>}
            {p.price && <p className="label mt-2 text-base">{p.price}</p>}
            <a
              href={p.link || inquiryHref(`Print inquiry: ${p.title}`)}
              {...(p.link ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="label mt-5 self-start border border-ink px-5 py-2.5 text-base transition-colors hover:bg-ink hover:text-paper"
            >
              {p.link ? "View in store" : "Ask about this print"}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
