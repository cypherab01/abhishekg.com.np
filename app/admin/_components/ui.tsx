import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";

export const inputClass = "site-input";

/** Small square control inside a row: drag handle, edit, delete. */
export const iconButtonClass =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-control text-muted-foreground transition-colors hover:bg-surface-sunken hover:text-foreground disabled:opacity-40";

export const handleClass = cn(
  iconButtonClass,
  "cursor-grab touch-none active:cursor-grabbing",
);

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="mb-3 inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2"
    >
      {label}
    </Link>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-8 md:mb-10">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <h1 className="site-display text-4xl">{title}</h1>
        {action && <div className="flex flex-wrap gap-3">{action}</div>}
      </div>
      {description && (
        <p className="mt-3 max-w-[54ch] text-muted-foreground">{description}</p>
      )}
    </header>
  );
}

/**
 * One part of a page or form: title on the left, content on the right, the
 * same column the public pages use.
 */
export function Section({
  title,
  hint,
  id,
  stacked = false,
  children,
}: {
  title: string;
  hint?: React.ReactNode;
  id?: string;
  /** Title above the content, for sections inside a narrow column. */
  stacked?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "grid grid-cols-1 gap-x-10 gap-y-5 border-t-2 border-foreground py-7",
        !stacked && "lg:grid-cols-[13rem_minmax(0,1fr)]",
      )}
    >
      <div>
        <h2 id={id} className="text-xl font-bold leading-tight">
          {title}
        </h2>
        {hint && (
          <p className="mt-2 max-w-[40ch] text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function EmptyState({
  title,
  children,
  href,
  action,
}: {
  title: string;
  children: React.ReactNode;
  href?: string;
  action?: string;
}) {
  return (
    <div className="border-t-2 border-foreground py-8">
      <p className="text-xl font-bold">{title}</p>
      <p className="mt-2 max-w-[54ch] text-muted-foreground">{children}</p>
      {href && action && (
        <Link href={href} className={cn(buttonVariants(), "mt-5")}>
          {action}
        </Link>
      )}
    </div>
  );
}

export function ErrorNote({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="mb-6 max-w-[65ch] rounded-control bg-danger-container p-4 font-medium text-on-danger-container"
    >
      {children}
    </p>
  );
}

/** Marks what is new or current. Always a word, never color alone. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-control bg-marigold px-1.5 text-sm font-semibold leading-6 text-on-marigold">
      {children}
    </span>
  );
}

/**
 * A plain ruled table. It scrolls inside its own box as a last resort;
 * secondary columns fold into the first one before it comes to that.
 */
export function TableShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto border-t-2 border-foreground">
      <table className="w-full border-collapse">{children}</table>
    </div>
  );
}

export const thClass =
  "whitespace-nowrap py-2 pr-5 text-left text-sm font-semibold text-muted-foreground";

export const tdClass = "border-t border-outline-variant py-3 pr-5 align-top";

export const trClass = "hover:bg-surface-tinted";
