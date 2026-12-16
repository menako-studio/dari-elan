"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Trimmed to start at 0:19 of the original track (public/musics, made with ffmpeg -ss 19)
const TRACK = { title: "Nujabes, Luv (sic) pt5", src: "/musics/nujabes-luv-sic-pt5.mp3" };

/**
 * Room sound for Personal work only. It starts on entering the room; browsers that block sound
 * before the visitor has touched the page get it on their first click or key press instead.
 * Once the visitor turns it off, it stays off for the visit.
 */
export default function AmbientAudioPlayer() {
  const pathname = usePathname();
  const inRoom = pathname.startsWith("/personal-project");
  const audio = useRef<HTMLAudioElement | null>(null);
  const mutedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  // One element for the whole visit; its own events drive the UI.
  useEffect(() => {
    const el = new Audio(TRACK.src);
    el.loop = true;
    el.preload = "none";
    el.volume = 0.6;
    el.onplay = () => setPlaying(true);
    el.onpause = () => setPlaying(false);
    audio.current = el;
    return () => el.pause();
  }, []);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (!inRoom) return el.pause();
    if (mutedByVisitor.current) return;

    const start = () => {
      if (!mutedByVisitor.current) el.play().catch(() => {});
    };
    const firstGesture = ["pointerdown", "keydown"] as const;
    el.play().catch(() => firstGesture.forEach((t) => window.addEventListener(t, start, { once: true })));
    return () => firstGesture.forEach((t) => window.removeEventListener(t, start));
  }, [inRoom]);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    mutedByVisitor.current = playing;
    if (playing) el.pause();
    else el.play().catch(() => {});
  };

  if (!inRoom) return null;

  return (
    <div className="label fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 flex items-center gap-4 border border-rule bg-paper/95 px-4 py-2.5 text-[0.9375rem] backdrop-blur-sm">
      {/* pointerdown here must not count as the "first gesture" that turns the sound on */}
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={toggle}
        aria-pressed={playing}
        className="cursor-pointer hover:text-pink-deep"
      >
        {playing ? "Sound on" : "Sound off"}
      </button>
      {playing && (
        <span className="max-w-[13rem] truncate text-muted" aria-live="polite">
          {TRACK.title}
        </span>
      )}
    </div>
  );
}
