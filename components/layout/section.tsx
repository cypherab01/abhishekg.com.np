import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  /** Sits under the title: a link or a short note. */
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Title in a narrow left column, content on the right. On phones the title
 * simply comes first. A rule separates sections; there are no tinted bands.
 */
export function Section({
  id,
  title,
  aside,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="site-container">
        <div
          className={cn(
            "grid grid-cols-1 gap-x-10 gap-y-8 border-t-2 border-foreground py-10",
            "md:grid-cols-[13rem_minmax(0,1fr)] md:py-14 lg:grid-cols-[17rem_minmax(0,1fr)]",
          )}
        >
          <div>
            <h2 id={headingId} className="site-display text-band">
              {title}
            </h2>
            {aside && <div className="mt-3">{aside}</div>}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
