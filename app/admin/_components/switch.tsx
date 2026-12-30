"use client";

import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  label,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  /** Accessible name; the switch has no visible label of its own. */
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className="inline-flex h-10 shrink-0 items-center rounded-control disabled:opacity-60"
    >
      <span
        aria-hidden
        className={cn(
          "flex h-6 w-11 items-center rounded-full border-2 transition-colors duration-150",
          checked
            ? "justify-end border-primary bg-primary"
            : "justify-start border-border bg-background",
        )}
      >
        <span
          className={cn(
            "mx-0.5 size-4 rounded-full",
            checked ? "bg-primary-foreground" : "bg-border",
          )}
        />
      </span>
    </button>
  );
}
