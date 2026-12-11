"use client";

import Link from "next/link";

export default function ErrorPage({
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
    <section className="flex flex-col items-center text-center">
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full border-2 border-gold text-xl font-bold text-gold"
      >
        !
      </span>

      <p className="mt-6 text-sm tracking-widest text-gold uppercase">
        A spell has failed
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-100">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-neutral-300">
        We couldn&apos;t load the grimoire right now. Please try again in a
        moment.
      </p>

      <div className="mt-8 flex w-full flex-col items-center gap-4 border-t border-blood pt-8 sm:flex-row sm:justify-center sm:gap-8">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded bg-blood px-4 py-2 font-semibold text-neutral-100 transition-colors hover:bg-blood/80"
        >
          Try again
        </button>
        <Link
          href="/"
          className="text-sm tracking-widest text-gold uppercase transition-colors hover:text-neutral-100"
        >
          ← Back to spells
        </Link>
      </div>

      {digest && (
        <p className="mt-6 text-xs text-neutral-400">Error code: {digest}</p>
      )}
    </section>
  );
}
