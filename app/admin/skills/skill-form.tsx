import type { Skill, SkillCategory } from "@/db/schema";
import { getSkillCategoryList, getSkills } from "@/db/queries";
import { saveSkill } from "../actions";
import { SubmitButton } from "../_components/submit-button";
import { Field, Select } from "../_components/fields";

export async function SkillForm({
  skill,
  categories: categoriesProp,
}: {
  skill?: Skill;
  categories?: SkillCategory[];
}) {
  const categories = categoriesProp ?? (await getSkillCategoryList());

  if (categories.length === 0) {
    return (
      <p className="text-muted-foreground">
        Create a skill category first, then add skills here.
      </p>
    );
  }

  const defaultSortOrder = skill
    ? skill.sortOrder
    : (await getSkills()).length + 1;

  return (
    <form action={saveSkill} className="max-w-md space-y-6">
      {skill && <input type="hidden" name="id" value={skill.id} />}
      <Field label="Skill" name="name" defaultValue={skill?.name} required />
      <Select
        label="Category"
        name="categoryId"
        defaultValue={String(skill?.categoryId ?? categories[0]?.id)}
      >
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </Select>
      <div className="max-w-36">
        <Field
          label="Position"
          name="sortOrder"
          type="number"
          defaultValue={defaultSortOrder}
        />
      </div>
      <SubmitButton label={skill ? "Save skill" : "Add skill"} />
    </form>
  );
}
