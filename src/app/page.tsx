import { List } from "./components/list";
import { API } from "./constants";
import { fetchData } from "./lib/fetchData";
import { SpellList } from "./types";

export default async function Page() {
  const { results, count } = await fetchData<SpellList>(API);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      Number of spells: {count}
      <List spells={results} />
    </main>
  );
}
