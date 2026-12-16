/**
 * dari elan brandmark (botanical lino stamp), traced 1:1 from
 * public/images/darielan-brandmark-pink.svg. Colour comes from `currentColor`:
 * BIM allows Nostalgia Pink, black or white only.
 * Drawn as a CSS mask over public/images/brandmark-mask.svg, so its 21 KB of paths are
 * fetched and cached once instead of being inlined into every page and the JS bundle.
 */
export default function Brandmark({ className = "h-8 w-auto text-pink" }: { className?: string }) {
  return <span aria-hidden="true" className={`brandmark inline-block aspect-[76.39/95.2] bg-current ${className}`} />;
}
