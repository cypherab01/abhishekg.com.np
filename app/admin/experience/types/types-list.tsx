"use client";

import { GripVertical } from "lucide-react";
import { toast } from "sonner";
import { verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { ExperienceKind } from "@/db/schema";
import {
  deleteExperienceKind,
  renameExperienceKind,
  reorderExperienceKinds,
} from "../../actions";
import { DeleteButton } from "../../_components/delete-button";
import { SortableList } from "../../_components/sortable-list";
import { handleClass, inputClass } from "../../_components/ui";
import { cn } from "@/lib/utils";

export function TypesList({
  kinds,
  countByKindId,
}: {
  kinds: ExperienceKind[];
  countByKindId: Record<number, number>;
}) {
  async function handleReorder(ids: number[]) {
    try {
      await reorderExperienceKinds(ids);
      toast.success("Order updated");
    } catch {
      toast.error("Couldn't save the new order");
    }
  }

  return (
    <SortableList
      items={kinds}
      onReorder={handleReorder}
      strategy={verticalListSortingStrategy}
      className="border-b border-outline-variant"
    >
      {(kind, handleProps, isDragging) => {
        const count = countByKindId[kind.id] ?? 0;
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
                aria-label={`Reorder ${kind.name}`}
              >
                <GripVertical className="size-4" />
              </button>
            </div>
            <div className="max-w-md">
              <label className="sr-only" htmlFor={`experience-kind-${kind.id}`}>
                Type name
              </label>
              <NameInput
                id={`experience-kind-${kind.id}`}
                kind={kind}
              />
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="whitespace-nowrap">
                {count} {count === 1 ? "entry" : "entries"}
              </span>
              <form action={deleteExperienceKind}>
                <input type="hidden" name="id" value={kind.id} />
                <DeleteButton confirmLabel={`Delete type "${kind.name}"?`} />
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
  kind,
}: {
  id: string;
  kind: ExperienceKind;
}) {
  async function save(input: HTMLInputElement) {
    const name = input.value.trim();
    if (name === kind.name) return;
    if (!name) {
      input.value = kind.name;
      toast.error("Name is required");
      return;
    }
    try {
      await renameExperienceKind(kind.id, name);
      toast.success(`Renamed to "${name}"`);
    } catch {
      input.value = kind.name;
      toast.error("Couldn't rename the type");
    }
  }

  return (
    <input
      id={id}
      defaultValue={kind.name}
      className={inputClass}
      onBlur={(e) => void save(e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
        if (e.key === "Escape") {
          e.currentTarget.value = kind.name;
          e.currentTarget.blur();
        }
      }}
    />
  );
}
