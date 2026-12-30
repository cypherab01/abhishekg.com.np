import type { Education } from "@/db/schema";
import { Section } from "@/components/layout/section";

function gradeOf(edu: Education) {
  if (edu.gradeValue == null) return null;
  if (edu.isPercentage) return `${edu.gradeValue}%`;
  return `CGPA ${edu.gradeValue}${edu.gradeScale ? ` of ${edu.gradeScale}` : ""}`;
}

export function EducationSection({ education }: { education: Education[] }) {
  if (education.length === 0) return null;

  return (
    <Section id="education" title="Education">
      <ul className="space-y-7">
        {education.map((edu) => (
          <li key={edu.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-card-title font-bold leading-snug">
                {edu.degree}
              </h3>
              <p className="text-sm tabular-nums text-muted-foreground">
                {edu.startDate} – {edu.endDate}
              </p>
            </div>
            <p className="mt-1 text-muted-foreground">
              {[edu.institution, edu.university, gradeOf(edu)]
                .filter(Boolean)
                .join(", ")}
            </p>
            {edu.description && (
              <p className="mt-3 max-w-[54ch] leading-relaxed text-muted-foreground">{edu.description}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
