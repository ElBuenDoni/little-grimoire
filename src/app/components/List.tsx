import Link from "next/link";
import type { SpellInfo } from "../types";

const levelLabel = (level: number) =>
  level === 0 ? "Cantrip" : `Level ${level}`;

export const List = ({ spells }: { spells: SpellInfo[] }) => (
  <ul className="grid gap-6 sm:grid-cols-2">
    {spells.map((spell) => (
      <li
        key={spell.index}
        className="relative rounded-lg border-2 border-gold bg-neutral-950 p-5 transition hover:shadow-[0_0_20px_rgba(139,0,0,0.7)] focus-within:ring-2 focus-within:ring-gold"
      >
        <h2 className="pr-8 text-lg font-semibold tracking-wide text-white">
          <Link
            href={`/spells/${spell.index}`}
            className="after:absolute after:inset-0 focus:outline-none"
          >
            {spell.name}
          </Link>
        </h2>
        <span className="pointer-events-none absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold bg-blood text-sm font-bold text-white">
          <span className="sr-only">{levelLabel(spell.level)}</span>
          <span aria-hidden="true">{spell.level}</span>
        </span>
      </li>
    ))}
  </ul>
);
