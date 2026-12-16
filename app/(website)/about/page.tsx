import type { Metadata } from "next";
import Image from "next/image";
import Brandmark from "@/components/Brandmark";
import Photo from "@/components/Photo";
import { LOCAL_BLUR } from "@/lib/blur";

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

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[70svh] min-h-[420px] w-full overflow-hidden bg-ink">
        <Image
          src="/images/slowly.jpg"
          alt="Light moving across dark water"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          blurDataURL={LOCAL_BLUR["/images/slowly.jpg"]}
          className="object-cover"
        />
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-6">
          <Brandmark className="mb-8 h-14 w-auto text-pink" />
          <h1 className="font-serif text-[2.25rem] leading-[1.15] md:text-[3.25rem]">
            Hi, I&rsquo;m Elan Budikusumah.
          </h1>
          <p className="label mt-4 text-base text-muted">Photographer and visual storyteller in Denpasar, Bali</p>
          {/* Source portrait is 276px: never shown larger than that */}
          <div className="relative mt-12 aspect-square w-full max-w-[276px] overflow-hidden bg-paper-deep">
            <Photo src="/images/elan.jpeg" alt="Portrait of Elan Budikusumah" fill sizes="276px" className="object-cover" />
          </div>
        </div>
        {/* Top aligns with the heading, below the brandmark */}
        <div className="max-w-[36rem] space-y-5 md:col-span-5 md:col-start-8 md:pt-22">
          <p>
            I am a feeler. Things reach me before I can name them: a look held a second too long, the light on a
            kitchen wall, the quiet after people leave a room. That is where my photographs begin, not with the
            camera but with what a moment does to the heart.
          </p>
          <p>
            And when I care, I care with my whole heart. For more than ten years I have photographed and filmed
            people, homes, food and brands, and every time I give the work all of it, so the people in front of
            my lens feel safe enough to be themselves.
          </p>
          <p>
            Every project begins with listening: understanding what emotion needs to be held in physical form
            before turning the lens toward the light.
          </p>
        </div>
      </section>

      <section className="border-t border-rule bg-paper-deep/50">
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

      <section aria-labelledby="the-mark" className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-36">
        <div className="flex justify-center md:col-span-5">
          <Brandmark className="h-56 w-auto text-pink md:h-72" />
        </div>
        <div className="max-w-[36rem] md:col-span-6 md:col-start-7">
          <h2 id="the-mark" className="font-serif text-[2rem] leading-[1.2] md:text-[2.625rem]">
            Nine petals
          </h2>
          <div className="mt-6 space-y-5">
            <p>
              The mark of dari elan is a flower cut into lino and pressed by hand. It has nine petals, and each
              one is a phase of life: the ones I have lived through, the one I am in now, and the ones still
              waiting.
            </p>
            <p className="text-muted">
              None of them is the whole flower on its own. That is how I see the people I photograph too: every
              portrait is one petal of a longer story.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
