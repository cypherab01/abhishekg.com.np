import { notFound } from "next/navigation";
import { getExperienceById } from "@/db/queries";
import { ExperienceForm } from "../experience-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const experience = await getExperienceById(Number(id));
  if (!experience) notFound();

  return (
    <div>
      <BackLink href="/admin/experience" label="All experience" />
      <PageHeader title={experience.title} />
      <ExperienceForm experience={experience} />
    </div>
  );
}
