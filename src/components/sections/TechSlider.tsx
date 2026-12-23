'use client';

import { useId, useRef, useState } from 'react';
import { techUi } from '@/content';
import { CarouselControls } from '@/components/interaction/CarouselControls';
import { toFa } from '@/lib/format';
import type { TechnologyCategory as Category } from '@/types/content';
import { TechnologyCategory } from './TechnologyCategory';

const { previous: previousLabel, next: nextLabel, pagerLabel, slideLabel } = techUi;

/**
 * Horizontal snap slider with tilted cards. One card set in the DOM (no clones);
 * the control buttons move the track and the pager follows the leading card.
 */
export function TechSlider({ categories }: { categories: Category[] }) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = categories.length;

  if (total === 0) return null;

  const isRtl = () => {
    const el = trackRef.current;
    if (!el) return true;
    return (el.closest('[dir]')?.getAttribute('dir') ?? getComputedStyle(el).direction) === 'rtl';
  };

  const cards = () => {
    const el = trackRef.current;
    return el ? [...el.querySelectorAll<HTMLElement>('.tech-cat')] : [];
  };

  /** Index of the card closest to the inline-start edge of the track. */
  const leadingIndex = () => {
    const el = trackRef.current;
    const list = cards();
    if (!el || list.length === 0) return 0;
    const track = el.getBoundingClientRect();
    const rtl = isRtl();
    const edge = rtl ? track.right : track.left;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    list.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs((rtl ? rect.right : rect.left) - edge);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    return best;
  };

  const go = (target: number) => {
    const el = trackRef.current;
    const list = cards();
    const next = ((target % total) + total) % total;
    const card = list[next];
    if (!el || !card) return;
    const track = el.getBoundingClientRect();
    const rect = card.getBoundingClientRect();
    const rtl = isRtl();
    const offset = rtl ? rect.right - track.right : rect.left - track.left;
    el.scrollBy({ left: offset, behavior: 'smooth' });
    setIndex(next);
  };

  return (
    <div className="tech-slider">
      <div
        ref={trackRef}
        id={trackId}
        className="tech-grid"
        role="group"
        aria-roledescription="اسلایدر"
        aria-label="لایه‌های فناوری"
        onScroll={() => setIndex(leadingIndex())}
      >
        {categories.map((category, i) => (
          <div
            key={category.id}
            className="tech-slide"
            role="group"
            aria-roledescription="اسلاید"
            aria-label={slideLabel(toFa(i + 1), toFa(total))}
          >
            <TechnologyCategory category={category} index={i + 1} />
          </div>
        ))}
      </div>

      <div className="tech-slider__bar">
        <CarouselControls
          onPrevious={() => go(index - 1)}
          onNext={() => go(index + 1)}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          controlsId={trackId}
        />
        <p className="tech-slider__count" aria-hidden="true">
          <b>{toFa(String(index + 1).padStart(2, '0'))}</b>
          <span>/</span>
          <span>{toFa(String(total).padStart(2, '0'))}</span>
        </p>
        <ul className="tech-dots" aria-label={pagerLabel}>
          {categories.map((category, i) => (
            <li key={category.id}>
              <button
                type="button"
                className="tech-dot"
                aria-current={i === index ? 'true' : undefined}
                aria-label={`${category.title}، ${slideLabel(toFa(i + 1), toFa(total))}`}
                onClick={() => go(i)}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
