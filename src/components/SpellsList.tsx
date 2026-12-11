import { getSpells } from "@/lib/spells";
import { List } from "@/components/List";

export default async function SpellsList() {
  const result = await getSpells();
  const { results, count } = result;

  return (
    <>
      <p>Number of spells: {count}</p>
      <List spells={results} />
    </>
  );
}
