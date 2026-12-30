import { SkillForm } from "../skill-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default function NewSkillPage() {
  return (
    <div>
      <BackLink href="/admin/skills" label="All skills" />

      <PageHeader
        title="Add skill"
        description="Add a skill and assign it to a category."
      />

      <SkillForm />
    </div>
  );
}
