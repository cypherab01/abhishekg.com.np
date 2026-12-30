import { getProjectCategories, getProjects } from "@/db/queries";
import { saveProjectCategory } from "../../actions";
import { FlashToast } from "../../_components/flash-toast";
import {
  BackLink,
  ErrorNote,
  PageHeader,
  inputClass,
} from "../../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { CategoriesList } from "./categories-list";

export default async function ProjectCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const [{ error, saved }, categories, projects] = await Promise.all([
    searchParams,
    getProjectCategories(),
    getProjects(),
  ]);

  // A plain object, not a Map: it crosses into a client component.
  const countByCategoryId: Record<number, number> = {};
  for (const project of projects) {
    countByCategoryId[project.categoryId] =
      (countByCategoryId[project.categoryId] ?? 0) + 1;
  }

  return (
    <div>
      {saved && <FlashToast message="Project category saved" />}
      <BackLink href="/admin/projects" label="All projects" />

      <PageHeader
        title="Project categories"
        description="The labels used to group projects. Drag to set their order. A category with projects in it can't be deleted until those projects are moved or removed."
      />

      {error && (
        <ErrorNote>{error}</ErrorNote>
      )}

      <div className="max-w-3xl border-t-2 border-foreground">
        <form
          action={saveProjectCategory}
          className="flex flex-col gap-3 py-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-md flex-1 space-y-2">
            <label className="block font-semibold" htmlFor="new-project-category">
              Add a category
            </label>
            <input
              id="new-project-category"
              name="name"
              required
              placeholder="Mobile App"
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
          <CategoriesList
            categories={categories}
            countByCategoryId={countByCategoryId}
          />
          {categories.length === 0 && (
            <p className="border-t border-outline-variant py-6 text-muted-foreground">
              No categories yet. Add your first one above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
