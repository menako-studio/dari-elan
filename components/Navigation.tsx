"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import Brandmark from "@/components/Brandmark";
import { CONTACT_EMAIL } from "@/lib/works";

const LINKS = [
  { href: "/commercial", label: "Commercial" },
  { href: "/personal-project", label: "Personal" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Prints" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const home = pathname === "/";
  // Home opens on a full-bleed photograph: the header floats over it in white (BIM background control)
  // and settles onto paper once the visitor scrolls past it.
  const overPhoto = home && !open && !pastHero;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  return (
    <header
      className={`label z-50 w-full border-b text-[0.9375rem] transition-colors duration-500 ${
        home ? "fixed inset-x-0 top-0" : "sticky top-0"
      } ${overPhoto ? "border-transparent text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]" : "border-rule bg-paper/95 text-ink backdrop-blur-sm"}`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-8">
        <Link href="/" onClick={() => setOpen(false)} aria-label="dari elan, home" className="relative z-10 transition-opacity hover:opacity-70">
          <BrandLogo className="h-7 w-auto md:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors ${active ? "underline decoration-pink" : ""} ${
                  overPhoto ? "hover:text-white/70" : "hover:text-pink-deep"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={`border px-4 py-2 transition-colors ${
              overPhoto ? "border-white/70 hover:bg-white hover:text-ink" : "border-ink hover:bg-ink hover:text-paper"
            }`}
          >
            Work with Elan
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative z-10 cursor-pointer py-2 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 flex flex-col bg-paper px-5 pb-8 pt-24 text-ink md:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-rule py-4 font-serif text-[2rem] leading-tight hover:text-pink-deep"
              >
                {label}
              </Link>
            ))}
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} onClick={() => setOpen(false)} className="mt-8 self-start border border-ink px-5 py-3 text-base">
            Work with Elan
          </a>
          <div className="mt-auto flex items-end justify-between">
            <p className="max-w-[16rem] font-serif text-lg italic text-muted">
              to be the link between humans and memories.
            </p>
            <Brandmark className="h-10 w-auto text-pink" />
          </div>
        </div>
      )}
    </header>
  );
}
