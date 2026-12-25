"use client";

import * as React from "react";
import { cn, fa } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/textarea` (https://vibefarsi.ir/components/textarea)
 * to POLYX field tokens.
 */

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Grow with content instead of scrolling. */
  autoResize?: boolean;
  /** Show a «۲۴ / ۱۲۰» counter (requires maxLength). */
  showCount?: boolean;
}

export function Textarea({
  className,
  autoResize,
  showCount,
  maxLength,
  onChange,
  value,
  defaultValue,
  ...props
}: TextareaProps) {
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const [len, setLen] = React.useState(String(value ?? defaultValue ?? "").length);

  const resize = React.useCallback(() => {
    const el = ref.current;
    if (!el || !autoResize) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [autoResize]);

  React.useEffect(resize, [resize, value]);

  return (
    <div className="space-y-1">
      <textarea
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={(e) => {
          setLen(e.target.value.length);
          resize();
          onChange?.(e);
        }}
        className={cn(
          "block min-h-36 w-full rounded-[0.875rem] border border-field bg-bg-soft px-4 py-3 text-base leading-[1.9] text-fg",
          "placeholder:text-subtle transition-[border-color,background-color,box-shadow] duration-200",
          "hover:border-accent/70 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/15",
          "aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
          autoResize ? "resize-none overflow-hidden" : "resize-y",
          className,
        )}
        {...props}
      />
      {showCount && maxLength ? (
        <p className="text-end text-[0.8125rem] text-subtle" aria-live="polite">
          {fa(len)} / {fa(maxLength)}
        </p>
      ) : null}
    </div>
  );
}
