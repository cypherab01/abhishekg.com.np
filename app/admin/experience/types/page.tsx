import { getExperienceKindList, getExperienceGroups } from "@/db/queries";
import { saveExperienceKind } from "../../actions";
import { FlashToast } from "../../_components/flash-toast";
import {
  BackLink,
  ErrorNote,
  PageHeader,
  inputClass,
} from "../../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { TypesList } from "./types-list";

export default async function ExperienceTypesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const [{ error, saved }, kinds, groups] = await Promise.all([
    searchParams,
    getExperienceKindList(),
    getExperienceGroups(),
  ]);

  // A plain object, not a Map: it crosses into a client component.
  const countByKindId: Record<number, number> = Object.fromEntries(
    groups.map((group) => [group.id, group.items.length]),
  );

  return (
    <div>
      {saved && <FlashToast message="Experience type saved" />}
      <BackLink href="/admin/experience" label="All experience" />

      <PageHeader
        title="Experience types"
        description="The categories in the experience form's dropdown. Drag to set their order on the homepage. A type with entries in it can't be deleted until those entries are moved or removed."
      />

      {error && (
        <ErrorNote>{error}</ErrorNote>
      )}

      <div className="max-w-3xl border-t-2 border-foreground">
        <form
          action={saveExperienceKind}
          className="flex flex-col gap-3 py-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-md flex-1 space-y-2">
            <label className="block font-semibold" htmlFor="new-experience-kind">
              Add a type
            </label>
            <input
              id="new-experience-kind"
              name="name"
              required
              placeholder="Volunteering"
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            className={buttonVariants({ size: "lg" })}
          >
            Add type
          </button>
        </form>

        <div>
          <TypesList kinds={kinds} countByKindId={countByKindId} />
          {kinds.length === 0 && (
            <p className="border-t border-outline-variant py-6 text-muted-foreground">
              No types yet. Add your first one above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
