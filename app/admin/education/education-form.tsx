import type { Education } from "@/db/schema";
import { getEducation } from "@/db/queries";
import { saveEducation } from "../actions";
import { Field, Select, TextArea } from "../_components/fields";
import { SaveBar } from "../_components/submit-button";
import { Section } from "../_components/ui";

export async function EducationForm({ education }: { education?: Education }) {
  const defaultSortOrder = education
    ? education.sortOrder
    : (await getEducation()).length + 1;

  return (
    <form action={saveEducation}>
      {education && <input type="hidden" name="id" value={education.id} />}

      <Section title="School and degree">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field
            label="Degree"
            name="degree"
            defaultValue={education?.degree}
            required
          />
          <Field
            label="Institution"
            name="institution"
            defaultValue={education?.institution}
            required
          />
          <Field
            label="University or board"
            name="university"
            defaultValue={education?.university}
          />
          <Field
            label="Faculty"
            name="faculty"
            defaultValue={education?.faculty}
          />
          <Field
            label="Location"
            name="location"
            defaultValue={education?.location}
          />
        </div>
      </Section>

      <Section title="When" hint="Shown exactly as you type it.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field
            label="Start"
            name="startDate"
            defaultValue={education?.startDate}
            placeholder="2020"
          />
          <Field
            label="End"
            name="endDate"
            defaultValue={education?.endDate}
            placeholder="2024"
          />
        </div>
      </Section>

      <Section title="Grade">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Select
            label="Grading"
            name="gradingSystem"
            defaultValue={education?.isPercentage ? "percentage" : "gpa"}
          >
            <option value="gpa">GPA</option>
            <option value="percentage">Percentage</option>
          </Select>
          <Field
            label="Score"
            name="gradeValue"
            defaultValue={education?.gradeValue}
            type="number"
            placeholder="3.51"
          />
          <Field
            label="Out of"
            name="gradeScale"
            defaultValue={education?.gradeScale}
            type="number"
            placeholder="4"
            hint="Only used for GPA."
          />
        </div>
      </Section>

      <Section title="Details">
        <div className="space-y-6">
          <TextArea
            label="Description (optional)"
            name="description"
            defaultValue={education?.description}
            rows={3}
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

      <SaveBar label={education ? "Save education" : "Add education"} />
    </form>
  );
}
