export default function SpellDetailsSkeleton() {
  return (
    <output className="block animate-pulse">
      <span className="sr-only">Loading spell…</span>
      <div className="h-4 w-32 rounded bg-neutral-800" />
      <div className="mt-8 flex items-center gap-5 border-b border-blood pb-6">
        <div className="size-14 shrink-0 rounded-full border-2 border-gold/30" />
        <div className="flex-1 space-y-2">
          <div className="h-8 w-1/2 rounded bg-neutral-800" />
          <div className="h-4 w-1/3 rounded bg-neutral-800" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-10 rounded bg-neutral-800" />
        ))}
      </div>
      <div className="mt-8 space-y-3 border-t border-blood pt-8">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-4 rounded bg-neutral-800" />
        ))}
      </div>
    </output>
  );
}
