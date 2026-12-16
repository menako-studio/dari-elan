import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, EB_Garamond } from "next/font/google";
import Navigation from "@/components/Navigation";
import AmbientAudioPlayer from "@/components/AmbientAudioPlayer";
import BrandLogo from "@/components/BrandLogo";
import Brandmark from "@/components/Brandmark";
import { generatePersonJsonLd } from "@/lib/json-ld";
import { CONTACT_EMAIL } from "@/lib/works";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap",
  style: ["normal", "italic"],
});

const description =
  "dari elan: photographs by Elan Budikusumah, Bali. To be the link between humans and memories.";

// Draw under Android's gesture bar and the iPhone home indicator, so the bar shows the page instead of a
// strip of the root background; bottom-edge content pads itself with env(safe-area-inset-bottom)
export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  title: { default: "dari elan · Elan Budikusumah, photographer", template: "%s · dari elan" },
  description,
  metadataBase: new URL("https://darielan.com"),
  icons: { icon: "/images/darielan-brandmark-pink.svg", apple: "/images/darielan-brandmark-pink.svg" },
  openGraph: {
    title: "dari elan · Elan Budikusumah, photographer",
    description,
    url: "https://darielan.com",
    siteName: "dari elan",
    images: [{ url: "/api/og?title=dari%20elan&category=Photography", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Load curtain: lifts (html.loaded) when the page and its first photograph have loaded, but not before a minimum
// time (1.4s on a first visit, 0.6s on later loads) so it reads as intent, and never later than 8s.
const introScript = `(function(){var d=document.documentElement,t0=Date.now(),seen=0,done=0;try{seen=sessionStorage.getItem('de-intro');sessionStorage.setItem('de-intro','1')}catch(e){}var min=seen?600:1400;function lift(){if(done)return;done=1;setTimeout(function(){d.classList.add('loaded')},Math.max(0,min-(Date.now()-t0)))}if(document.readyState==='complete')lift();else addEventListener('load',lift);setTimeout(lift,8000)})();`;
// Rooms are rendered once, at page 1: a link to a later page hides the works until that page has replaced it
const pagedScript = `if(/[?&]page=([2-9]|\\d\\d)/.test(location.search))document.documentElement.classList.add('paged');`;
// Marks a .develop photo as arrived the moment it loads, so it never waits for React to hydrate
// A failed photo is marked too, so its loader stops instead of spinning forever.
const developScript = `['load','error'].forEach(function(n){document.addEventListener(n,function(e){var t=e.target;if(t.classList&&t.classList.contains('develop'))t.setAttribute('data-loaded',e.type==='load'?'true':'error')},true)});`;

const ELSEWHERE = [
  { href: "https://www.instagram.com/elanbudikusumah", label: "Instagram" },
  { href: "https://www.behance.net/elanobrokoli", label: "Behance" },
  { href: "https://www.linkedin.com/in/elan-budikusumah-764072140/", label: "LinkedIn" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${garamond.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript + pagedScript + developScript }} />
        <noscript>
          <style>{`.develop{opacity:1;filter:none}.intro-curtain{display:none}:has(>.develop)::after{display:none}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonJsonLd()) }}
        />
      </head>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-paper text-ink">
        <div className="intro-curtain" role="status">
          <div className="flex flex-col items-center gap-6">
            <Brandmark className="mark-loading h-20 w-auto text-pink" />
            <p className="font-serif text-xl italic">to be the link between humans and memories.</p>
            <span className="sr-only">Loading</span>
          </div>
        </div>

        <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-paper focus:px-3 focus:py-2">
          Skip to content
        </a>

        <Navigation />
        <main id="main" className="grow">
          {children}
        </main>
        <AmbientAudioPlayer />

        <footer id="site-footer" className="border-t border-rule">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
            <div className="md:col-span-7">
              <p className="max-w-[18ch] font-serif text-[2rem] leading-[1.15] md:text-[2.75rem]">
                Have a story you would like kept?
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="label mt-6 inline-block text-base underline decoration-pink underline-offset-4 hover:text-pink-deep md:text-lg"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <nav aria-label="Rooms" className="label text-[0.9375rem] md:col-span-2">
              <p className="mb-3 text-muted">Rooms</p>
              <ul className="space-y-2">
                <li><Link href="/commercial" className="hover:text-pink-deep">Commercial</Link></li>
                <li><Link href="/personal-project" className="hover:text-pink-deep">Personal</Link></li>
                <li><Link href="/film" className="hover:text-pink-deep">Film</Link></li>
                <li><Link href="/journal" className="hover:text-pink-deep">Journal</Link></li>
                <li><Link href="/about" className="hover:text-pink-deep">About</Link></li>
                <li><Link href="/shop" className="hover:text-pink-deep">Prints</Link></li>
              </ul>
            </nav>
            <nav aria-label="Elsewhere" className="label text-[0.9375rem] md:col-span-3">
              <p className="mb-3 text-muted">Elsewhere</p>
              <ul className="space-y-2">
                {ELSEWHERE.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-pink-deep">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="label mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 border-t border-rule px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-muted md:px-8">
            <div className="flex items-center gap-4">
              <BrandLogo className="h-[25px] w-auto text-ink" />
              <span>© {new Date().getFullYear()} Elan Budikusumah</span>
            </div>
            <span>Denpasar, Bali, Indonesia</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
