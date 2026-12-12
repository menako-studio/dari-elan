"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const PLAYLIST = [
  { title: "a new place", src: "/musics/mimi_bay_a_new_place.mp3" },
  { title: "columbia road", src: "/musics/mimi_bay-columbia_road.mp3" },
  { title: "u know me so well", src: "/musics/mimi_bay-u_know_me_so_well.mp3" },
];

/** Room sound for Personal work only. Silent until the visitor asks for it. */
export default function AmbientAudioPlayer() {
  const pathname = usePathname();
  const inRoom = pathname.startsWith("/personal-project");
  const audio = useRef<HTMLAudioElement | null>(null);
  const trackRef = useRef(0);
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);

  // One element for the whole visit; its own events drive the UI.
  useEffect(() => {
    const el = new Audio();
    el.preload = "none";
    el.onplay = () => setPlaying(true);
    el.onpause = () => setPlaying(false);
    el.onended = () => load((trackRef.current + 1) % PLAYLIST.length);
    audio.current = el;
    return () => el.pause();
  }, []);

  // Leaving the room stops the sound.
  useEffect(() => {
    if (!inRoom) audio.current?.pause();
  }, [inRoom]);

  function load(i: number) {
    const el = audio.current;
    if (!el) return;
    trackRef.current = i;
    setTrack(i);
    el.src = PLAYLIST[i].src;
    el.play().catch(() => {});
  }

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (playing) el.pause();
    else if (el.src) el.play().catch(() => {});
    else load(track);
  };

  if (!inRoom) return null;

  return (
    <div className="label fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 flex items-center gap-4 border border-rule bg-paper/95 px-4 py-2.5 text-[0.9375rem] backdrop-blur-sm">
      <button type="button" onClick={toggle} aria-pressed={playing} className="cursor-pointer hover:text-pink-deep">
        {playing ? "Sound on" : "Sound off"}
      </button>
      {playing && (
        <>
          <span className="max-w-[11rem] truncate text-muted" aria-live="polite">
            mimi bay, {PLAYLIST[track].title}
          </span>
          <button type="button" onClick={() => load((track + 1) % PLAYLIST.length)} className="cursor-pointer hover:text-pink-deep">
            Next
          </button>
        </>
      )}
    </div>
  );
}
