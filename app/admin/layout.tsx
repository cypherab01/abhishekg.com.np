import type { Metadata } from "next";
import { isAuthenticated } from "@/lib/auth";
import { getUnreadMessageCount, getProfile } from "@/db/queries";
import { AdminSidebar } from "./admin-sidebar";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAuthenticated();

  // Unauthenticated users only ever see the login page (middleware enforces).
  if (!authed) {
    return (
      <>
        {children}
        <Toaster />
      </>
    );
  }

  const [unread, profile] = await Promise.all([
    getUnreadMessageCount(),
    getProfile(),
  ]);

  return (
    <div className="flex min-h-dvh flex-col [overflow-wrap:break-word] md:flex-row">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AdminSidebar name={profile?.name ?? "Portfolio"} unread={unread} />
      <main
        id="main"
        className="w-full min-w-0 max-w-[1160px] flex-1 px-5 py-8 md:px-10 md:py-10 xl:px-14 has-data-wide:max-w-none"
      >
        {children}
      </main>
      <Toaster />
    </div>
  );
}
