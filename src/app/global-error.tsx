"use client";

import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center font-serif text-neutral-100 antialiased">
        <title>Something went wrong | Little Grimoire</title>
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-full border-2 border-gold text-xl font-bold text-gold"
        >
          !
        </span>

        <p className="mt-6 text-sm tracking-widest text-gold uppercase">
          The grimoire won&apos;t open
        </p>
        <h1 className="mt-2 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-4 max-w-md leading-relaxed text-neutral-300">
          An unexpected error stopped the page from loading. Please try again.
        </p>

        <div className="mt-8 flex w-full max-w-md justify-center border-t border-blood pt-8">
          <button
            type="button"
            onClick={() => retry()}
            className="rounded bg-blood px-4 py-2 font-semibold text-neutral-100 transition-colors hover:bg-blood/80"
          >
            Try again
          </button>
        </div>

        {digest && (
          <p className="mt-6 text-xs text-neutral-400">Error code: {digest}</p>
        )}
      </body>
    </html>
  );
}
