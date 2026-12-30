import { notFound } from "next/navigation";
import { getSkillById } from "@/db/queries";
import { SkillForm } from "../skill-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = await getSkillById(Number(id));
  if (!skill) notFound();

  return (
    <div>
      <BackLink href="/admin/skills" label="All skills" />
      <PageHeader title="Edit skill" />
      <SkillForm skill={skill} />
    </div>
  );
}
