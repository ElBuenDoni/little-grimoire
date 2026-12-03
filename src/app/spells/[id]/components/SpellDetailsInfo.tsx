import { API } from "@/app/constants";
import { fetchData } from "@/app/lib/fetchData";
import { spellDetailsSchema } from "@/app/schemas";
import { SpellDetails } from "@/app/types";
import { notFound } from "next/navigation";

export default async function SpellDetailsInfo({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const result = await fetchData<SpellDetails>(
    `${API}/${encodeURIComponent(id)}`,
    spellDetailsSchema,
  );
  if (!result.success) {
    if (result.error.kind === "http" && result.error.status === 404) {
      notFound();
    }
    console.error("Error fetching data:", result.error);
    return (
      <section className="flex flex-col items-center justify-between p-24">
        <p>We are having some issues. Please, try again later.</p>
      </section>
    );
  }

  const {
    name,
    level,
    desc,
    range,
    ritual,
    duration,
    concentration,
    casting_time,
    school,
  } = result.data;

  return (
    <>
      <h1 className="text-3xl font-bold text-white">{name}</h1>
      <p>Level: {level}</p>
      <p>Description: </p>
      {desc.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <p>Range: {range}</p>
      <p>Ritual: {ritual ? "Yes" : "No"}</p>
      <p>Duration: {duration}</p>
      <p>Concentration: {concentration ? "Yes" : "No"}</p>
      <p>Casting Time: {casting_time}</p>
      <p>School: {school.name}</p>
    </>
  );
}
