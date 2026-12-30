"use client";

import Link from "next/link";
import { Pencil, GripVertical } from "lucide-react";
import { toast } from "sonner";
import type { Education } from "@/db/schema";
import { deleteEducation, reorderEducation } from "../actions";
import { DeleteButton } from "../_components/delete-button";
import { SortableTable } from "../_components/sortable-list";
import {
  EmptyState,
  handleClass,
  iconButtonClass,
  tdClass,
  thClass,
  trClass,
} from "../_components/ui";
import { cn } from "@/lib/utils";

export function EducationList({ items }: { items: Education[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        title="No education yet"
        href="/admin/education/new"
        action="Add education"
      >
        Add a degree or school to show it on the homepage and resume.
      </EmptyState>
    );
  }

  async function handleReorder(ids: number[]) {
    try {
      await reorderEducation(ids);
      toast.success("Order updated");
    } catch {
      toast.error("Couldn't save the new order");
    }
  }

  async function handleDelete(formData: FormData) {
    const degree = String(formData.get("degree") ?? "");
    try {
      await deleteEducation(formData);
      toast.success(degree ? `Deleted "${degree}"` : "Entry deleted");
    } catch {
      toast.error("Couldn't delete the entry");
    }
  }

  return (
    <SortableTable
      items={items}
      onReorder={handleReorder}
      rowClassName={(isDragging) =>
        cn(trClass, isDragging && "bg-surface-sunken")
      }
      head={
        <tr>
          <th className={cn(thClass, "w-10")}>
            <span className="sr-only">Reorder</span>
          </th>
          <th className={thClass}>Degree</th>
          <th className={cn(thClass, "hidden md:table-cell")}>Institution</th>
          <th className={cn(thClass, "hidden sm:table-cell")}>Period</th>
          <th className={cn(thClass, "md:w-24 pr-0 text-right")}>
                      <span className="sr-only md:not-sr-only">Actions</span>
                    </th>
        </tr>
      }
    >
      {(edu, handleProps) => (
        <>
          <td className={cn(tdClass, "w-12 py-1.5 pr-1")}>
            <button
              type="button"
              {...handleProps}
              className={handleClass}
              aria-label={`Reorder ${edu.degree}`}
            >
              <GripVertical className="size-4" />
            </button>
          </td>

          <td className={tdClass}>
            <Link
              href={`/admin/education/${edu.id}`}
              className="inline-block py-1 font-bold hover:underline"
            >
              {edu.degree}
            </Link>
            {/* The columns the narrow layout drops are folded in here rather
                than lost. */}
            <p className="text-muted-foreground md:hidden">
              {edu.institution}
              <span className="block">
                {[edu.startDate, edu.endDate].filter(Boolean).join(" – ")}
              </span>
            </p>
          </td>

          <td
            className={cn(tdClass, "hidden text-muted-foreground md:table-cell")}
          >
            {edu.institution || "None"}
          </td>

          <td
            className={cn(
              tdClass,
              "hidden whitespace-nowrap text-muted-foreground sm:table-cell",
            )}
          >
            {edu.startDate || edu.endDate
              ? `${edu.startDate} – ${edu.endDate}`
              : "None"}
          </td>

          <td className={cn(tdClass, "md:w-24 py-1.5 pr-0")}>
            <div className="flex justify-end">
              <Link
                href={`/admin/education/${edu.id}`}
                className={cn(iconButtonClass, "hidden md:inline-flex")}
                aria-label={`Edit ${edu.degree}`}
              >
                <Pencil className="size-4" />
              </Link>
              <form action={handleDelete}>
                <input type="hidden" name="id" value={edu.id} />
                <input type="hidden" name="degree" value={edu.degree} />
                <DeleteButton confirmLabel={`Delete "${edu.degree}"?`} />
              </form>
            </div>
          </td>
        </>
      )}
    </SortableTable>
  );
}
