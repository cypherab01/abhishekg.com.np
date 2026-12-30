import { CoverImage } from "@/components/ui/cover-image";
import Link from "next/link";
import type { Project } from "@/db/schema";
import { splitProjectName } from "@/lib/project-name";

function summaryOf(project: Project) {
  return project.summary || project.description[0];
}

/** The title is the link; its hit area stretches over the whole entry. */
function TitleLink({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
    >
      {splitProjectName(project.name).name}
    </Link>
  );
}

/** A project as one line of an index; the cover appears only if it exists. */
export function ProjectRow({
  project,
  showCover = false,
  heading: Heading = "h3",
}: {
  project: Project;
  showCover?: boolean;
  heading?: "h2" | "h3";
}) {
  const cover = showCover ? project.images[0] : undefined;

  return (
    <article className="group relative grid grid-cols-1 gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Heading className="text-band font-bold leading-[1.15]">
        <TitleLink project={project} />
      </Heading>
      <div className="flex flex-col-reverse gap-5 sm:flex-row sm:justify-between">
        <p className="max-w-[52ch] text-muted-foreground">
          {summaryOf(project)}
        </p>
        {cover && (
          <div className="site-shot relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:w-52">
            <CoverImage
              src={cover}
              alt=""
              fill
              sizes="(min-width: 640px) 208px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        )}
      </div>
    </article>
  );
}
