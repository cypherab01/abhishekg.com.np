"use client";

import { useId, useMemo, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type {
  Education,
  Project,
  ResumeConfig,
  ResumeHeaderField,
  ResumeSection,
  ResumeSectionKey,
} from "@/db/schema";
import { saveResumeConfig } from "../actions";
import { Section, handleClass, inputClass } from "../_components/ui";
import { SaveBar } from "../_components/submit-button";
import { Button } from "@/components/ui/button";

type ExperienceGroup = {
  id: number;
  label: string;
  items: {
    id: number;
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    current: boolean;
    responsibilities: string[];
  }[];
};

type SkillGroup = {
  id: number;
  label: string;
  items: { id: number; name: string }[];
};

const SECTION_LABELS: Record<ResumeSectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
};

const HEADER_FIELD_LABELS: Record<ResumeHeaderField, string> = {
  phone: "Phone",
  email: "Email",
  website: "Website",
  github: "GitHub",
  linkedin: "LinkedIn",
  location: "Location",
};

function experienceLabel(item: ExperienceGroup["items"][number]) {
  const range = `${item.startDate}–${item.current ? "Present" : item.endDate}`;
  return item.company
    ? `${item.title}, ${item.company} (${range})`
    : `${item.title} (${range})`;
}

function educationLabel(item: Education) {
  return `${item.degree}, ${item.institution} (${item.startDate}–${item.endDate})`;
}

function initLineSelections<T extends { id: number }>(
  items: T[],
  getLines: (item: T) => string[],
  saved: Record<string, number[]>,
): Map<number, Set<number>> {
  const map = new Map<number, Set<number>>();
  for (const item of items) {
    const savedIndices = saved[String(item.id)];
    const allIndices = getLines(item).map((_, i) => i);
    map.set(item.id, new Set(savedIndices ?? allIndices));
  }
  return map;
}

/**
 * Omits ids where every line is still selected, so a resume config saved
 * before a new bullet was added keeps including that new bullet by default
 * — only explicit deselections get persisted.
 */
function serializeLineSelections<T extends { id: number }>(
  items: T[],
  getLines: (item: T) => string[],
  selections: Map<number, Set<number>>,
): Record<string, number[]> {
  const result: Record<string, number[]> = {};
  for (const item of items) {
    const total = getLines(item).length;
    const selected = selections.get(item.id) ?? new Set(getLines(item).map((_, i) => i));
    if (selected.size >= total) continue;
    result[String(item.id)] = Array.from(selected).sort((a, b) => a - b);
  }
  return result;
}

function LineChecklist({
  itemId,
  lines,
  selections,
  onToggle,
}: {
  itemId: number;
  lines: string[];
  selections: Map<number, Set<number>>;
  onToggle: (itemId: number, lineIndex: number) => void;
}) {
  if (lines.length === 0) return null;
  const selected = selections.get(itemId);
  return (
    <div className="ml-7 pb-2">
      {lines.map((line, i) => (
        <label
          key={i}
          className="flex min-h-7 items-start gap-3 py-0.5 text-sm text-muted-foreground"
        >
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-primary"
            checked={selected?.has(i) ?? true}
            onChange={() => onToggle(itemId, i)}
          />
          <span>{line}</span>
        </label>
      ))}
    </div>
  );
}

function SortableSectionRow({
  section,
  onToggle,
}: {
  section: ResumeSection;
  onToggle: (key: ResumeSectionKey) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: section.key });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex items-center gap-2 border-t border-outline-variant bg-background py-1"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className={handleClass}
        aria-label={`Reorder ${SECTION_LABELS[section.key]}`}
      >
        <GripVertical className="size-4" />
      </button>
      <span className="flex-1 font-semibold">
        {SECTION_LABELS[section.key]}
      </span>
      <label className="flex min-h-10 items-center gap-2">
        <input
          type="checkbox"
          aria-label={`Show ${SECTION_LABELS[section.key]}`}
          className="size-4 shrink-0 accent-primary"
          checked={section.visible}
          onChange={() => onToggle(section.key)}
        />
        Show
      </label>
    </div>
  );
}

