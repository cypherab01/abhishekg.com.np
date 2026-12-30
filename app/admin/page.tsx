import Link from "next/link";
import {
  getEducation,
  getExperienceGroups,
  getMessages,
  getProfile,
  getProjects,
  getSkillGroups,
} from "@/db/queries";
import type { Project } from "@/db/schema";
import { splitProjectName } from "@/lib/project-name";
import { PageHeader } from "./_components/ui";

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});

const linkClass = "underline underline-offset-4 hover:decoration-2";

function ProjectNames({ projects }: { projects: Project[] }) {
  return projects.map((project, i) => (
    <span key={project.id}>
      {i > 0 && ", "}
      <Link
        href={`/admin/projects/${project.id}`}
        className={`${linkClass} inline-block py-0.5`}
      >
        {splitProjectName(project.name).name}
      </Link>
    </span>
  ));
}

/** One part of the public site: its name, what visitors see now, the way in. */
function SiteRow({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-outline-variant py-4 md:grid-cols-[9rem_minmax(0,1fr)_auto]">
      <h3 className="font-bold">{label}</h3>
      <Link
        href={href}
        aria-label={`Edit ${label.toLowerCase()}`}
        className={`${linkClass} -my-2 inline-flex min-h-10 items-center self-start font-semibold md:order-last`}
      >
        Edit
      </Link>
      <div className="col-span-2 max-w-[62ch] space-y-1 text-muted-foreground md:col-span-1">
        {children}
      </div>
    </li>
  );
}

export default async function AdminOverview() {
  const [profile, groups, projects, education, skillGroups, messages] =
    await Promise.all([
      getProfile(),
      getExperienceGroups(),
      getProjects(),
      getEducation(),
      getSkillGroups(),
      getMessages(),
    ]);

  const unread = messages.filter((message) => !message.read);

  const visible = projects.filter((project) => project.isActive);
  const onHomepage = visible.filter((project) => project.featured);
  const elsewhere = visible.filter((project) => !project.featured);
  const hidden = projects.filter((project) => !project.isActive);

  const jobs = groups.flatMap((group) => group.items);
  const current = jobs.filter((job) => job.current);
  const past = jobs.length - current.length;

  // Gaps a visitor would notice. Nothing here means nothing to do.
  const gaps = [
    {
      label: "No screenshot",
      projects: visible.filter((project) => project.images.length === 0),
    },
    {
      label: "No summary",
      projects: visible.filter((project) => !project.summary?.trim()),
    },
  ].filter((gap) => gap.projects.length > 0);

  return (
    <div>
      <PageHeader title="Overview" />

      <section aria-labelledby="new-messages">
        {unread.length > 0 ? (
          <div className="site-field rounded-control p-5 md:p-7">
            <h2 id="new-messages" className="site-display text-3xl">
              {unread.length} new {unread.length === 1 ? "message" : "messages"}
            </h2>
            <ul className="mt-4">
              {unread.slice(0, 4).map((message) => (
                <li key={message.id} className="border-t border-border">
                  <Link
                    href={`/admin/messages?id=${message.id}`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 py-3"
                  >
                    <span className="truncate font-bold group-hover:underline">
                      {message.name}
                    </span>
                    <time
                      dateTime={message.createdAt.toISOString()}
                      className="tabular-nums"
                    >
                      {dayFormat.format(message.createdAt)}
                    </time>
                    <span className="col-span-2 line-clamp-2 max-w-[70ch]">
                      {message.message}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {unread.length > 4 && (
              <Link
                href="/admin/messages?tab=unread"
                className="site-link inline-block py-2"
              >
                See all new messages
              </Link>
            )}
          </div>
        ) : (
          <p className="text-muted-foreground">
            <span id="new-messages">No new messages.</span>{" "}
            {messages.length > 0 && (
              <Link href="/admin/messages" className={linkClass}>
                Read earlier ones
              </Link>
            )}
          </p>
        )}
      </section>

      <section aria-labelledby="on-site" className="mt-12">
        <h2 id="on-site" className="pb-3 text-xl font-bold">
          What visitors see now
        </h2>
        <ul className="border-b border-outline-variant">
          <SiteRow label="Profile" href="/admin/profile">
            <p>
              {[profile?.name, profile?.role, profile?.location]
                .filter(Boolean)
                .join(", ")}
            </p>
          </SiteRow>
          <SiteRow label="Projects" href="/admin/projects">
            {onHomepage.length > 0 && (
              <p>
                On the homepage: <ProjectNames projects={onHomepage} />
              </p>
            )}
            {elsewhere.length > 0 && (
              <p>
                Projects page only: <ProjectNames projects={elsewhere} />
              </p>
            )}
            {hidden.length > 0 && (
              <p>
                Hidden: <ProjectNames projects={hidden} />
              </p>
            )}
            {projects.length === 0 && <p>None yet</p>}
          </SiteRow>
          <SiteRow label="Experience" href="/admin/experience">
            {current.map((job) => (
              <p key={job.id}>
                Now: {[job.title, job.company].filter(Boolean).join(", ")}
              </p>
            ))}
            <p>
              {past} earlier {past === 1 ? "role" : "roles"}
            </p>
          </SiteRow>
          <SiteRow label="Education" href="/admin/education">
            <p>
              {education[0]
                ? [education[0].degree, education[0].institution]
                    .filter(Boolean)
                    .join(", ")
                : "None yet"}
            </p>
          </SiteRow>
          <SiteRow label="Skills" href="/admin/skills">
            <p>
              {skillGroups.map((group) => group.label).join(", ") || "None yet"}
            </p>
          </SiteRow>
          <SiteRow label="Resume" href="/admin/resume">
            <p>
              Built from the parts above.{" "}
              <a
                href="/api/resume"
                target="_blank"
                className={linkClass}
              >
                Open the PDF
              </a>
            </p>
          </SiteRow>
        </ul>
      </section>

      {gaps.length > 0 && (
        <section aria-labelledby="gaps" className="mt-12">
          <h2 id="gaps" className="text-xl font-bold">
            Still missing on public projects
          </h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {gaps.map((gap) => (
              <li key={gap.label}>
                {gap.label}: <ProjectNames projects={gap.projects} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
