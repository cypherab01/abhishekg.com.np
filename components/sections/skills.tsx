import { Section } from "@/components/layout/section";

interface SkillCategory {
  id?: number;
  label: string;
  items: Array<{ id?: number; name: string }>;
}

/** A plain list per group: quicker to scan than a wall of chips. */
export function SkillsSection({
  skillCategories,
}: {
  skillCategories: SkillCategory[];
}) {
  if (skillCategories.length === 0) return null;

  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-4">
        {skillCategories.map((category) => (
          <div
            key={category.id ?? category.label}
            className="grid gap-x-6 sm:grid-cols-[9rem_1fr]"
          >
            <dt className="font-bold">{category.label}</dt>
            <dd className="text-muted-foreground">
              {category.items.map((skill) => skill.name).join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
