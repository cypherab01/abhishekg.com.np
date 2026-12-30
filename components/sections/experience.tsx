import type { Experience } from "@/db/schema";
import { Section } from "@/components/layout/section";
import { Timeline, TimelineItem } from "@/components/ui/timeline";

export function ExperienceSection({
  experiences,
  title,
  id = "experience",
  visibleLines,
}: {
  experiences: Experience[];
  title: string;
  id?: string;
  visibleLines?: number;
}) {
  if (experiences.length === 0) return null;

  return (
    <Section id={id} title={title}>
      <Timeline>
        {experiences.map((exp) => (
          <TimelineItem
            key={exp.id}
            title={exp.title}
            subtitle={[exp.company, exp.location].filter(Boolean).join(", ")}
            date={`${exp.startDate}${exp.endDate ? ` – ${exp.endDate}` : ""}`}
            description={exp.responsibilities}
            visibleLines={visibleLines}
          />
        ))}
      </Timeline>
    </Section>
  );
}
