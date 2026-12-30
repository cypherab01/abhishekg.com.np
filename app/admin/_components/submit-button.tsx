"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function SubmitButton({ label = "Save" }: { label?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? "Saving" : label}
    </Button>
  );
}

/** Keeps saving within reach on forms longer than the screen. */
export function SaveBar({
  label,
  viewHref,
}: {
  label: string;
  /** The public page this form changes, when it has one. */
  viewHref?: string;
}) {
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border bg-background py-4">
      <SubmitButton label={label} />
      {viewHref && (
        <Link
          href={viewHref}
          target="_blank"
          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2"
        >
          View live page
        </Link>
      )}
    </div>
  );
}
