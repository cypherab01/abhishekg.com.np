"use client";

import Link from "next/link";
import { GripVertical } from "lucide-react";
import { toast } from "sonner";
import type { Skill } from "@/db/schema";
import { deleteSkill, reorderSkills } from "../actions";
import { DeleteButton } from "../_components/delete-button";
import { SortableList } from "../_components/sortable-list";
import { handleClass } from "../_components/ui";
import { cn } from "@/lib/utils";

type SkillGroup = {
  id: number;
  label: string;
  items: Skill[];
};

export function SkillsList({ groups }: { groups: SkillGroup[] }) {
  async function handleReorder(ids: number[]) {
    try {
      await reorderSkills(ids);
      toast.success("Order updated");
    } catch {
      toast.error("Couldn't save the new order");
    }
  }

  async function handleDelete(formData: FormData) {
    const name = String(formData.get("name") ?? "");
    try {
      await deleteSkill(formData);
      toast.success(name ? `Deleted "${name}"` : "Skill deleted");
    } catch {
      toast.error("Couldn't delete the skill");
    }
  }

  return (
    <div className="space-y-9">
      {groups.map((group) => (
        <section key={group.id}>
          <h2 className="mb-3 text-xl font-bold">{group.label}</h2>
          <SortableList
            items={group.items}
            onReorder={handleReorder}
            className="flex flex-wrap gap-2"
          >
            {(skill, handleProps, isDragging) => (
              <div
                className={cn(
                  "flex min-h-11 items-center rounded-control border border-outline-variant bg-background",
                  isDragging && "border-foreground",
                )}
              >
                <button
                  type="button"
                  {...handleProps}
                  className={handleClass}
                  aria-label={`Reorder ${skill.name}`}
                >
                  <GripVertical className="size-4" />
                </button>
                <Link
                  href={`/admin/skills/${skill.id}`}
                  className="min-w-6 py-2 hover:underline"
                >
                  {skill.name}
                </Link>
                <form action={handleDelete}>
                  <input type="hidden" name="id" value={skill.id} />
                  <input type="hidden" name="name" value={skill.name} />
                  <DeleteButton confirmLabel={`Delete "${skill.name}"?`} />
                </form>
              </div>
            )}
          </SortableList>
        </section>
      ))}
    </div>
  );
}
