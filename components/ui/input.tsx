import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/input` (https://vibefarsi.ir/components/input)
 * to POLYX field tokens. RTL by default; pass `dir="ltr"` for email and codes.
 */

const fieldClass =
  "flex w-full min-w-0 rounded-[0.875rem] border border-field bg-bg-soft px-4 text-base text-fg placeholder:text-subtle transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/70 focus-visible:outline-none focus-visible:border-accent focus-visible:ring-4 focus-visible:ring-accent/15 aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  startAddon?: React.ReactNode;
  endAddon?: React.ReactNode;
  error?: string;
}

export function Input({
  className,
  type,
  startAddon,
  endAddon,
  error,
  id,
  dir,
  ...props
}: InputProps) {
  const grouped = Boolean(startAddon || endAddon);
  const input = (
    <input
      id={id}
      type={type}
      dir={grouped ? undefined : dir}
      aria-invalid={error ? true : undefined}
      className={cn(
        grouped ? "h-full min-w-0 flex-1 bg-transparent px-0 text-base outline-none" : cn("h-12", fieldClass),
        className,
      )}
      {...props}
    />
  );

  if (!grouped) return withError(input, error);

  return withError(
    <div
      dir={dir}
      className={cn(fieldClass, "h-12 items-center gap-2", error && "border-danger")}
    >
      {startAddon && <span className="shrink-0 text-subtle">{startAddon}</span>}
      {input}
      {endAddon && <span className="shrink-0 text-subtle">{endAddon}</span>}
    </div>,
    error,
  );
}

function withError(node: React.ReactNode, error?: string) {
  if (!error) return node;
  return (
    <div className="space-y-1.5">
      {node}
      <p className="text-[0.8125rem] leading-[1.8] text-danger">{error}</p>
    </div>
  );
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("text-[0.9rem] font-semibold text-fg", className)} {...props} />;
}

/** Stacks a Label above a control with consistent spacing. */
export function Field({
  label,
  htmlFor,
  hint,
  hintId,
  className,
  children,
}: {
  label: React.ReactNode;
  htmlFor?: string;
  hint?: React.ReactNode;
  hintId?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && <p id={hintId} className="text-[0.8125rem] leading-[1.8] text-subtle">{hint}</p>}
    </div>
  );
}
