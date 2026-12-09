import { Suspense } from "react";
import SpellDetailsInfo from "./_components/SpellDetailsInfo";
import Loading from "@/components/Loading";

export default function Page({ params }: PageProps<"/spells/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <SpellDetailsInfo params={params} />
    </Suspense>
  );
}
