import { notFound } from "next/navigation";
import { getProjectById } from "@/db/queries";
import { splitProjectName } from "@/lib/project-name";
import { ProjectForm } from "../project-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(Number(id));
  if (!project) notFound();

  return (
    <div>
      <BackLink href="/admin/projects" label="All projects" />
      <PageHeader title={splitProjectName(project.name).name} />
      <ProjectForm project={project} />
    </div>
  );
}
