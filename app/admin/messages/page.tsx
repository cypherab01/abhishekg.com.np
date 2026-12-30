import Link from "next/link";
import { getMessages } from "@/db/queries";
import type { Message } from "@/db/schema";
import { toggleMessageRead, deleteMessage } from "../actions";
import { DeleteButton } from "../_components/delete-button";
import { EmptyState, PageHeader, Tag } from "../_components/ui";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

type MessageFilter = "all" | "unread" | "read";

function normalizeFilter(value?: string): MessageFilter {
  return value === "unread" || value === "read" ? value : "all";
}

/** Link back into this page, keeping the active filter and picking a message. */
function messagesHref(tab: MessageFilter, id?: number): string {
  const params = new URLSearchParams();
  if (tab !== "all") params.set("tab", tab);
  if (id !== undefined) params.set("id", String(id));
  const query = params.toString();
  return query ? `/admin/messages?${query}` : "/admin/messages";
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

const shortDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});

/**
 * Mail-client shorthand: time for today, day and month for this year, and a
 * full date once it is older. Keeps the list column narrow and scannable.
 */
function listTimestamp(date: Date, now: Date): string {
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay) return timeFormat.format(date);
  if (date.getFullYear() === now.getFullYear()) {
    return shortDateFormat.format(date);
  }
  return String(date.getFullYear());
}

/** A one-line preview of the body, with newlines collapsed to spaces. */
function preview(message: string): string {
  return message.replace(/\s+/g, " ").trim();
}

function MessageRow({
  msg,
  tab,
  selected,
  now,
}: {
  msg: Message;
  tab: MessageFilter;
  selected: boolean;
  now: Date;
}) {
  return (
    <Link
      href={messagesHref(tab, msg.id)}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "block border-b border-outline-variant px-3 py-3 -outline-offset-3",
        selected ? "bg-surface-sunken" : "hover:bg-surface-tinted",
      )}
    >
      <span className="flex items-baseline justify-between gap-3">
        <span className={cn("truncate", !msg.read && "font-bold")}>
          {msg.name}
        </span>
        <span className="flex shrink-0 items-baseline gap-2 text-sm tabular-nums text-muted-foreground">
          {!msg.read && <Tag>New</Tag>}
          {listTimestamp(msg.createdAt, now)}
        </span>
      </span>
      <span className="mt-1 line-clamp-2 text-sm text-muted-foreground">
        {preview(msg.message)}
      </span>
    </Link>
  );
}

/** Site hostname, used only to name the site in the reply subject line. */
function siteName(): string {
  try {
    return new URL(process.env.NEXT_PUBLIC_APP_URL ?? "").hostname;
  } catch {
    return "the site";
  }
}

function MessageDetail({ msg, tab }: { msg: Message; tab: MessageFilter }) {
  const replyHref = `mailto:${msg.email}?subject=${encodeURIComponent(
    `Re: your message to ${siteName()}`,
  )}`;

  return (
    <article>
      {/* The two panes sit side by side on large screens, so the way back is
          only needed below that. */}
      <Link
        href={messagesHref(tab)}
        className="mb-3 inline-flex min-h-11 items-center underline underline-offset-4 lg:hidden"
      >
        All messages
      </Link>

      <header className="border-b border-outline-variant pb-5">
        <h2 className="text-2xl font-bold leading-tight">{msg.name}</h2>
        <p className="mt-1 break-all text-muted-foreground">{msg.email}</p>
        <p className="text-muted-foreground">
          <time dateTime={msg.createdAt.toISOString()}>
            {dateFormat.format(msg.createdAt)}
          </time>
        </p>
      </header>

      {/* `pre-wrap` keeps the sender's own line breaks intact. */}
      <div className="max-w-[54ch] whitespace-pre-wrap break-words py-6 text-lg leading-relaxed">
        {msg.message}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-outline-variant pt-5">
        <a href={replyHref} className={buttonVariants()}>
          Reply by email
        </a>
        <form action={toggleMessageRead}>
          <input type="hidden" name="id" value={msg.id} />
          <input type="hidden" name="read" value={(!msg.read).toString()} />
          <button type="submit" className={buttonVariants({ variant: "outline" })}>
            {msg.read ? "Mark as new" : "Mark as read"}
          </button>
        </form>
        <form action={deleteMessage} className="ml-auto">
          <input type="hidden" name="id" value={msg.id} />
          <DeleteButton
            withText
            confirmLabel={`Delete the message from ${msg.name}?`}
          />
        </form>
      </div>
    </article>
  );
}

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; id?: string }>;
}) {
  const [{ tab, id }, messages] = await Promise.all([
    searchParams,
    getMessages(),
  ]);
  const activeTab = normalizeFilter(tab);
  const now = new Date();

  const unreadCount = messages.filter((msg) => !msg.read).length;
  const readCount = messages.length - unreadCount;

  const visibleMessages = messages.filter((msg) => {
    if (activeTab === "unread") return !msg.read;
    if (activeTab === "read") return msg.read;
    return true;
  });

  const selectedId = id ? Number(id) : undefined;
  const selected =
    selectedId !== undefined
      ? visibleMessages.find((msg) => msg.id === selectedId)
      : undefined;
  // A message deleted or filtered out leaves a stale `?id=` in the URL.
  const staleSelection = selectedId !== undefined && !selected;

  const tabs = [
    { label: "All", value: "all" as const, count: messages.length },
    { label: "New", value: "unread" as const, count: unreadCount },
    { label: "Read", value: "read" as const, count: readCount },
  ];

  return (
    <div>
      <PageHeader title="Messages" />

      {messages.length > 0 && (
        <nav
          aria-label="Filter messages"
          className="mb-6 flex flex-wrap gap-x-7 border-b border-outline-variant"
        >
          {tabs.map((tabItem) => {
            const active = activeTab === tabItem.value;
            return (
              <Link
                key={tabItem.value}
                href={messagesHref(tabItem.value)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-px inline-flex min-h-11 items-center gap-2 border-b-4",
                  active
                    ? "border-foreground font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tabItem.label}
                <span className="tabular-nums">{tabItem.count}</span>
              </Link>
            );
          })}
        </nav>
      )}

      {messages.length === 0 ? (
        <EmptyState title="No messages yet">
          Anything sent from the contact form on the site arrives here.
        </EmptyState>
      ) : visibleMessages.length === 0 ? (
        <p className="text-muted-foreground">
          {activeTab === "unread"
            ? "No new messages. You have read them all."
            : "No read messages."}
        </p>
      ) : (
        /* On large screens the list and the message sit side by side. Below
           that, picking a message swaps the list out for the message. */
        <div className="grid gap-x-10 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:items-start">
          <nav
            aria-label="Messages"
            className={cn(
              "lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto",
              (selected || staleSelection) && "hidden lg:block",
            )}
          >
            {visibleMessages.map((msg) => (
              <MessageRow
                key={msg.id}
                msg={msg}
                tab={activeTab}
                selected={msg.id === selectedId}
                now={now}
              />
            ))}
          </nav>

          <div
            className={cn(!selected && !staleSelection && "hidden lg:block")}
          >
            {selected ? (
              <MessageDetail msg={selected} tab={activeTab} />
            ) : staleSelection ? (
              <p className="text-muted-foreground">
                That message is no longer in this list.{" "}
                <Link
                  href={messagesHref(activeTab)}
                  className="underline underline-offset-4"
                >
                  Back to the list
                </Link>
              </p>
            ) : (
              <p className="text-muted-foreground">
                Choose a message to read it.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
