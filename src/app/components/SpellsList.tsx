import { fetchData } from "../lib/fetchData";
import { SpellList } from "../types";
import { API } from "../constants";
import { spellListSchema } from "../schemas";
import { List } from "./List";

export default async function SpellsList() {
  const result = await fetchData<SpellList>(API, spellListSchema);

  if (!result.success) {
    console.error("Error fetching data:", result.error);
    return (
      <section className="flex flex-col items-center justify-between p-24">
        <p>We are having some issues. Please, try again later.</p>
      </section>
    );
  }

  const { results, count } = result.data;

  return (
    <>
      <p>Number of spells: {count}</p>
      <List spells={results} />
    </>
  );
}
