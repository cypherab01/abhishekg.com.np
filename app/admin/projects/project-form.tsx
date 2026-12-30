import type { Project } from "@/db/schema";
import { getProjectCategoryList, getProjects } from "@/db/queries";
import { saveProject } from "../actions";
import { Checkbox, Field, Select, TextArea } from "../_components/fields";
import { MultiUploadField } from "../_components/upload-field";
import { SaveBar } from "../_components/submit-button";
import { Section } from "../_components/ui";

export async function ProjectForm({ project }: { project?: Project }) {
  const categories = await getProjectCategoryList();
  // The options carry category *names* (that is what the action looks up), so
  // the default has to be a name too — seeding it with the id matched nothing
  // and the browser silently fell back to the first option on every edit.
  const defaultCategory =
    categories.find((c) => c.id === project?.categoryId)?.name ??
    categories[0]?.name;
  const defaultSortOrder = project
    ? project.sortOrder
    : (await getProjects()).length + 1;

  return (
    <form action={saveProject}>
      {project && <input type="hidden" name="id" value={project.id} />}

      <Section title="What visitors read">
        <div className="space-y-6">
          <Field
            label="Name"
            name="name"
            defaultValue={project?.name}
            required
            hint="Write it as “Name: short description”. The part before the colon is the title."
          />
          <TextArea
            label="Summary"
            name="summary"
            defaultValue={project?.summary}
            rows={3}
            hint="One or two sentences, shown in project lists and at the top of the project page."
          />
          <TextArea
            label="What you did"
            name="description"
            defaultValue={project?.description.join("\n")}
            rows={8}
            hint="One point per line. Also used on the resume."
          />
        </div>
      </Section>

      <Section
        title="Where it shows"
        hint="A hidden project stays here and nowhere else."
      >
        <Checkbox
          label="Public"
          name="isActive"
          defaultChecked={project?.isActive}
        />
        <Checkbox
          label="On the homepage"
          name="featured"
          defaultChecked={project?.featured}
        />
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Select label="Category" name="category" defaultValue={defaultCategory}>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </Select>
          <Field
            label="Status"
            name="status"
            defaultValue={project?.status}
            hint="Visitors see this word for word, for example “Live”."
          />
        </div>
      </Section>

      <Section title="Images" hint="The first image is the cover.">
        <MultiUploadField
          label="Images"
          name="images"
          endpoint="imageUploader"
          defaultUrls={project?.images}
          hint="Wide screenshots under 500 KB load best."
        />
      </Section>

      <Section title="Links" hint="Leave empty what does not exist.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field label="Website" name="website" defaultValue={project?.website} />
          <Field label="GitHub" name="github" defaultValue={project?.github} />
          <Field
            label="Play Store"
            name="playStore"
            defaultValue={project?.playStore}
          />
        </div>
      </Section>

      <Section title="Details">
        <div className="space-y-6">
          <Field
            label="Technologies"
            name="technologies"
            defaultValue={project?.technologies.join(", ")}
            hint="Separate with commas. Shown on the resume only."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_9rem]">
            <Field
              label="Page address"
              name="slug"
              defaultValue={project?.slug}
              hint="Leave empty to make it from the name. Changing it breaks links people already have."
            />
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
        label={project ? "Save project" : "Add project"}
        viewHref={project?.isActive ? `/projects/${project.slug}` : undefined}
      />
    </form>
  );
}
