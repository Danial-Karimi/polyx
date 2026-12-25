import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/badge` (https://vibefarsi.ir/components/badge)
 * into the POLYX section-pill style.
 */

type Variant = "default" | "secondary" | "outline" | "success" | "warning" | "brand" | "destructive";

const variants: Record<Variant, string> = {
  default: "border-line bg-white/[0.04] text-fg",
  secondary: "border-line bg-white/[0.04] text-muted",
  outline: "border-line-strong bg-transparent text-fg",
  success: "border-emerald/25 bg-emerald/10 text-emerald",
  warning: "border-warning/25 bg-warning/10 text-warning",
  brand: "border-accent/25 bg-accent/10 text-accent-strong",
  destructive: "border-danger/25 bg-danger/10 text-danger",
};

export function Badge({
  className,
  variant = "brand",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold leading-none",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
