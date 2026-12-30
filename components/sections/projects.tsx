import Link from "next/link";
import type { Project } from "@/db/schema";
import { ProjectRow } from "@/components/ui/project-entry";
import { Section } from "@/components/layout/section";

export function ProjectsSection({
  projects,
}: {
  projects: Project[];
}) {
  if (projects.length === 0) return null;

  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <Link href="/projects" className="site-link inline-block py-2">
          See all projects
        </Link>
      }
    >
      <div className="-my-7 divide-y divide-outline-variant">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
