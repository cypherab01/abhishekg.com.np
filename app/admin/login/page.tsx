import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="site-field flex min-h-dvh flex-col justify-center px-5 py-12 md:px-[12vw]">
      <div className="w-full max-w-md">
        <h1 className="site-display text-section">Content manager</h1>
        <p className="mt-3 mb-8">Sign in to edit what the site shows.</p>
        <LoginForm />
      </div>
    </main>
  );
}
