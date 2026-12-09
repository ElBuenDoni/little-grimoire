import { cache } from "react";
import { API } from "@/lib/constants";
import { fetchData } from "@/lib/fetchData";
import { spellDetailsSchema, spellListSchema } from "@/lib/schemas";
import type { SpellDetails, SpellList } from "@/types";

export function getSpells() {
  return fetchData<SpellList>(API, spellListSchema);
}

// Cached per request so generateMetadata and the page share one fetch.
export const getSpell = cache((id: string) =>
  fetchData<SpellDetails>(
    `${API}/${encodeURIComponent(id)}`,
    spellDetailsSchema,
  ),
);
