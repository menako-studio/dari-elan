import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, dateOf, langOf, titleOf } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return post ? { title: titleOf(post), description: post.excerpt } : {};
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params;
  const i = POSTS.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = POSTS[i];
  // Newest first: the next entry in time is the one before it in the list
  const newer = POSTS[i - 1];
  const older = POSTS[i + 1];

  return (
    <article lang={langOf(post)} className="mx-auto max-w-[1600px] px-5 pb-28 pt-16 md:px-8 md:pt-24">
      <Link lang="en" href="/journal" className="label text-base underline decoration-rule underline-offset-4 hover:text-pink-deep">
        Journal
      </Link>
      <header className="mt-10 max-w-[44rem]">
        <h1 className="font-serif text-[2.5rem] leading-[1.1] md:text-[3.5rem]">{titleOf(post)}</h1>
        <time lang="en" dateTime={post.date} className="label mt-4 block text-base text-muted">
          {dateOf(post)}
        </time>
      </header>

      <div className="mt-12 max-w-[36rem] space-y-5 whitespace-pre-line md:mt-16">
        {post.paragraphs.map((para, n) => (
          <p key={n}>{para}</p>
        ))}
      </div>

      <p lang="en" className="label mt-12 text-[0.9375rem] text-muted">
        First written on{" "}
        <a href={post.source} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:text-pink-deep">
          Elan&rsquo;s WordPress
        </a>
        , with its photographs.
      </p>

      <nav lang="en" aria-label="More entries" className="label mt-20 grid gap-6 border-t border-rule pt-6 text-base md:grid-cols-2">
        {older ? (
          <Link href={`/journal/${older.slug}`} className="group">
            <span className="block text-muted">Earlier</span>
            <span lang={langOf(older)} className="font-serif text-[1.375rem] group-hover:text-pink-deep">{titleOf(older)}</span>
          </Link>
        ) : <span />}
        {newer && (
          <Link href={`/journal/${newer.slug}`} className="group md:text-right">
            <span className="block text-muted">Later</span>
            <span lang={langOf(newer)} className="font-serif text-[1.375rem] group-hover:text-pink-deep">{titleOf(newer)}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
