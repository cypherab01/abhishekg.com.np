import { cn } from "@/lib/utils";
import { inputClass } from "./ui";

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  step,
  required,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  step?: string | number;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        step={type === "number" ? step ?? "any" : undefined}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? undefined}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className={inputClass}
      />
      {hint && (
        <p id={`${name}-hint`} className="max-w-[60ch] text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  rows = 4,
  required,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block font-semibold">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? undefined}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className={cn(inputClass, "resize-y")}
      />
      {hint && (
        <p id={`${name}-hint`} className="max-w-[60ch] text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Checkbox({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex min-h-11 items-center gap-3">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="size-5 shrink-0 accent-primary"
      />
      {label}
    </label>
  );
}

export function Select({
  label,
  name,
  defaultValue,
  hint,
  children,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block font-semibold">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className={inputClass}
      >
        {children}
      </select>
      {hint && (
        <p id={`${name}-hint`} className="max-w-[60ch] text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
