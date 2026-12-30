"use client";

import { GripVertical } from "lucide-react";
import { toast } from "sonner";
import { verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { ProjectCategory } from "@/db/schema";
import {
  deleteProjectCategory,
  renameProjectCategory,
  reorderProjectCategories,
} from "../../actions";
import { DeleteButton } from "../../_components/delete-button";
import { SortableList } from "../../_components/sortable-list";
import { handleClass, inputClass } from "../../_components/ui";
import { cn } from "@/lib/utils";

export function CategoriesList({
  categories,
  countByCategoryId,
}: {
  categories: ProjectCategory[];
  countByCategoryId: Record<number, number>;
}) {
  async function handleReorder(ids: number[]) {
    try {
      await reorderProjectCategories(ids);
      toast.success("Order updated");
    } catch {
      toast.error("Couldn't save the new order");
    }
  }

  return (
    <SortableList
      items={categories}
      onReorder={handleReorder}
      strategy={verticalListSortingStrategy}
      className="border-b border-outline-variant"
    >
      {(category, handleProps, isDragging) => {
        const count = countByCategoryId[category.id] ?? 0;
        return (
          <div
            className={cn(
              "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 border-t border-outline-variant bg-background py-2",
              isDragging && "bg-surface-sunken",
            )}
          >
            <div>
              <button
                type="button"
                {...handleProps}
                className={handleClass}
                aria-label={`Reorder ${category.name}`}
              >
                <GripVertical className="size-4" />
              </button>
            </div>
            <div className="max-w-md">
              <label className="sr-only" htmlFor={`project-category-${category.id}`}>
                Category name
              </label>
              <NameInput
                id={`project-category-${category.id}`}
                category={category}
              />
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="whitespace-nowrap">
                {count} {count === 1 ? "project" : "projects"}
              </span>
              <form action={deleteProjectCategory}>
                <input type="hidden" name="id" value={category.id} />
                <DeleteButton confirmLabel={`Delete category "${category.name}"?`} />
              </form>
            </div>
          </div>
        );
      }}
    </SortableList>
  );
}

/**
 * Saves when focus leaves the field (Enter blurs it), so there is no Save
 * button. Escape or an empty name puts the old name back.
 */
function NameInput({
  id,
  category,
}: {
  id: string;
  category: ProjectCategory;
}) {
  async function save(input: HTMLInputElement) {
    const name = input.value.trim();
    if (name === category.name) return;
    if (!name) {
      input.value = category.name;
      toast.error("Name is required");
      return;
    }
    try {
      await renameProjectCategory(category.id, name);
      toast.success(`Renamed to "${name}"`);
    } catch {
      input.value = category.name;
      toast.error("Couldn't rename the category");
    }
  }

  return (
    <input
      id={id}
      defaultValue={category.name}
      className={inputClass}
      onBlur={(e) => void save(e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
        if (e.key === "Escape") {
          e.currentTarget.value = category.name;
          e.currentTarget.blur();
        }
      }}
    />
  );
}
