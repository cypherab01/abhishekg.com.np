import type { Experience } from "@/db/schema";
import { getExperienceKindList, getAllExperiences } from "@/db/queries";
import { saveExperience } from "../actions";
import { Checkbox, Field, Select, TextArea } from "../_components/fields";
import { SaveBar } from "../_components/submit-button";
import { Section } from "../_components/ui";

export async function ExperienceForm({
  experience,
}: {
  experience?: Experience;
}) {
  const kinds = await getExperienceKindList();

  if (kinds.length === 0) {
    return (
      <p className="text-muted-foreground">
        Create an experience type first, then add experience here.
      </p>
    );
  }

  const defaultKindId = experience?.kindId ?? kinds[0].id;
  const defaultSortOrder = experience
    ? experience.sortOrder
    : (await getAllExperiences()).length + 1;

  return (
    <form action={saveExperience}>
      {experience && <input type="hidden" name="id" value={experience.id} />}

      <Section title="Role">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field
            label="Title"
            name="title"
            defaultValue={experience?.title}
            required
          />
          <Field
            label="Company"
            name="company"
            defaultValue={experience?.company}
          />
          <Field
            label="Location"
            name="location"
            defaultValue={experience?.location}
          />
          <Select label="Type" name="kind" defaultValue={defaultKindId}>
            {kinds.map((kind) => (
              <option key={kind.id} value={kind.id}>
                {kind.name}
              </option>
            ))}
          </Select>
        </div>
      </Section>

      <Section title="When" hint="Shown exactly as you type it.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field
            label="Start"
            name="startDate"
            defaultValue={experience?.startDate}
            placeholder="Jan 2024"
          />
          <Field
            label="End"
            name="endDate"
            defaultValue={experience?.endDate}
            placeholder="Present"
          />
        </div>
        <div className="mt-3">
          <Checkbox
            label="I work here now"
            name="current"
            defaultChecked={experience?.current}
          />
        </div>
      </Section>

      <Section title="What you did">
        <div className="space-y-6">
          <TextArea
            label="Points"
            name="responsibilities"
            defaultValue={experience?.responsibilities.join("\n")}
            rows={9}
            hint="One per line: what you did, then the result. The homepage shows the first five."
          />
          <Field
            label="Technologies"
            name="technologies"
            defaultValue={experience?.technologies.join(", ")}
            hint="Separate with commas. Shown on the resume only."
          />
          <div className="sm:max-w-36">
            <Field
              label="Position"
              name="sortOrder"
              type="number"
              defaultValue={defaultSortOrder}
            />
          </div>
        </div>
      </Section>

      <SaveBar
        label={experience ? "Save experience" : "Add experience"}
        viewHref="/#experience"
      />
    </form>
  );
}
