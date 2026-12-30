import { ExperienceForm } from "../experience-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default function NewExperiencePage() {
  return (
    <div>
      <BackLink href="/admin/experience" label="All experience" />
      <PageHeader title="New experience" />
      <ExperienceForm />
    </div>
  );
}
