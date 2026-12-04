"use client";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <section className="flex flex-col items-center justify-between p-24">
      <h1 className="text-2xl font-bold">Something went wrong!</h1>

      <button
        onClick={() => retry()}
        className="mt-4 rounded bg-blood px-4 py-2 font-semibold text-neutral-100 hover:bg-blood/80"
      >
        Try again
      </button>
    </section>
  );
}
