"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-5 py-24">
      <h1 className="font-serif text-[2.75rem] leading-tight">This room didn&rsquo;t load.</h1>
      <p className="mt-4 text-muted">Something went wrong on our side. Try again, or go back to the entrance.</p>
      <div className="label mt-8 flex gap-4 text-base">
        <button type="button" onClick={reset} className="cursor-pointer bg-ink px-5 py-2.5 text-paper hover:bg-ink/85">
          Try again
        </button>
        <Link href="/" className="border border-ink px-5 py-2.5 hover:bg-ink hover:text-paper">
          Back to the entrance
        </Link>
      </div>
    </div>
  );
}
