import { Suspense } from "react";
import SpellsList from "@/components/SpellsList";
import SpellsListSkeleton from "@/components/SpellsListSkeleton";

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-4">Spell List</h1>
      <Suspense fallback={<SpellsListSkeleton />}>
        <SpellsList />
      </Suspense>
    </>
  );
}
