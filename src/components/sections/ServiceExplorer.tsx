'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { servicesUi } from '@/content';
import { toFa } from '@/lib/format';
import type { Service } from '@/types/content';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ServiceVisual } from './ServiceVisual';

export function ServiceExplorer({ services }: { services: Service[] }) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(services[0]?.id ?? '');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const select = (id: string, focus = false) => {
    setActiveId(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  // Vertical tab list (ARIA APG): Up/Down move selection, Home/End jump. Activation follows focus.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const index = services.findIndex((s) => s.id === activeId);
    let next = index;
    if (event.key === 'ArrowDown') next = index + 1;
    else if (event.key === 'ArrowUp') next = index - 1;
    else if (event.key === 'Home') next = 0;
    else next = services.length - 1;
    event.preventDefault();
    const target = services[(next + services.length) % services.length];
    if (target) select(target.id, true);
  };

  return (
    <div className="svc">
      <div className="svc__side">
        <p className="svc__side-label" aria-hidden="true">
          ~/services
        </p>
        <div
          className="svc__tabs"
          role="tablist"
          aria-orientation="vertical"
          aria-label="حوزه‌های خدمات"
          onKeyDown={onKeyDown}
        >
          {services.map((service, i) => {
            const selected = service.id === activeId;
            return (
              <button
                key={service.id}
                ref={(el: HTMLButtonElement | null) => {
                  tabRefs.current[service.id] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${service.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${service.id}`}
                tabIndex={selected ? 0 : -1}
                className="svc__tab"
                onClick={() => select(service.id)}
              >
                <span className="svc__tab-index" aria-hidden="true">
                  {toFa(String(i + 1).padStart(2, '0'))}
                </span>
                <span className="svc__tab-title">{service.title}</span>
                <Icon name="arrow-end" size={16} className="svc__tab-icon" />
              </button>
            );
          })}
        </div>
        <p className="svc__side-foot" aria-hidden="true">
          polyx.studio
        </p>
      </div>

      <div className="svc__panels">
        {services.map((service) => (
          <div
            key={service.id}
            role="tabpanel"
            id={`${baseId}-panel-${service.id}`}
            aria-labelledby={`${baseId}-tab-${service.id}`}
            hidden={service.id !== activeId}
            tabIndex={0}
            className="facet svc__panel"
          >
            <div className="svc__chrome" aria-hidden="true">
              <span className="svc__chrome-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="svc__chrome-path">
                <bdi dir="ltr">{`polyx / ${service.id}.service.ts`}</bdi>
              </span>
              <span className="svc__chrome-state">active</span>
            </div>
            <div className="svc__inner">
              <div className="svc__visual-wrap">
                <ServiceVisual kind={service.visual} />
              </div>
              <div className="svc__body">
                <h3 className="svc__title">{service.title}</h3>
                <p className="svc__summary">{service.summary}</p>
                <p className="svc__caps-title">{servicesUi.capabilitiesTitle}</p>
                <ul className="svc__caps">
                  {service.capabilities.map((c) => (
                    <li key={c}>
                      <span className="svc__cap-check" aria-hidden="true">
                        <Icon name="check" size={13} />
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <Button href={servicesUi.cta.href} variant="secondary" size="sm" icon="arrow-end">
                  {servicesUi.cta.label}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
