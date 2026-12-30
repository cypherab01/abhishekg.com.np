export const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Content follows the order visitors meet it on the site. */
export const adminNavGroups = [
  {
    label: null,
    links: [
      { label: "Overview", href: "/admin" },
      { label: "Messages", href: "/admin/messages" },
    ],
  },
  {
    label: "On the site",
    links: [
      { label: "Profile", href: "/admin/profile" },
      { label: "Projects", href: "/admin/projects" },
      { label: "Experience", href: "/admin/experience" },
      { label: "Education", href: "/admin/education" },
      { label: "Skills", href: "/admin/skills" },
      { label: "Resume", href: "/admin/resume" },
    ],
  },
] as const;
