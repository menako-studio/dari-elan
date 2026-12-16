import type { Metadata } from "next";
import Link from "next/link";
import { POSTS, dateOf, langOf, titleOf } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Elan's journal: beliefs and small views from ordinary days.",
};

export default function JournalPage() {
  const years = [...new Set(POSTS.map((p) => p.date.slice(0, 4)))];

  return (
    <>
      <header className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-20 md:pt-24">
        <h1 className="font-serif text-[2.75rem] leading-none md:col-span-6 md:text-[4.5rem]">Journal</h1>
        <p className="max-w-[34rem] text-muted md:col-span-5 md:col-start-8 md:self-end">
          What I believe, and how ordinary days look from where I stand. Written since 2015, mostly in Bahasa
          Indonesia.
        </p>
      </header>

      <div className="mx-auto max-w-[1600px] px-5 pb-28 md:px-8">
        {years.map((year) => (
          <section key={year} aria-labelledby={`y${year}`} className="grid border-t border-rule md:grid-cols-12">
            <h2 id={`y${year}`} className="pt-6 font-serif text-[2rem] leading-none md:col-span-3 md:sticky md:top-28 md:self-start md:pt-8">
              {year}
            </h2>
            <ul className="md:col-span-8 md:col-start-5">
              {POSTS.filter((p) => p.date.startsWith(year)).map((p) => (
                <li key={p.slug} className="border-b border-rule last:border-b-0">
                  <Link href={`/journal/${p.slug}`} className="group block py-6 md:py-8">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span lang={langOf(p)} className="font-serif text-[1.625rem] leading-tight group-hover:text-pink-deep">
                        {titleOf(p)}
                      </span>
                      <time dateTime={p.date} className="label text-[0.9375rem] tabular-nums text-muted">
                        {dateOf(p)}
                      </time>
                    </span>
                    <span lang={langOf(p)} className="mt-2 block max-w-[40rem] text-muted">
                      {p.excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
