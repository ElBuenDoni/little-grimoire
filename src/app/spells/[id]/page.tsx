import type { Metadata } from "next";
import { Suspense } from "react";
import { getSpell } from "@/lib/spells";
import Loading from "@/components/Loading";
import SpellDetailsInfo from "./_components/SpellDetailsInfo";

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
    <Suspense fallback={<Loading />}>
      <SpellDetailsInfo params={params} />
    </Suspense>
  );
}
