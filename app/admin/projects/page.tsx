import Link from "next/link";
import { getProjects, getProjectCategoryList } from "@/db/queries";
import { EmptyState, PageHeader } from "../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { ProjectsList } from "./projects-list";
import { FlashToast } from "../_components/flash-toast";

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [projects, categories, sp] = await Promise.all([
    getProjects(),
    getProjectCategoryList(),
    searchParams,
  ]);

  return (
    <div>
      {sp.saved && <FlashToast message="Project saved" />}
      <PageHeader
        title="Projects"
        description="Drag to set the order visitors see."
        action={
          <>
            <Link
              href="/admin/projects/categories"
              className={buttonVariants({ variant: "outline" })}
            >
              Manage categories
            </Link>
            <Link
              href="/admin/projects/new"
              className={buttonVariants()}
            >
              Add project
            </Link>
          </>
        }
      />

      {projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          href="/admin/projects/new"
          action="Add project"
        >
          Add your first project to show it on your portfolio.
        </EmptyState>
      ) : (
        <ProjectsList projects={projects} categories={categories} />
      )}
    </div>
  );
}
