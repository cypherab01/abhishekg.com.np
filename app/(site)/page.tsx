import { Hero } from "@/components/sections/hero";
import { ExperienceSection } from "@/components/sections/experience";
import { ProblemsSection } from "@/components/sections/problems";
import { ProjectsSection } from "@/components/sections/projects";
import { EducationSection } from "@/components/sections/education";
import { SkillsSection } from "@/components/sections/skills";
import { ContactSection } from "@/components/sections/contact";
import { BlogSection } from "@/components/sections/blog";
import { getBlogPosts } from "@/lib/blog";
import {
  getProfile,
  getExperienceGroups,
  getFeaturedProjects,
  getActiveProjects,
  getEducation,
  getSkillGroups,
} from "@/db/queries";

export default async function Home() {
  const [profile, experienceGroups, featured, allProjects, education, skills, posts] =
    await Promise.all([
      getProfile(),
      getExperienceGroups(),
      getFeaturedProjects(),
      getActiveProjects(),
      getEducation(),
      getSkillGroups(),
      getBlogPosts(),
    ]);

  if (!profile) return null;

  // Fall back to all projects if none are flagged as featured.
  const projects = featured.length > 0 ? featured : allProjects.slice(0, 3);

  const [primaryGroup, ...otherGroups] = experienceGroups.filter(
    (group) => group.items.length > 0,
  );

  return (
    <>
      <Hero profile={profile} />

      <ProblemsSection projects={allProjects} />

      <ProjectsSection projects={projects} />

      {primaryGroup && (
        <ExperienceSection
          experiences={primaryGroup.items}
          title={primaryGroup.label}
        />
      )}

      <EducationSection education={education} />

      {otherGroups.map((group) => (
        <ExperienceSection
          key={group.kind}
          experiences={group.items}
          title={group.label}
          id={group.kind}
          visibleLines={2}
        />
      ))}

      <SkillsSection skillCategories={skills} />

      <BlogSection
        latest={posts.latest}
        mostViewed={posts.mostViewed}
        mostLiked={posts.mostLiked}
      />

      <ContactSection profile={profile} />
    </>
  );
}
