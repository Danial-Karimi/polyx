import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";

/**
 * Adapted from VibeFarsi `blocks/hero` (https://vibefarsi.ir/blocks/hero).
 * Customizations for POLYX:
 * - no avatar group / social-proof line (POLYX has no verified client logos yet)
 * - optional `children` slot for the system-map diagram
 * - links use `buttonClass` so CTAs stay real anchors
 * - violet surface tokens and Persian line-height
 */
export interface HeroBlockProps {
  badge?: string;
  title: React.ReactNode;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string;
  children?: React.ReactNode;
}

export function HeroBlock({
  badge,
  title,
  description,
  primary,
  secondary,
  note,
  children,
}: HeroBlockProps) {
  return (
    <div className="text-center">
      <div className="mx-auto max-w-4xl">
        {badge ? (
          <Badge variant="brand">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
            {badge}
          </Badge>
        ) : null}
        <h1
          id="hero-title"
          className="mt-7 text-[clamp(2.05rem,6.2vw,4.7rem)] font-extrabold leading-[1.4]"
        >
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[1.03rem] leading-[2.05] text-muted sm:text-[1.13rem]">
          {description}
        </p>
        {(primary || secondary) && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {primary && (
              <a href={primary.href} className={buttonClass({ size: "lg", className: "h-12 text-base" })}>
                {primary.label}
                <ArrowLeft aria-hidden="true" />
              </a>
            )}
            {secondary && (
              <a
                href={secondary.href}
                className={buttonClass({
                  variant: "outline",
                  size: "lg",
                  className: "h-12 text-base",
                })}
              >
                {secondary.label}
              </a>
            )}
          </div>
        )}
        {note ? <p className="mt-5 text-[0.82rem] leading-[1.9] text-subtle">{note}</p> : null}
      </div>
      {children ? (
        <div className="relative mx-auto mt-14 max-w-5xl text-start lg:mt-20">{children}</div>
      ) : null}
    </div>
  );
}
