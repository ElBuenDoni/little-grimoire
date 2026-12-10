import Link from "next/link";
import { notFound } from "next/navigation";
import { levelLabel } from "@/lib/format";
import { getSpell } from "@/lib/spells";
import { Fact } from "./Fact";

export default async function SpellDetailsInfo({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const result = await getSpell(id);
  if (!result.success) {
    if (result.error.kind === "http" && result.error.status === 404) {
      notFound();
    }
    console.error("Error fetching data:", result.error);
    return (
      <section className="flex flex-col items-center justify-between p-24">
        <p>We are having some issues. Please, try again later.</p>
      </section>
    );
  }

  const {
    name,
    level,
    desc,
    range,
    ritual,
    duration,
    concentration,
    casting_time,
    school,
  } = result.data;

  return (
    <article>
      <Link
        href="/"
        className="inline-block text-sm tracking-widest text-gold uppercase transition-colors hover:text-neutral-100"
      >
        ← Back to spells
      </Link>

      <header className="mt-8 flex items-center gap-5 border-b border-blood pb-6">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-gold text-xl font-bold text-gold">
          {level}
        </span>
        <div>
          <h1 className="text-3xl font-bold text-neutral-100">{name}</h1>
          <p className="mt-1 text-sm tracking-widest text-gold uppercase">
            {levelLabel(level)} · {school.name}
          </p>
        </div>
      </header>

      {(ritual || concentration) && (
        <ul className="mt-6 flex gap-3">
          {ritual && (
            <li className="rounded-full border border-blood px-3 py-1 text-xs tracking-widest text-neutral-100 uppercase">
              Ritual
            </li>
          )}
          {concentration && (
            <li className="rounded-full border border-blood px-3 py-1 text-xs tracking-widest text-neutral-100 uppercase">
              Concentration
            </li>
          )}
        </ul>
      )}

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        <Fact label="Casting time" value={casting_time} />
        <Fact label="Range" value={range} />
        <Fact label="Duration" value={duration} />
      </dl>

      <div className="mt-8 space-y-4 border-t border-blood pt-8 leading-relaxed text-neutral-300">
        {desc.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
