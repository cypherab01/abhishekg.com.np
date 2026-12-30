import type { Metadata } from "next";
import Image from "next/image";
import { ExperienceSection } from "@/components/sections/experience";
import { EducationSection } from "@/components/sections/education";
import { SkillsSection } from "@/components/sections/skills";
import {
  getProfile,
  getExperienceGroups,
  getEducation,
  getSkillGroups,
} from "@/db/queries";

export const metadata: Metadata = {
  title: "About",
};

export default async function AboutPage() {
  const [profile, experienceGroups, education, skills] = await Promise.all([
    getProfile(),
    getExperienceGroups(),
    getEducation(),
    getSkillGroups(),
  ]);

  if (!profile) return null;

  return (
    <>
      <section className="site-section">
        <div className="site-container grid gap-x-16 gap-y-10 md:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="site-display text-section">{profile.name}</h1>
            <p className="mt-6 max-w-[54ch] whitespace-pre-line text-lead leading-relaxed text-muted-foreground">
              {profile.about || profile.summary}
            </p>
            <ul className="mt-8 space-y-1">
              {profile.location && <li>{profile.location}</li>}
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="site-link inline-block py-1"
                >
                  {profile.email}
                </a>
              </li>
              {profile.phone && (
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                    className="site-link inline-block py-1"
                  >
                    {profile.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
          {profile.avatarUrl && (
            <div className="site-shot relative aspect-4/5 w-full max-w-sm overflow-hidden md:justify-self-end">
              <Image
                src={profile.avatarUrl}
                alt={`Portrait of ${profile.name}.`}
                fill
                sizes="(max-width: 768px) 100vw, 384px"
                priority
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {experienceGroups.map((group, index) => (
        <ExperienceSection
          key={group.kind}
          experiences={group.items}
          title={group.label}
          id={index === 0 ? "experience" : group.kind}
          visibleLines={index === 0 ? undefined : 2}
        />
      ))}

      <EducationSection education={education} />
      <SkillsSection skillCategories={skills} />
    </>
  );
}
