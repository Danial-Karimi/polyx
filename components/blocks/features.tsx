import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `blocks/features` (https://vibefarsi.ir/blocks/features)
 * to the POLYX card style. Optional header is centered; pass no title to embed
 * the grid beside your own heading.
 */
export interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const columnClass = {
  1: "grid-cols-1",
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export function FeaturesBlock({
  eyebrow,
  title,
  description,
  features,
  columns = 3,
  className,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  features: Feature[];
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}) {
  return (
    <div className={className}>
      {(eyebrow || title || description) && (
        <div className="mx-auto mb-10 max-w-2xl text-center">
          {eyebrow && <p className="text-sm font-semibold text-accent">{eyebrow}</p>}
          {title && <h2 className="mt-2 text-3xl font-extrabold leading-[1.5]">{title}</h2>}
          {description && <p className="mt-4 text-base leading-[2] text-muted">{description}</p>}
        </div>
      )}
      <ul className={cn("grid gap-4", columnClass[columns])}>
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <li key={feature.title} className="card card-interactive group h-full p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="icon-tile">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.08rem] font-bold leading-[1.6]">{feature.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-[2] text-muted">{feature.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
