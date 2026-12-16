"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import Brandmark from "@/components/Brandmark";
import { inquiryHref, labelOf, type Work } from "@/lib/works";

interface Props {
  works: Work[];
  /** Index into works of the open series, or -1 when closed. */
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Single-frame exhibition viewer: one photograph at a time, words on the wall edges.
 * Next steps through the frames of a series, then on into the next series.
 */
export default function WorkViewer({ works, index, onChange, onClose }: Props) {
  const work = works[index];
  // State is tagged with its series: a new series opens on frame 1 with the story folded.
  const [pos, setPos] = useState({ index, frame: 0, story: false });
  const own = pos.index === index;
  const frame = own ? pos.frame : 0;
  const storyOpen = own && pos.story;
  const setFrame = (f: number) => setPos({ index, frame: f, story: storyOpen });
  const setStoryOpen = (open: boolean) => setPos({ index, frame, story: open });

  const total = work?.images.length ?? 0;

  const next = () => {
    if (frame < total - 1) setFrame(frame + 1);
    else if (index < works.length - 1) onChange(index + 1);
  };

  const back = () => {
    if (frame > 0) setFrame(frame - 1);
    else if (index > 0) {
      // Retrace Next: arrive on the previous series' last frame
      setPos({ index: index - 1, frame: works[index - 1].images.length - 1, story: false });
      onChange(index - 1);
    }
  };

  const contentRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const atStart = index <= 0 && frame === 0;
  const atEnd = index >= works.length - 1 && frame >= total - 1;
  const src = work?.images[frame] ?? work?.cover;

  return (
    <Dialog.Root open={!!work} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Content
          ref={contentRef}
          tabIndex={-1}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            // Focus the wall, not "Index": arrows work at once, Tab still reaches the controls
            e.preventDefault();
            contentRef.current?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") back();
          }}
          className="fixed inset-0 z-[70] bg-paper text-ink outline-none"
        >
          {work && (
            <div className="label grid h-[100svh] grid-rows-[auto_1fr_auto] gap-4 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-[0.9375rem] md:px-8 md:pt-6 md:pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <Dialog.Close className="cursor-pointer py-2 hover:text-pink-deep">Index</Dialog.Close>
                <nav aria-label="Frames" className="flex gap-5">
                  <button type="button" onClick={back} disabled={atStart} className="cursor-pointer py-2 hover:text-pink-deep disabled:cursor-default disabled:text-muted/50">
                    Back
                  </button>
                  <button type="button" onClick={next} disabled={atEnd} className="cursor-pointer py-2 hover:text-pink-deep disabled:cursor-default disabled:text-muted/50">
                    Next
                  </button>
                </nav>
              </div>

              {/* The wall: click or swipe; left half goes back, right half goes on */}
              <div
                className="relative min-h-0"
                onTouchStart={(e) => {
                  touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                }}
                onTouchEnd={(e) => {
                  const start = touch.current;
                  touch.current = null;
                  if (!start) return;
                  const dx = e.changedTouches[0].clientX - start.x;
                  const dy = e.changedTouches[0].clientY - start.y;
                  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                    if (dx < 0) next();
                    else back();
                  }
                }}
              >
                {/* Sits behind the photograph, so it shows only until the frame has arrived */}
                <div aria-hidden className="absolute inset-0 grid place-items-center">
                  <Brandmark className="mark-loading h-12 w-auto text-pink" />
                </div>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={src}
                      alt={`${work.title}, frame ${frame + 1} of ${total}`}
                      fill
                      sizes="(max-width: 768px) calc(100vw - 40px), 86vw"
                      // Rendered in the browser only, so a <head> preload would come too late
                      loading="eager"
                      fetchPriority="high"
                      placeholder={frame === 0 && work.blur ? "blur" : "empty"}
                      blurDataURL={frame === 0 ? work.blur : undefined}
                      style={{ objectFit: "contain" }} // also sizes the blur preview to the photo
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
                <button type="button" aria-label="Previous frame" onClick={back} disabled={atStart} className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize disabled:cursor-default" />
                <button type="button" aria-label="Next frame" onClick={next} disabled={atEnd} className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize disabled:cursor-default" />

                <AnimatePresence>
                  {storyOpen && work.story && (
                    <motion.div
                      id="work-story"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-0 left-0 z-10 max-h-full w-full max-w-[36rem] overflow-y-auto border border-rule bg-paper p-6 font-serif text-[1.1875rem] leading-relaxed md:p-8"
                    >
                      {work.story.split(/\n\n+/).map((p) => (
                        <p key={p} className="mb-4 last:mb-0">
                          {p}
                        </p>
                      ))}
                      <a href={inquiryHref(`About "${work.title}"`)} className="label mt-6 inline-block text-[0.9375rem] underline hover:text-pink-deep">
                        Write to Elan about this work
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-end justify-between gap-6">
                <div>
                  <Dialog.Title className="font-serif text-[1.375rem] font-medium leading-tight">
                    {work.title}
                  </Dialog.Title>
                  <p className="text-muted">
                    {[labelOf(work), work.client].filter(Boolean).join(" · ")}
                  </p>
                  {work.story && (
                    <button
                      type="button"
                      aria-expanded={storyOpen}
                      aria-controls="work-story"
                      onClick={() => setStoryOpen(!storyOpen)}
                      className="mt-1 cursor-pointer py-1.5 underline hover:text-pink-deep"
                    >
                      {storyOpen ? "Story –" : "Story +"}
                    </button>
                  )}
                </div>
                <p className="shrink-0 tabular-nums text-muted" aria-live="polite">
                  {frame + 1} / {total}
                </p>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
