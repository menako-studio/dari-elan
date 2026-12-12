import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { getPrints, inquiryHref } from "@/lib/works";

export const revalidate = 60;
export const metadata: Metadata = { title: "Prints" };

export default async function ShopPage() {
  const prints = await getPrints();

  return (
    <>
      <header className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-20 md:pt-24">
        <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Prints</h1>
        <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
          Photographs from the archive, printed to order. Write to Elan for sizes, paper and availability.
        </p>
      </header>

      <ul className="mx-auto grid max-w-[1600px] gap-x-8 gap-y-16 px-5 pb-28 md:grid-cols-3 md:px-8">
        {prints.map((p) => (
          <li key={p.id} className="flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
              <Photo
                src={p.image}
                blurDataURL={p.blur}
                style={{ objectFit: "contain", backgroundOrigin: "content-box" }} // keep the blur preview inside the mat
                alt={p.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain p-6 md:p-10"
              />
            </div>
            <h2 className="mt-5 font-serif text-[1.625rem] leading-tight">{p.title}</h2>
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
