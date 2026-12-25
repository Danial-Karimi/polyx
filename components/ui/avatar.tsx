import { cn, fa } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/avatar` (https://vibefarsi.ir/components/avatar)
 * to the POLYX monogram tile. Photo when `src` is set, otherwise the initial.
 */

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-[1.35rem]" };

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const initial = name.trim().charAt(0);
  return (
    <span
      title={name}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/25 bg-accent/10 font-bold text-accent-strong",
        sizes[size],
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatars are tiny
        <img src={src} alt={name} className="size-full object-cover" />
      ) : (
        <span aria-hidden="true" lang="en">
          {initial}
        </span>
      )}
    </span>
  );
}

/** Overlapping avatars with a «+n» tail. */
export function AvatarGroup({
  people,
  max = 4,
  size = "md",
  className,
}: {
  people: { name: string; src?: string }[];
  max?: number;
  size?: AvatarProps["size"];
  className?: string;
}) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((p, i) => (
        <Avatar
          key={p.name}
          {...p}
          size={size}
          className={cn("ring-2 ring-bg", i > 0 && "-ms-2")}
        />
      ))}
      {rest > 0 && <span className="ms-2 text-xs text-muted">{fa(rest)} نفر دیگر</span>}
    </div>
  );
}
