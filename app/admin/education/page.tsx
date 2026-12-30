import Link from "next/link";
import { getEducation } from "@/db/queries";
import { PageHeader } from "../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { EducationList } from "./education-list";
import { FlashToast } from "../_components/flash-toast";

export default async function AdminEducationPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [items, sp] = await Promise.all([getEducation(), searchParams]);

  return (
    <div>
      {sp.saved && <FlashToast message="Education saved" />}
      <PageHeader
        title="Education"
        description="Drag to set the order visitors see."
        action={
          <Link
            href="/admin/education/new"
            className={buttonVariants()}
          >
            Add education
          </Link>
        }
      />

      <EducationList items={items} />
    </div>
  );
}
