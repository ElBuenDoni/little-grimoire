// loading.tsx
export default function Loading() {
  return (
    <output>
      <span className="sr-only">Loading spells…</span>
      <ul className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <li
            key={i}
            className="h-20 animate-pulse rounded-lg border-2 border-gold/30 bg-neutral-950"
          />
        ))}
      </ul>
    </output>
  );
}
