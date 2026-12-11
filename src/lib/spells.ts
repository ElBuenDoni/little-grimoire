import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cache } from "react";
import { API } from "@/lib/constants";
import { fetchData } from "@/lib/fetchData";
import { spellDetailsSchema, spellListSchema } from "@/lib/schemas";
import type { FetchResult, SpellDetails, SpellList } from "@/types";

// Returns the data or throws, so callers only handle the happy path.
function unwrap<T>(result: FetchResult<T>, message: string): T {
  if (result.success) return result.data;
  throw new Error(message, { cause: result.error });
}

export async function getSpells() {
  "use cache";
  cacheLife("days");

  const result = await fetchData<SpellList>(API, spellListSchema);
  return unwrap(result, "Failed to fetch spell list");
}

async function fetchSpell(id: string) {
  "use cache";
  cacheLife("days");

  const result = await fetchData<SpellDetails>(
    `${API}/${encodeURIComponent(id)}`,
    spellDetailsSchema,
  );
  if (
    !result.success &&
    result.error.kind === "http" &&
    result.error.status === 404
  ) {
    notFound();
  }
  return unwrap(result, `Failed to fetch spell "${id}"`);
}

// Cached across requests ("use cache") and deduplicated within one request,
// so generateMetadata and the page share a single fetch.
export const getSpell = cache(fetchSpell);
