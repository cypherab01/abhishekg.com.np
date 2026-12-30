import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { getSkillCategoryList, getSkillGroups } from "@/db/queries";
import { EmptyState, PageHeader } from "../_components/ui";
import { SkillsList } from "./skills-list";
import { FlashToast } from "../_components/flash-toast";

export default async function AdminSkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [categories, skillGroups, sp] = await Promise.all([
    getSkillCategoryList(),
    getSkillGroups(),
    searchParams,
  ]);

  const hasCategories = categories.length > 0;
  const hasSkills = skillGroups.some((group) => group.items.length > 0);

  return (
    <div>
      {sp.saved && <FlashToast message="Skill saved" />}
      <PageHeader
        title="Skills"
        description="Drag to set the order inside each category."
        action={
          <>
            <Link
              href="/admin/skills/categories"
              className={buttonVariants({ variant: "outline" })}
            >
              Manage categories
            </Link>
            {hasCategories && (
              <Link
                href="/admin/skills/new"
                className={buttonVariants()}
              >
                Add skill
              </Link>
            )}
          </>
        }
      />

      {!hasCategories ? (
        <EmptyState
          title="Create a category first"
          href="/admin/skills/categories"
          action="Manage categories"
        >
          Skills are grouped by category, so add a category first.
        </EmptyState>
      ) : !hasSkills ? (
        <EmptyState
          title="No skills yet"
          href="/admin/skills/new"
          action="Add skill"
        >
          Add your first skill to one of your categories.
        </EmptyState>
      ) : (
        <SkillsList groups={skillGroups} />
      )}
    </div>
  );
}
