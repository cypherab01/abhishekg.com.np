interface TimelineItemProps {
  title: string;
  subtitle?: string;
  date?: string;
  description?: string[];
  /** Lines shown before the rest folds away. */
  visibleLines?: number;
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-4 max-w-[54ch] list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-subtle-foreground">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

export function TimelineItem({
  title,
  subtitle,
  date,
  description = [],
  visibleLines = 5,
}: TimelineItemProps) {
  const first = description.slice(0, visibleLines);
  const rest = description.slice(visibleLines);

  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-card-title font-bold leading-snug">{title}</h3>
        {date && <p className="text-sm tabular-nums text-muted-foreground">{date}</p>}
      </div>
      {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
      {first.length > 0 && <Lines lines={first} />}
      {rest.length > 0 && (
        <details className="mt-3">
          <summary className="site-link w-fit cursor-pointer py-2">
            {rest.length} more {rest.length === 1 ? "point" : "points"}
          </summary>
          <Lines lines={rest} />
        </details>
      )}
    </article>
  );
}

export function Timeline({ children }: { children: React.ReactNode }) {
  return <div className="space-y-12">{children}</div>;
}
