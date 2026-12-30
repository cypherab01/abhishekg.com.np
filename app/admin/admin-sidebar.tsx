"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavGroups } from "@/lib/nav";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { logout } from "./actions";
import { cn } from "@/lib/utils";

/**
 * A plain column of names on wide screens; on a phone, one bar with a Menu
 * button, so the page itself is what opens first.
 */
export function AdminSidebar({
  name,
  unread,
}: {
  name: string;
  unread: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="sticky top-0 z-30 border-b border-outline-variant bg-background md:flex md:h-dvh md:w-60 md:shrink-0 md:flex-col md:overflow-y-auto md:border-r md:border-b-0 md:py-7">
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 px-5 md:min-h-0 md:pb-6">
        <Link href="/admin" onClick={close} className="py-1 leading-tight">
          <span className="block font-bold">{name}</span>
          <span className="block text-sm text-muted-foreground">
            Content manager
          </span>
        </Link>
        <Button
          variant="outline"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="admin-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
          {!open && unread > 0 && (
            <span className="rounded-control bg-marigold px-1.5 text-sm text-on-marigold">
              {unread}
              <span className="sr-only"> new messages</span>
            </span>
          )}
        </Button>
      </div>

      <div
        id="admin-menu"
        className={cn(
          "max-h-[calc(100dvh-4rem)] flex-1 flex-col overflow-y-auto pb-5 md:flex md:max-h-none md:overflow-visible md:pb-0",
          open ? "flex" : "hidden",
        )}
      >
        <nav aria-label="Dashboard" className="space-y-5">
          {adminNavGroups.map((group) => (
            <div key={group.label ?? "top"}>
              {group.label && (
                <p className="px-5 pb-1 text-sm text-muted-foreground">
                  {group.label}
                </p>
              )}
              <ul>
                {group.links.map((link) => {
                  const active =
                    link.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 items-center justify-between gap-3 px-5 -outline-offset-3 md:min-h-10",
                          active
                            ? "bg-marigold font-bold text-on-marigold"
                            : "hover:bg-surface-sunken",
                        )}
                      >
                        {link.label}
                        {link.href === "/admin/messages" && unread > 0 && (
                          <span className="font-semibold">{unread} new</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-auto space-y-1 px-2 pt-6">
          <Link
            href="/"
            target="_blank"
            className="flex min-h-11 items-center px-3 underline underline-offset-4 hover:decoration-2"
          >
            View site
          </Link>
          <div className="flex items-center justify-between">
            <form action={logout}>
              <Button type="submit" variant="ghost" className="px-3">
                Sign out
              </Button>
            </form>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
