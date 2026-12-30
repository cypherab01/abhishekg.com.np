import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectShowcase } from "@/components/ui/project-gallery";
import { ProjectRow } from "@/components/ui/project-entry";
import { Section } from "@/components/layout/section";
import { splitProjectName } from "@/lib/project-name";
import {
  getProjectBySlug,
  getActiveProjects,
  getProjectCategories,
} from "@/db/queries";

export async function generateStaticParams() {
  const projects = await getActiveProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return {
    title: project ? project.name : "Project",
    description: project?.summary || undefined,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, categories, projects] = await Promise.all([
    getProjectBySlug(slug),
    getProjectCategories(),
    getActiveProjects(),
  ]);

  if (!project) notFound();

  const category = categories.find((c) => c.id === project.categoryId)?.name;

  // The summary leads when there is one. Without it the lead borrows the first
  // line of the write-up, so the list below starts at the second: the same
  // sentence twice reads like a template, not a page.
  const [lead, ...detail] = project.summary
    ? [project.summary, ...project.description]
    : project.description;

  // Wraps around, so the last project still offers somewhere to go next.
  const current = projects.findIndex((p) => p.slug === project.slug);
  const next =
    projects.length > 1 ? projects[(current + 1) % projects.length] : null;

  const { name, descriptor } = splitProjectName(project.name);

  const links = [
    project.website && { label: "Visit website", href: project.website },
    project.playStore && { label: "Get it on Google Play", href: project.playStore },
    project.github && { label: "See the code", href: project.github },
  ].filter(Boolean) as { label: string; href: string }[];

  const facts = [
    category && { term: "Type", value: category },
    project.status && { term: "Status", value: project.status },
  ].filter(Boolean) as { term: string; value: string }[];

  return (
    <article>
      <div className="site-container pb-16 pt-6 md:pb-24">
        <Link href="/projects" className="site-link inline-block py-3">
          All projects
        </Link>

        <h1 className="site-display mt-6 max-w-[20ch] text-hero">{name}</h1>
        {descriptor && (
          <p className="mt-3 text-lead text-muted-foreground">{descriptor}</p>
        )}

        <div className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-[3fr_2fr]">
          <div>
            {lead && <p className="max-w-[60ch] text-lead">{lead}</p>}
            {links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`site-btn ${i === 0 ? "site-btn-solid" : "site-btn-outline"}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <dl className="space-y-3">
            {facts.map((fact) => (
              <div key={fact.term} className="grid grid-cols-[6rem_1fr] gap-x-4">
                <dt className="text-muted-foreground">{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.images.length > 0 && (
          <div className="mt-12">
            <ProjectShowcase images={project.images} name={name} />
          </div>
        )}
      </div>

      {detail.length > 0 && (
        <Section id="work" title="What I did">
          <ul className="max-w-[54ch] list-disc space-y-4 pl-5 text-lead leading-relaxed text-muted-foreground marker:text-subtle-foreground">
            {detail.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Section>
      )}

      {next && (
        <Section id="next" title="Next project">
          <ProjectRow project={next} />
        </Section>
      )}
    </article>
  );
}
