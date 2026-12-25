"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Adapted from VibeFarsi `components/accordion` (https://vibefarsi.ir/components/accordion)
 * to POLYX hairline surfaces.
 */

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Allow several panels open at once. */
  multiple?: boolean;
  defaultOpen?: string[];
  className?: string;
  idPrefix?: string;
}

/** آکاردئون. Chevron at the inline-end; height animates with CSS grid, no measuring. */
export function Accordion({
  items,
  multiple,
  defaultOpen = [],
  className,
  idPrefix = "acc",
}: AccordionProps) {
  const [open, setOpen] = React.useState<string[]>(defaultOpen);
  const toggle = (id: string) =>
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : multiple ? [...o, id] : [id]));

  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-surface", className)}>
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        return (
          <div key={it.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-${it.id}`}
                onClick={() => toggle(it.id)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-[1.05rem] font-semibold leading-[1.7] text-fg transition-colors duration-200 hover:text-accent-strong"
              >
                {it.title}
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-accent transition-transform duration-200 motion-reduce:transition-none",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={`${idPrefix}-${it.id}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pe-10 text-[0.9625rem] leading-[2] text-muted">{it.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
