import type { Metadata } from "next";
import { Suspense } from "react";
import { truncate } from "@/lib/format";
import { getSpell } from "@/lib/spells";
import SpellDetailsInfo from "./_components/SpellDetailsInfo";
import SpellDetailsSkeleton from "./_components/SpellDetailsSkeleton";

export async function generateMetadata({
  params,
}: PageProps<"/spells/[id]">): Promise<Metadata> {
  const { id } = await params;
  const result = await getSpell(id);
  if (!result.success) return {};

  const summary = result.data.desc[0];
  return {
    title: result.data.name,
    description: summary ? truncate(summary, 160) : undefined,
  };
}

export default function Page({ params }: PageProps<"/spells/[id]">) {
  return (
    <Suspense fallback={<SpellDetailsSkeleton />}>
      <SpellDetailsInfo params={params} />
    </Suspense>
  );
}
