"use client";

import { useId, useRef, useState } from "react";
import { CoverImage } from "@/components/ui/cover-image";
import { Eye, Heart } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

type Metric = "latest" | "views" | "likes";

const TABS: { metric: Metric; label: string }[] = [
  { metric: "latest", label: "Latest" },
  { metric: "views", label: "Most read" },
  { metric: "likes", label: "Most liked" },
];

// Pinned to UTC so the server and browser render the same string.
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const numberFormat = new Intl.NumberFormat("en-US", { notation: "compact" });

/**
 * Blog posts, switchable between latest, most read and most liked. The top
 * post gets a cover-image feature card; the rest form a list beside it
 * (ranked for the popularity tabs).
 */
export function BlogShowcase({
  latest,
  mostViewed,
  mostLiked,
}: {
  latest: BlogPost[];
  mostViewed: BlogPost[];
  mostLiked: BlogPost[];
}) {
  const baseId = useId();
  const postsFor = (metric: Metric) =>
    metric === "latest" ? latest : metric === "views" ? mostViewed : mostLiked;
  const tabs = TABS.filter(({ metric }) => postsFor(metric).length > 0);
  const [active, setActive] = useState<Metric>(tabs[0]?.metric ?? "latest");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) return null;

  const posts = postsFor(active);
  const [featured, ...rest] = posts;

  // Roving focus per the WAI-ARIA tabs pattern: arrows move and select.
  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(tabs[next].metric);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Blog posts"
          className="mb-8 flex flex-wrap gap-x-6 border-b border-outline-variant"
        >
          {tabs.map(({ metric, label }, i) => {
            const selected = metric === active;
            return (
              <button
                key={metric}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${metric}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(metric)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "-mb-px min-h-12 border-b-4 text-base font-semibold",
                  selected
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      <div
        key={active}
        id={`${baseId}-panel`}
        role={tabs.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={tabs.length > 1 ? `${baseId}-tab-${active}` : undefined}
        className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10"
      >
        <FeaturedPost post={featured} metric={active} />

        {rest.length > 0 && (
          <ol className="flex flex-col divide-y divide-outline-variant">
            {rest.map((post, i) => (
              <li key={post.slug}>
                <RankedPost post={post} rank={i + 2} metric={active} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

function FeaturedPost({ post, metric }: { post: BlogPost; metric: Metric }) {
  return (
    <a
      href={post.href}
      className="group flex flex-col"
    >
      <div className="site-shot relative aspect-[16/9] overflow-hidden">
        <Cover post={post} sizes="(min-width: 1024px) 700px, 100vw" priority />
      </div>
      <div className="flex flex-col pt-5">
        <PostEyebrow post={post} />
        <h3 className="text-band font-bold leading-[1.2] underline-offset-4 group-hover:underline">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-3 text-muted-foreground">
            {post.excerpt}
          </p>
        )}
        <PostStats post={post} metric={metric} className="mt-4" />
      </div>
    </a>
  );
}

function RankedPost({
  post,
  rank,
  metric,
}: {
  post: BlogPost;
  rank: number;
  metric: Metric;
}) {
  return (
    <a
      href={post.href}
      className="group flex items-start gap-4 py-5"
    >
      {metric !== "latest" && (
        <span
          className="w-6 shrink-0 text-lg font-bold tabular-nums leading-snug"
          aria-hidden
        >
          {rank}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <PostEyebrow post={post} />
        <h3 className="text-lg font-semibold leading-snug underline-offset-4 group-hover:underline">
          {metric !== "latest" && <span className="sr-only">Rank {rank}: </span>}
          {post.title}
        </h3>
        <PostStats post={post} metric={metric} className="mt-2" />
      </div>
      <div className="relative hidden size-20 shrink-0 overflow-hidden rounded-control bg-surface-sunken sm:block">
        <Cover post={post} sizes="80px" />
      </div>
    </a>
  );
}

function Cover({
  post,
  sizes,
  priority = false,
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
}) {
  if (!post.coverImageUrl) {
    return (
      <div
        className="flex size-full items-center justify-center bg-accent text-3xl font-bold text-accent-foreground"
        aria-hidden
      >
        {post.title.charAt(0)}
      </div>
    );
  }
  return (
    <CoverImage
      src={post.coverImageUrl}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
    />
  );
}

function PostEyebrow({ post }: { post: BlogPost }) {
  return (
    <p className="mb-1.5 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
      {post.category && (
        <>
          <span className="font-medium">{post.category}</span>
        </>
      )}
      <time dateTime={post.publishedAt}>
        {dateFormat.format(new Date(post.publishedAt))}
      </time>
    </p>
  );
}

function PostStats({
  post,
  metric,
  className,
}: {
  post: BlogPost;
  metric: Metric;
  className?: string;
}) {
  // The metric the tab ranks by is emphasised; the others stay quiet.
  const stat = (active: boolean) =>
    cn("inline-flex items-center gap-1", active && "font-medium text-foreground");

  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground",
        className,
      )}
    >
      <span className={stat(false)}>
        {post.readingMinutes} min read
      </span>
      {metric !== "latest" && (<>
      <span className={stat(metric === "views")}>
        <Eye className="size-4" aria-hidden />
        {numberFormat.format(post.views)}
        <span className="sr-only"> views</span>
      </span>
      <span className={stat(metric === "likes")}>
        <Heart
          className={cn("size-4", metric === "likes" && "fill-current text-[var(--site-danger)]")}
          aria-hidden
        />
        {numberFormat.format(post.likes)}
        <span className="sr-only"> likes</span>
      </span>
      </>)}
    </p>
  );
}
