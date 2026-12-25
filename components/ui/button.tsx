import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/button` (https://vibefarsi.ir/components/button)
 * to the POLYX violet design system. `buttonClass` lets links share the same look.
 */

type Variant = "default" | "secondary" | "outline" | "ghost" | "brand" | "destructive";
type Size = "sm" | "md" | "lg" | "icon";

const variants: Record<Variant, string> = {
  default: "btn btn-primary",
  brand: "btn btn-primary",
  secondary: "btn btn-ghost",
  outline: "btn btn-ghost",
  ghost: "text-muted hover:text-fg",
  destructive: "btn border border-danger/50 bg-danger/10 text-danger hover:bg-danger/20",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-[0.8125rem]",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
  icon: "size-11 min-h-0 px-0",
};

export function buttonClass({
  variant = "default",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold leading-[1.2]",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-strong",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
    className,
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "default",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}
