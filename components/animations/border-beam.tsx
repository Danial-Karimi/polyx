import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `animations/border-beam` (https://vibefarsi.ir/animations/border-beam)
 * to the POLYX violet accent. A light travels around the border of the active panel.
 */
export function BorderBeam({
  children,
  className,
  duration = 6,
  color = "var(--color-accent)",
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  color?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[1.55rem] p-px", className)}>
      <span
        aria-hidden="true"
        className="absolute inset-[-100%] motion-reduce:hidden"
        style={{
          background: `conic-gradient(from var(--beam-angle), transparent 0 80%, ${color} 92%, transparent 100%)`,
          animation: `beam ${duration}s linear infinite`,
        }}
      />
      <div className="relative rounded-[calc(1.5rem-1px)] bg-surface">{children}</div>
    </div>
  );
}
