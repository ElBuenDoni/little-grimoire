export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-widest text-gold uppercase">{label}</dt>
      <dd className="mt-1 text-neutral-100">{value}</dd>
    </div>
  );
}
