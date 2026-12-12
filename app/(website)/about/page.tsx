import type { Metadata } from "next";
import Image from "next/image";
import BrandLogo from "@/components/BrandLogo";
import Brandmark from "@/components/Brandmark";
import Photo from "@/components/Photo";
import { LOCAL_BLUR } from "@/lib/blur";
import { CONTACT_EMAIL } from "@/lib/works";

export const metadata: Metadata = { title: "About" };

const APPROACH = [
  {
    title: "Human connection",
    body: "Photography is never about extracting an image; it is about building mutual stillness. Before releasing the shutter, I listen to the natural cadence of the person and the place.",
  },
  {
    title: "Light and tone",
    body: "Shadow is not the absence of light, but its co-author. I work with soft, natural light so the photographs feel like quiet, lingering memories.",
  },
  {
    title: "Space",
    body: "I watch how a room, a wall or a horizon holds the body. Every line is composed to give the moment room to breathe.",
  },
];

const ELSEWHERE = [
  { href: "https://www.instagram.com/elanbudikusumah", label: "Instagram", handle: "@elanbudikusumah" },
  { href: "https://www.behance.net/elanobrokoli", label: "Behance", handle: "elanobrokoli" },
  { href: "https://www.linkedin.com/in/elan-budikusumah-764072140/", label: "LinkedIn", handle: "Elan Budikusumah" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[70svh] min-h-[420px] w-full overflow-hidden bg-ink">
        <Image
          src="/images/slowly.jpg"
          alt="Light moving across dark water"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={LOCAL_BLUR["/images/slowly.jpg"]}
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        {/* BIM placement B: wordmark lower-left of the photograph */}
        <BrandLogo className="absolute bottom-8 left-5 h-10 w-auto text-white md:bottom-12 md:left-8 md:h-14" />
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-7">
          <Brandmark className="mb-8 h-14 w-auto text-pink" />
          <h1 className="max-w-[20ch] font-serif text-[2.25rem] leading-[1.15] md:text-[3.25rem]">
            &ldquo;to be the link between humans and memories.&rdquo;
          </h1>
        </div>
        <div className="max-w-[36rem] space-y-5 md:col-span-5 md:pt-24">
          <p>
            Hi, I&rsquo;m Elan Budikusumah, a photographer based in Bali, Indonesia, and a visual storyteller
            dedicated to quiet observation. Most days you will find me documenting human gestures, homes and
            light.
          </p>
          <p>
            Every project begins with listening: understanding what needs to be held in a photograph before
            turning the lens toward the light.
          </p>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-deep/50">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:grid-cols-3 md:gap-16 md:px-8 md:py-28">
          <h2 className="sr-only">How I work</h2>
          {APPROACH.map((a) => (
            <div key={a.title}>
              <h3 className="font-serif text-[1.75rem] leading-tight">{a.title}</h3>
              <p className="mt-4 text-muted">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] items-end gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <figure className="md:col-span-4">
          {/* Source portrait is 276px: never shown larger than that */}
          <div className="relative aspect-square w-full max-w-[276px] overflow-hidden bg-paper-deep">
            <Photo src="/images/elan.jpeg" alt="Elan Budikusumah" fill sizes="276px" className="object-cover" />
          </div>
          <figcaption className="label mt-3 text-muted">Elan Budikusumah</figcaption>
        </figure>
        <div className="md:col-span-7 md:col-start-6">
          <h2 className="font-serif text-[2rem] leading-tight md:text-[2.75rem]">Let&rsquo;s make something to remember.</h2>
          <p className="mt-5 max-w-[34rem] text-muted">
            Based between Ubud and Canggu, available across Indonesia and beyond. Tell me about the people, the
            place and the feeling you want to keep.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="label mt-8 inline-block border border-ink px-6 py-3 text-base transition-colors hover:bg-ink hover:text-paper"
          >
            Write to Elan
          </a>
          <ul className="label mt-12 grid gap-3 border-t border-rule pt-6 text-base sm:grid-cols-3">
            {ELSEWHERE.map((e) => (
              <li key={e.href}>
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="group block hover:text-pink-deep">
                  <span className="block">{e.label}</span>
                  <span className="text-muted group-hover:text-pink-deep">{e.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
