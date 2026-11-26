import { SpellInfo } from "../types";

export const List = ({ spells }: { spells: SpellInfo[] }) => {
  return (
    <ul>
      {spells.map((spell) => (
        <li key={spell.index}>
          <h3>{spell.name}</h3>
          <p>Level: {spell.level}</p>
          <p>{spell.url}</p>
        </li>
      ))}
    </ul>
  );
};
