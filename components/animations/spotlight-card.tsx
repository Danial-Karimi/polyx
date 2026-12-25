"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `animations/spotlight-card` (https://vibefarsi.ir/animations/spotlight-card)
 * to the POLYX surface: the pointer glow uses the violet accent and leaves the
 * card's own `.card` styling in control of border and background.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [p, setP] = React.useState({ x: -400, y: -400 });
  const glow = `radial-gradient(240px circle at ${p.x}px ${p.y}px, rgb(167 139 250 / 16%), transparent 70%)`;
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setP({ x: -400, y: -400 })}
      className={cn("relative", className)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{ background: glow }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
