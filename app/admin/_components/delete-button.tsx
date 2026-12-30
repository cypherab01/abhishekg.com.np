"use client";

import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Quiet until pointed at, so a list of rows is not a column of red. The
 * question names what goes, and doubles as the accessible name.
 */
export function DeleteButton({
  confirmLabel,
  withText = false,
}: {
  confirmLabel: string;
  withText?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!confirm(confirmLabel)) e.preventDefault();
      }}
      aria-label={confirmLabel.replace(/\?$/, "")}
      title="Delete"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-control text-muted-foreground transition-colors hover:bg-danger-container hover:text-on-danger-container disabled:opacity-50",
        withText ? "min-h-11 px-3 font-semibold" : "size-10 shrink-0",
      )}
    >
      <Trash2 className="size-4" aria-hidden />
      {withText && (pending ? "Deleting" : "Delete")}
    </button>
  );
}
