"use client";

import { useOptimistic, useTransition } from "react";
import Link from "next/link";
import { Pencil, GripVertical } from "lucide-react";
import { toast } from "sonner";
import type { Project } from "@/db/schema";
import { deleteProject, reorderProjects, setProjectFlag } from "../actions";
import { DeleteButton } from "../_components/delete-button";
import { SortableTable } from "../_components/sortable-list";
import { Switch } from "../_components/switch";
import {
  handleClass,
  iconButtonClass,
  tdClass,
  thClass,
  trClass,
} from "../_components/ui";
import { cn } from "@/lib/utils";
import { splitProjectName } from "@/lib/project-name";

export function ProjectsList({
  projects,
  categories,
}: {
  projects: Project[];
  categories: { id: number; name: string }[];
}) {
  const categoryName = (id: number) =>
    categories.find((c) => c.id === id)?.name ?? "None";

  async function handleReorder(ids: number[]) {
    try {
      await reorderProjects(ids);
      toast.success("Order updated");
    } catch {
      toast.error("Couldn't save the new order");
    }
  }

  async function handleDelete(formData: FormData) {
    const name = String(formData.get("name") ?? "");
    try {
      await deleteProject(formData);
      toast.success(name ? `Deleted "${name}"` : "Project deleted");
    } catch {
      toast.error("Couldn't delete the project");
    }
  }

  return (
    <SortableTable
      items={projects}
      onReorder={handleReorder}
      rowClassName={(isDragging) =>
        cn(trClass, isDragging && "bg-surface-sunken")
      }
      head={
        <tr>
          {/* The handle column has no label — the icon is the whole cell. */}
          <th className={cn(thClass, "w-10")}>
            <span className="sr-only">Reorder</span>
          </th>
          <th className={thClass}>Project</th>
          <th className={cn(thClass, "hidden md:table-cell")}>Category</th>
          <th className={cn(thClass, "hidden lg:table-cell")}>Status</th>
          <th className={cn(thClass, "hidden md:table-cell")}>Public</th>
          <th className={cn(thClass, "hidden md:table-cell")}>On homepage</th>
          <th className={cn(thClass, "md:w-24 pr-0 text-right")}>
                      <span className="sr-only md:not-sr-only">Actions</span>
                    </th>
        </tr>
      }
    >
      {(project, handleProps) => (
        <>
          <td className={cn(tdClass, "w-12 py-1.5 pr-1")}>
            <button
              type="button"
              {...handleProps}
              className={handleClass}
              aria-label={`Reorder ${project.name}`}
            >
              <GripVertical className="size-4" />
            </button>
          </td>

          <td className={tdClass}>
            <Link
              href={`/admin/projects/${project.id}`}
              className="inline-block py-1 font-bold hover:underline"
            >
              {splitProjectName(project.name).name}
            </Link>
            <p className="max-w-[44ch] text-sm text-muted-foreground">
              {splitProjectName(project.name).descriptor}
            </p>
            {/* The switches move under the name where their columns do not fit. */}
            <div className="mt-1 flex flex-wrap gap-x-6 md:hidden">
              <FlagSwitch project={project} flag="isActive" showLabel />
              <FlagSwitch project={project} flag="featured" showLabel />
            </div>
          </td>

          <td
            className={cn(tdClass, "hidden text-muted-foreground md:table-cell")}
          >
            {categoryName(project.categoryId)}
          </td>

          <td
            className={cn(tdClass, "hidden text-muted-foreground lg:table-cell")}
          >
            {project.status || "None"}
          </td>

          <td className={cn(tdClass, "hidden py-1.5 md:table-cell")}>
            <FlagSwitch project={project} flag="isActive" />
          </td>

          <td className={cn(tdClass, "hidden py-1.5 md:table-cell")}>
            <FlagSwitch project={project} flag="featured" />
          </td>

          <td className={cn(tdClass, "md:w-24 py-1.5 pr-0")}>
            <div className="flex justify-end">
              <Link
                href={`/admin/projects/${project.id}`}
                className={cn(iconButtonClass, "hidden md:inline-flex")}
                aria-label={`Edit ${project.name}`}
              >
                <Pencil className="size-4" />
              </Link>
              <form action={handleDelete}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="name" value={project.name} />
                <DeleteButton
                  confirmLabel={`Delete "${project.name}"?`}
                />
              </form>
            </div>
          </td>
        </>
      )}
    </SortableTable>
  );
}

const FLAGS = {
  isActive: { label: "Public", on: "is now public", off: "is now hidden" },
  featured: {
    label: "On homepage",
    on: "is now on the homepage",
    off: "is no longer on the homepage",
  },
};

/**
 * Flips immediately and saves in the background, rolling back if the save
 * fails, so the table never shows a state the database doesn't hold.
 */
function FlagSwitch({
  project,
  flag,
  showLabel = false,
}: {
  project: Project;
  flag: keyof typeof FLAGS;
  showLabel?: boolean;
}) {
  const [checked, setOptimistic] = useOptimistic(project[flag]);
  const [pending, startTransition] = useTransition();
  const { label, on, off } = FLAGS[flag];
  const { name } = splitProjectName(project.name);

  function handleChange(next: boolean) {
    startTransition(async () => {
      setOptimistic(next);
      try {
        await setProjectFlag(project.id, flag, next);
        toast.success(`${name} ${next ? on : off}`);
      } catch {
        toast.error(`Couldn't update ${name}`);
      }
    });
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Switch
        checked={checked}
        onCheckedChange={handleChange}
        disabled={pending}
        label={`${label}: ${name}`}
      />
      {showLabel && (
        <span className="text-sm" aria-hidden>
          {label}
        </span>
      )}
    </span>
  );
}
