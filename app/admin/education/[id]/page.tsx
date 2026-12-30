import { notFound } from "next/navigation";
import { getEducationById } from "@/db/queries";
import { EducationForm } from "../education-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default async function EditEducationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const education = await getEducationById(Number(id));
  if (!education) notFound();

  return (
    <div>
      <BackLink href="/admin/education" label="All education" />
      <PageHeader title={education.degree} />
      <EducationForm education={education} />
    </div>
  );
}
