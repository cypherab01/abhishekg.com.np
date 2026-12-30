import { ProjectForm } from "../project-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default function NewProjectPage() {
  return (
    <div>
      <BackLink href="/admin/projects" label="All projects" />
      <PageHeader title="New project" />
      <ProjectForm />
    </div>
  );
}
