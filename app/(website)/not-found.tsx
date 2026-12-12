import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-5 py-24">
      <p className="label text-base text-muted">404</p>
      <h1 className="mt-3 font-serif text-[2.75rem] leading-tight">This room is empty.</h1>
      <p className="mt-4 text-muted">The page you were looking for has moved or never hung on these walls.</p>
      <Link href="/" className="label mt-8 self-start border border-ink px-5 py-2.5 text-base hover:bg-ink hover:text-paper">
        Back to the entrance
      </Link>
    </div>
  );
}
