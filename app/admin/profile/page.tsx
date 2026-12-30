import { ensureProfile } from "@/db/queries";
import { updateProfile } from "../actions";
import { Field, TextArea } from "../_components/fields";
import { UploadField } from "../_components/upload-field";
import { SaveBar } from "../_components/submit-button";
import { PageHeader, Section } from "../_components/ui";
import { FlashToast } from "../_components/flash-toast";

export default async function AdminProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [profile, sp] = await Promise.all([ensureProfile(), searchParams]);
  if (!profile) return <p>Unable to load profile.</p>;

  return (
    <div>
      <PageHeader title="Profile" />

      {sp.saved && <FlashToast message="Profile saved" />}

      <form action={updateProfile}>
        <Section title="Name and role">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field
              label="Name"
              name="name"
              defaultValue={profile.name}
              required
            />
            <Field
              label="Initials"
              name="initials"
              defaultValue={profile.initials}
              required
            />
            <Field
              label="Role"
              name="role"
              defaultValue={profile.role}
            />
            <Field
              label="Location"
              name="location"
              defaultValue={profile.location}
            />
          </div>
        </Section>

        <Section title="About you">
          <div className="space-y-6">
            <Field
              label="Headline"
              name="headline"
              defaultValue={profile.headline}
            />
            <TextArea
              label="Summary"
              name="summary"
              defaultValue={profile.summary}
              rows={4}
              hint="Shown in search results and link previews."
            />
            <TextArea
              label="About"
              name="about"
              defaultValue={profile.about}
              rows={10}
              hint="Shown on the About page. Line breaks are kept."
            />
          </div>
        </Section>

        <Section title="Photo">
          <UploadField
            label="Photo"
            name="avatarUrl"
            endpoint="imageUploader"
            defaultUrl={profile.avatarUrl}
            hint="A square image works best."
          />
        </Section>

        <Section
          title="Contact and links"
          hint="Shown on the site or the resume."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field
              label="Email"
              name="email"
              defaultValue={profile.email}
              type="email"
              required
            />
            <Field
              label="Phone"
              name="phone"
              defaultValue={profile.phone}
            />
            <Field
              label="Website"
              name="website"
              defaultValue={profile.website}
            />
            <Field
              label="GitHub"
              name="github"
              defaultValue={profile.github}
            />
            <Field
              label="LinkedIn"
              name="linkedin"
              defaultValue={profile.linkedin}
            />
          </div>
        </Section>

        <SaveBar label="Save profile" viewHref="/about" />
      </form>
    </div>
  );
}
