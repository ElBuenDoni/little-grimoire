import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center text-center">
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full border-2 border-gold text-xl font-bold text-gold"
      >
        ?
      </span>

      <p className="mt-6 text-sm tracking-widest text-gold uppercase">
        404 · Lost in the grimoire
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-100">
        Page not found
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-neutral-300">
        The spell or page you are looking for isn&apos;t written in this
        grimoire. Check the address or browse the full spell list.
      </p>

      <div className="mt-8 flex w-full justify-center border-t border-blood pt-8">
        <Link
          href="/"
          className="text-sm tracking-widest text-gold uppercase transition-colors hover:text-neutral-100"
        >
          ← Back to spells
        </Link>
      </div>
    </section>
  );
}
