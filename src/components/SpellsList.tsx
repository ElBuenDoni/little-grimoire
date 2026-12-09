import { getSpells } from "@/lib/spells";
import { List } from "@/components/List";

export default async function SpellsList() {
  const result = await getSpells();

  if (!result.success) {
    console.error("Error fetching data:", result.error);
    throw new Error("Failed to fetch spell data. Please try again later.", {
      cause: result.error,
    });
  }

  const { results, count } = result.data;

  return (
    <>
      <p>Number of spells: {count}</p>
      <List spells={results} />
    </>
  );
}
