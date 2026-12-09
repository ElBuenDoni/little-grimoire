import { fetchData } from "@/lib/fetchData";
import { SpellList } from "@/types";
import { API } from "@/lib/constants";
import { spellListSchema } from "@/lib/schemas";
import { List } from "@/components/List";

export default async function SpellsList() {
  const result = await fetchData<SpellList>(API, spellListSchema);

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
