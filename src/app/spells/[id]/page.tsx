import { Suspense } from "react";
import SpellDetailsInfo from "@/app/spells/[id]/components/SpellDetailsInfo";
import Loading from "@/app/components/Loading";

export default function Page({ params }: PageProps<"/spells/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <SpellDetailsInfo params={params} />
    </Suspense>
  );
}