export function ResumeBuilder({
  config,
  experienceGroups,
  education,
  skillGroups,
  projects,
}: {
  config: ResumeConfig;
  experienceGroups: ExperienceGroup[];
  education: Education[];
  skillGroups: SkillGroup[];
  projects: Project[];
}) {
  const sectionsDndId = useId();
  const [summary, setSummary] = useState(config.summary);
  const [sections, setSections] = useState<ResumeSection[]>(config.sections);
  const [headerFields, setHeaderFields] = useState(config.headerFields);
  const [experienceIds, setExperienceIds] = useState(
    new Set<number>(config.experienceIds),
  );
  const [educationIds, setEducationIds] = useState(
    new Set<number>(config.educationIds),
  );
  const [skillIds, setSkillIds] = useState(new Set<number>(config.skillIds));
  const [projectIds, setProjectIds] = useState(
    new Set<number>(config.projectIds),
  );
  const allExperienceItems = useMemo(
    () => experienceGroups.flatMap((g) => g.items),
    [experienceGroups],
  );
  const [experienceLines, setExperienceLines] = useState(() =>
    initLineSelections(
      allExperienceItems,
      (item) => item.responsibilities,
      config.experienceLineIndices,
    ),
  );
  const [projectLines, setProjectLines] = useState(() =>
    initLineSelections(
      projects,
      (project) => project.description,
      config.projectLineIndices,
    ),
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const configPayload = useMemo(
    () => ({
      summary,
      sections,
      headerFields,
      experienceIds: Array.from(experienceIds),
      educationIds: Array.from(educationIds),
      skillIds: Array.from(skillIds),
      projectIds: Array.from(projectIds),
      experienceLineIndices: serializeLineSelections(
        allExperienceItems,
        (item) => item.responsibilities,
        experienceLines,
      ),
      projectLineIndices: serializeLineSelections(
        projects,
        (project) => project.description,
        projectLines,
      ),
    }),
    [
      summary,
      sections,
      headerFields,
      experienceIds,
      educationIds,
      skillIds,
      projectIds,
      experienceLines,
      projectLines,
      allExperienceItems,
      projects,
    ],
  );

  function toggleSet(
    set: Set<number>,
    id: number,
    setter: (next: Set<number>) => void,
  ) {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setter(next);
  }

  function toggleLine(
    map: Map<number, Set<number>>,
    setter: (next: Map<number, Set<number>>) => void,
    totalLinesByItemId: Map<number, number>,
  ) {
    return (itemId: number, lineIndex: number) => {
      const next = new Map(map);
      const total = totalLinesByItemId.get(itemId) ?? 0;
      const current = new Set(
        next.get(itemId) ?? Array.from({ length: total }, (_, i) => i),
      );
      if (current.has(lineIndex)) current.delete(lineIndex);
      else current.add(lineIndex);
      next.set(itemId, current);
      setter(next);
    };
  }

  const experienceLineTotals = useMemo(
    () =>
      new Map(allExperienceItems.map((item) => [item.id, item.responsibilities.length])),
    [allExperienceItems],
  );
  const projectLineTotals = useMemo(
    () => new Map(projects.map((project) => [project.id, project.description.length])),
    [projects],
  );
  const handleToggleExperienceLine = toggleLine(
    experienceLines,
    setExperienceLines,
    experienceLineTotals,
  );
  const handleToggleProjectLine = toggleLine(
    projectLines,
    setProjectLines,
    projectLineTotals,
  );

  function toggleSection(key: ResumeSectionKey) {
    setSections((prev) =>
      prev.map((s) => (s.key === key ? { ...s, visible: !s.visible } : s)),
    );
  }

  function toggleHeaderField(field: ResumeHeaderField) {
    setHeaderFields((prev) => ({ ...prev, [field]: !prev[field] }));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setSections((prev) => {
      const oldIndex = prev.findIndex((s) => s.key === active.id);
      const newIndex = prev.findIndex((s) => s.key === over.id);
      return arrayMove(prev, oldIndex, newIndex);
    });
  }

  async function handlePreview() {
    setIsPreviewing(true);
    setPreviewError(null);
    try {
      const res = await fetch("/api/resume/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(configPayload),
      });
      if (!res.ok) {
        throw new Error(`Preview failed (${res.status})`);
      }
      const blob = await res.blob();
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(blob);
      });
    } catch (err) {
      setPreviewError(err instanceof Error ? err.message : "Preview failed");
    } finally {
      setIsPreviewing(false);
    }
  }

  return (
    <div
      data-wide
      className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:items-start"
    >
      <form action={saveResumeConfig}>
        <input type="hidden" name="config" value={JSON.stringify(configPayload)} />

        <Section stacked title="Summary" id="resume-summary">
          <div className="space-y-4">
          <textarea
            aria-labelledby="resume-summary"
            rows={5}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className={inputClass}
          />
          </div>
        </Section>

        <Section stacked title="Contact line">
          <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {(Object.keys(HEADER_FIELD_LABELS) as ResumeHeaderField[]).map(
              (field) => (
                <label
                  key={field}
                  className="flex min-h-9 items-start gap-3 py-1"
                >
                  <input
                    type="checkbox"
                    className="mt-1 size-4 shrink-0 accent-primary"
                    checked={headerFields[field]}
                    onChange={() => toggleHeaderField(field)}
                  />
                  {HEADER_FIELD_LABELS[field]}
                </label>
              ),
            )}
          </div>
          </div>
        </Section>

        <Section stacked title="Order of parts">
          <div className="space-y-4">
          <DndContext
            id={sectionsDndId}
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={sections.map((s) => s.key)}
              strategy={verticalListSortingStrategy}
            >
              <div className="border-b border-outline-variant">
                {sections.map((section) => (
                  <SortableSectionRow
                    key={section.key}
                    section={section}
                    onToggle={toggleSection}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          </div>
        </Section>

        <Section stacked title="Experience">
          <div className="space-y-4">
          {experienceGroups.map((group) => (
            <div key={group.id} className="space-y-1.5">
              <p className="font-semibold">
                {group.label}
              </p>
              {group.items.map((item) => (
                <div key={item.id} className="space-y-1">
                  <label className="flex min-h-9 items-start gap-3 py-1">
                    <input
                      type="checkbox"
                      className="mt-1 size-4 shrink-0 accent-primary"
                      checked={experienceIds.has(item.id)}
                      onChange={() =>
                        toggleSet(experienceIds, item.id, setExperienceIds)
                      }
                    />
                    {experienceLabel(item)}
                  </label>
                  <LineChecklist
                    itemId={item.id}
                    lines={item.responsibilities}
                    selections={experienceLines}
                    onToggle={handleToggleExperienceLine}
                  />
                </div>
              ))}
            </div>
          ))}
          </div>
        </Section>

        <Section stacked title="Education">
          <div className="space-y-4">
          {education.map((item) => (
            <label
              key={item.id}
              className="flex min-h-9 items-start gap-3 py-1"
            >
              <input
                type="checkbox"
                className="mt-1 size-4 shrink-0 accent-primary"
                checked={educationIds.has(item.id)}
                onChange={() => toggleSet(educationIds, item.id, setEducationIds)}
              />
              {educationLabel(item)}
            </label>
          ))}
          </div>
        </Section>

        <Section stacked title="Skills">
          <div className="space-y-4">
          {skillGroups.map((group) => (
            <div key={group.id} className="space-y-1.5">
              <p className="font-semibold">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {group.items.map((item) => (
                  <label
                    key={item.id}
                    className="flex min-h-9 items-start gap-3 py-1"
                  >
                    <input
                      type="checkbox"
                      className="mt-1 size-4 shrink-0 accent-primary"
                      checked={skillIds.has(item.id)}
                      onChange={() => toggleSet(skillIds, item.id, setSkillIds)}
                    />
                    {item.name}
                  </label>
                ))}
              </div>
            </div>
          ))}
          </div>
        </Section>

        <Section stacked title="Projects">
          <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="space-y-1">
              <label className="flex min-h-9 items-start gap-3 py-1">
                <input
                  type="checkbox"
                  className="mt-1 size-4 shrink-0 accent-primary"
                  checked={projectIds.has(project.id)}
                  onChange={() => toggleSet(projectIds, project.id, setProjectIds)}
                />
                {project.name}
              </label>
              <LineChecklist
                itemId={project.id}
                lines={project.description}
                selections={projectLines}
                onToggle={handleToggleProjectLine}
              />
            </div>
          ))}
          </div>
        </Section>

        <SaveBar label="Save resume" />
      </form>

      <div className="space-y-4 border-t-2 border-foreground pt-7 xl:sticky xl:top-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Preview</h2>
          <Button
            type="button"
            variant="outline"
            onClick={handlePreview}
            disabled={isPreviewing}
          >
            {isPreviewing
              ? "Building"
              : previewUrl
                ? "Update preview"
                : "Show preview"}
          </Button>
        </div>
        {previewError && (
          <p role="alert" className="font-medium text-destructive">
            {previewError}. Your choices are still here, so try again.
          </p>
        )}
        {previewUrl ? (
          <iframe
            src={`${previewUrl}#view=FitH&navpanes=0`}
            className="site-shot h-[80dvh] w-full xl:h-[calc(100dvh-8.5rem)]"
            title="Resume preview"
          />
        ) : (
          <p className="max-w-[45ch] text-muted-foreground">
            See the PDF with your current choices before saving. Nothing changes
            for visitors until you save.
          </p>
        )}
      </div>
    </div>
  );
}
