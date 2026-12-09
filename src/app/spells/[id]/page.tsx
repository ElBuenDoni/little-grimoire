import type { Metadata } from "next";
import { Suspense } from "react";
import { getSpell } from "@/lib/spells";
import SpellDetailsInfo from "./_components/SpellDetailsInfo";
import SpellDetailsSkeleton from "./_components/SpellDetailsSkeleton";

export async function generateMetadata({
  params,
}: PageProps<"/spells/[id]">): Promise<Metadata> {
  const { id } = await params;
  const result = await getSpell(id);
  if (!result.success) return {};

  return {
    title: result.data.name,
    description: result.data.desc[0],
  };
}

export default function Page({ params }: PageProps<"/spells/[id]">) {
  return (
    <Suspense fallback={<SpellDetailsSkeleton />}>
      <SpellDetailsInfo params={params} />
    </Suspense>
  );
}
