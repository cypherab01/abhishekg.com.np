import { buttonVariants } from "@/components/ui/button-variants";
import { getSkillCategoryList, getSkillGroups } from "@/db/queries";
import { deleteSkillCategory, saveSkillCategory } from "../../actions";
import { DeleteButton } from "../../_components/delete-button";
import { FlashToast } from "../../_components/flash-toast";
import {
  BackLink,
  ErrorNote,
  PageHeader,
  inputClass,
} from "../../_components/ui";

export default async function SkillCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const [{ error, saved }, categories, skillGroups] = await Promise.all([
    searchParams,
    getSkillCategoryList(),
    getSkillGroups(),
  ]);

  const countByCategoryId = new Map(
    skillGroups.map((group) => [group.id, group.items.length]),
  );

  return (
    <div>
      {saved && <FlashToast message="Skill category saved" />}
      <BackLink href="/admin/skills" label="All skills" />

      <PageHeader
        title="Skill categories"
        description="The groups your skills are organized into. A category with skills in it can't be deleted until those skills are moved or removed."
      />

      {error && (
        <ErrorNote>{error}</ErrorNote>
      )}

      <div className="max-w-3xl border-t-2 border-foreground">
        <form
          action={saveSkillCategory}
          className="flex flex-col gap-3 py-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-md flex-1 space-y-2">
            <label className="block font-semibold" htmlFor="new-category-name">
              Add a category
            </label>
            <input
              id="new-category-name"
              name="name"
              required
              placeholder="Design Systems"
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            className={buttonVariants({ size: "lg" })}
          >
            Add category
          </button>
        </form>

        <div>
          <div className="border-b border-outline-variant">
            {categories.map((category) => {
              const count = countByCategoryId.get(category.id) ?? 0;
              return (
                <div
                  key={category.id}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-outline-variant py-2"
                >
                  <form
                    action={saveSkillCategory}
                    className="flex max-w-lg flex-1 basis-72 items-center gap-2"
                  >
                    <input type="hidden" name="id" value={category.id} />
                    <input type="hidden" name="sortOrder" value={category.sortOrder} />
                    <label className="sr-only" htmlFor={`category-${category.id}`}>
                      Category name
                    </label>
                    <input
                      id={`category-${category.id}`}
                      name="name"
                      required
                      defaultValue={category.name}
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      className={buttonVariants({ variant: "outline" })}
                    >
                      Save
                    </button>
                  </form>
                  <div className="ml-auto flex items-center gap-3 text-sm text-muted-foreground">
                    <span>
                      {count} {count === 1 ? "skill" : "skills"}
                    </span>
                    <form action={deleteSkillCategory}>
                      <input type="hidden" name="id" value={category.id} />
                      <DeleteButton
                        confirmLabel={`Delete category "${category.name}"?`}
                      />
                    </form>
                  </div>
                </div>
              );
            })}
            {categories.length === 0 && (
              <p className="border-t border-outline-variant py-6 text-muted-foreground">
                No categories yet. Add your first one above.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
