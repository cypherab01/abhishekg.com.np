import { EducationForm } from "../education-form";
import { BackLink, PageHeader } from "../../_components/ui";

export default function NewEducationPage() {
  return (
    <div>
      <BackLink href="/admin/education" label="All education" />
      <PageHeader title="New education" />
      <EducationForm />
    </div>
  );
}
