'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';

export interface AccordionEntry {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionEntry[];
  /** Ids open on first render. */
  defaultOpen?: string[];
  /** Heading level for the item titles; keep it one below the section heading. */
  headingLevel?: 3 | 4;
}

export function Accordion({ items, defaultOpen = [], headingLevel = 3 }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);
  const Heading = `h${headingLevel}` as 'h3' | 'h4';

  const toggle = (id: string) =>
    setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  // Optional ARIA APG keyboard support: arrows, Home and End move focus between triggers.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const triggers = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]') ?? [],
    );
    const index = triggers.findIndex((t) => t === document.activeElement);
    if (index === -1) return;
    let next = -1;
    if (event.key === 'ArrowDown') next = (index + 1) % triggers.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + triggers.length) % triggers.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = triggers.length - 1;
    if (next >= 0) {
      event.preventDefault();
      triggers[next]?.focus();
    }
  };

  return (
    <div className="accordion" ref={rootRef} onKeyDown={onKeyDown}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div className="accordion__item" data-open={isOpen} key={item.id}>
            <Heading className="accordion__heading">
              <button
                type="button"
                id={triggerId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-accordion-trigger=""
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className="accordion__mark" aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="accordion__panel"
              inert={!isOpen}
            >
              <div className="accordion__panel-inner">
                <div className="accordion__content">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
