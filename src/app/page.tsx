import { Suspense } from "react";
import SpellsList from "./components/SpellsList";
import Loading from "./components/Loading";

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-4">Spell List</h1>
      <Suspense fallback={<Loading />}>
        <SpellsList />
      </Suspense>
    </>
  );
}
