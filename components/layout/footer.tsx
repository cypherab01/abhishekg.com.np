import type { Profile } from "@/db/schema";

export function Footer({ profile }: { profile: Profile }) {
  const links = [
    profile.github && { label: "GitHub", href: profile.github },
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin },
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "Resume (PDF)", href: "/api/resume" },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer id="footer">
      <div className="site-container flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
          {profile.location && `, ${profile.location}`}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-block py-3 font-medium underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
