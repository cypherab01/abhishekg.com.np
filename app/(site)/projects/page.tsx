import type { Metadata } from "next";
import { ProjectRow } from "@/components/ui/project-entry";
import { getActiveProjects } from "@/db/queries";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getActiveProjects();

  return (
    <section className="site-section">
      <div className="site-container">
        <h1 className="site-display text-section">Projects</h1>
        {projects.length === 0 ? (
          <p className="mt-6 text-muted-foreground">
            No projects are published yet.
          </p>
        ) : (
          <div className="mt-8 divide-y divide-outline-variant border-t-2 border-foreground">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} showCover heading="h2" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
