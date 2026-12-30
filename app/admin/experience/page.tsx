import Link from "next/link";
import { Pencil } from "lucide-react";
import { getExperienceGroups } from "@/db/queries";
import { deleteExperience } from "../actions";
import { DeleteButton } from "../_components/delete-button";
import { FlashToast } from "../_components/flash-toast";
import {
  EmptyState,
  PageHeader,
  Tag,
  TableShell,
  thClass,
  tdClass,
  trClass,
  iconButtonClass,
} from "../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default async function AdminExperiencePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [experienceGroups, sp] = await Promise.all([
    getExperienceGroups(),
    searchParams,
  ]);

  const isEmpty = experienceGroups.every((group) => group.items.length === 0);

  return (
    <div>
      {sp.saved && <FlashToast message="Experience saved" />}
      <PageHeader
        title="Experience"
        action={
          <>
            <Link
              href="/admin/experience/types"
              className={buttonVariants({ variant: "outline" })}
            >
              Manage types
            </Link>
            <Link
              href="/admin/experience/new"
              className={buttonVariants()}
            >
              Add experience
            </Link>
          </>
        }
      />

      {isEmpty ? (
        <EmptyState
          title="No experience yet"
          href="/admin/experience/new"
          action="Add experience"
        >
          Add your first entry to build out your work history.
        </EmptyState>
      ) : (
        <div className="space-y-12">
          {experienceGroups
            // A type with nothing in it has no table to show.
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <section key={group.id}>
                <h2 className="pb-3 text-xl font-bold">{group.label}</h2>

                <TableShell>
                  <thead>
                    <tr>
                      <th className={thClass}>Role</th>
                      <th className={cn(thClass, "hidden md:table-cell")}>
                        Company
                      </th>
                      <th className={cn(thClass, "hidden lg:table-cell")}>
                        Location
                      </th>
                      <th className={cn(thClass, "hidden sm:table-cell")}>
                        Period
                      </th>
                      <th className={cn(thClass, "md:w-24 pr-0 text-right")}>
                      <span className="sr-only md:not-sr-only">Actions</span>
                    </th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((exp) => (
                      <tr key={exp.id} className={trClass}>
                        <td className={tdClass}>
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <Link
                              href={`/admin/experience/${exp.id}`}
                              className="inline-block py-1 font-bold hover:underline"
                            >
                              {exp.title}
                            </Link>
                            {exp.current && (
                              <Tag>Now</Tag>
                            )}
                          </div>
                          {/* Folded in for the widths that drop those
                              columns, so nothing is simply lost. */}
                          <p className="text-muted-foreground md:hidden">
              {exp.company}
              <span className="block">
                {[exp.startDate, exp.endDate].filter(Boolean).join(" – ")}
              </span>
            </p>
                        </td>

                        <td
                          className={cn(
                            tdClass,
                            "hidden text-muted-foreground md:table-cell",
                          )}
                        >
                          {exp.company || "None"}
                        </td>

                        <td
                          className={cn(
                            tdClass,
                            "hidden text-muted-foreground lg:table-cell",
                          )}
                        >
                          {exp.location || "None"}
                        </td>

                        <td
                          className={cn(
                            tdClass,
                            "hidden whitespace-nowrap text-muted-foreground sm:table-cell",
                          )}
                        >
                          {exp.startDate || exp.endDate
                            ? `${exp.startDate} – ${exp.endDate}`
                            : "None"}
                        </td>

                        <td className={cn(tdClass, "md:w-24 py-1.5 pr-0")}>
                          <div className="flex justify-end">
                            <Link
                              href={`/admin/experience/${exp.id}`}
                              className={cn(iconButtonClass, "hidden md:inline-flex")}
                              aria-label={`Edit ${exp.title}`}
                            >
                              <Pencil className="size-4" />
                            </Link>
                            <form action={deleteExperience}>
                              <input type="hidden" name="id" value={exp.id} />
                              <DeleteButton
                                confirmLabel={`Delete "${exp.title}"?`}
                              />
                            </form>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </TableShell>
              </section>
            ))}
        </div>
      )}
    </div>
  );
}
