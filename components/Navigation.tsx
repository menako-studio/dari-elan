"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import Brandmark from "@/components/Brandmark";
import { CONTACT_EMAIL } from "@/lib/works";

const LINKS = [
  { href: "/commercial", label: "Commercial" },
  { href: "/personal-project", label: "Personal" },
  { href: "/film", label: "Film" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Prints" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // True once the page's full-bleed photograph ([data-hero], Home) has scrolled out from under the header
  const [pastHero, setPastHero] = useState(false);
  // The footer repeats the rooms and the contact line: once it shows, the header steps aside
  const [atFooter, setAtFooter] = useState(false);
  // Home opens on a full-bleed photograph: the header floats over it in white (BIM background control)
  // and settles onto paper once the visitor scrolls past it. Whether a hero exists is read from the DOM in
  // globals.css (.site-header), never from usePathname: the prerendered "/" on Vercel does not report "/",
  // and React does not repair a mismatched className on hydration, so the first paint came out wrong.
  const solid = open || pastHero;

  const headerRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    // While the menu is open only the header and the sheet are reachable
    const behind = [...document.body.children].filter(
      (el) => el !== headerRef.current && el !== sheetRef.current,
    ) as HTMLElement[];
    behind.forEach((el) => (el.inert = true));
    sheetRef.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("[data-hero]");
      const r = hero?.getBoundingClientRect();
      // A hero with no height has not been laid out yet: not "scrolled past"
      setPastHero(!!r && r.height > 0 && r.bottom <= 80);
    };
    onScroll();
    const raf = requestAnimationFrame(onScroll); // once layout has settled after hydration
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        ref={headerRef}
        inert={atFooter && !open}
        data-solid={solid || undefined}
        className={`site-header label sticky inset-x-0 top-0 z-50 w-full border-b border-rule bg-paper/95 text-[0.9375rem] text-ink backdrop-blur-sm transition-[color,background-color,border-color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          atFooter && !open ? "-translate-y-full" : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/" onClick={() => setOpen(false)} aria-label="dari elan, home" className="relative z-10 transition-opacity hover:opacity-70">
            <BrandLogo className="h-7 w-auto md:h-8" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {LINKS.map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link py-2 transition-colors hover:text-pink-deep ${active ? "underline decoration-pink" : ""}`}
                >
                  {label}
                </Link>
              );
            })}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="nav-cta border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-paper"
            >
              Work with Elan
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-10 cursor-pointer py-2 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise trap this fixed sheet inside the header box */}
      {open && (
        <div
          ref={sheetRef}
          id="mobile-menu"
          className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-paper px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-24 text-ink lg:hidden"
        >
          <nav aria-label="Main" className="flex flex-col">
            {LINKS.map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="border-b border-rule py-4 font-serif text-[2rem] leading-tight hover:text-pink-deep"
                >
                  <span className={active ? "underline decoration-pink decoration-2 underline-offset-8" : ""}>
                    {label}
                  </span>
                </Link>
              );
            })}
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} onClick={() => setOpen(false)} className="mt-8 self-start border border-ink px-5 py-3 font-sans text-base">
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
    </>
  );
}
