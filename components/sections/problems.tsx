import Link from "next/link";
import type { Project } from "@/db/schema";
import { splitProjectName } from "@/lib/project-name";
import { problems } from "@/lib/site-copy";

/** What he is hired for: the problem first, then how it was solved. */
export function ProblemsSection({ projects }: { projects: Project[] }) {
  const entries = problems.flatMap((entry) => {
    const project = projects.find((p) => p.slug === entry.slug);
    return project ? [{ ...entry, project }] : [];
  });

  if (entries.length === 0) return null;

  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="site-section"
    >
      <div className="site-container">
        <h2 id="problems-heading" className="site-display text-section">
          Problems I’ve solved
        </h2>
        <ul className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {entries.map(({ project, problem, solution }) => (
            <li key={project.id}>
              <h3 className="text-2xl font-bold leading-[1.25]">{problem}</h3>
              <p className="mt-3 max-w-[56ch] text-lead text-muted-foreground">
                {solution}
              </p>
              <Link
                href={`/projects/${project.slug}`}
                className="site-link mt-2 inline-block py-2"
              >
                {splitProjectName(project.name).name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
