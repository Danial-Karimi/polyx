import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `backgrounds/aurora` (https://vibefarsi.ir/backgrounds/aurora)
 * with the POLYX violet palette. Needs the `aurora` keyframes from globals.css.
 */
export function AuroraBackground({ className }: { className?: string }) {
  const blob = "absolute rounded-full blur-3xl";
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <span
        className={cn(blob, "-start-1/4 -top-1/3 size-[70%] bg-accent/20")}
        style={{ animation: "aurora 16s ease-in-out infinite alternate" }}
      />
      <span
        className={cn(blob, "-end-1/4 top-0 size-[60%] bg-accent/25")}
        style={{ animation: "aurora 14s ease-in-out -5s infinite alternate" }}
      />
      <span
        className={cn(blob, "bottom-[-30%] start-1/4 size-[60%] bg-fg/10")}
        style={{ animation: "aurora 14s ease-in-out -9s infinite alternate" }}
      />
    </div>
  );
}
