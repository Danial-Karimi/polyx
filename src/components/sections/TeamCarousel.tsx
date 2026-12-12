'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { teamUi } from '@/content';
import type { TeamMember } from '@/types/content';
import { CarouselControls } from '@/components/interaction/CarouselControls';
import { toFa } from '@/lib/format';
import { TeamCard } from './TeamCard';

const SWIPE_THRESHOLD = 48;

export function TeamCarousel({ members }: { members: TeamMember[] }) {
  const trackId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const total = members.length;
  const go = (i: number) => setIndex(((i % total) + total) % total);
  const current = members[index];

  // Prefer the nearest dir attribute (works without layout engines); fall back to computed direction.
  const isRtl = () => {
    const el = rootRef.current;
    if (!el) return true;
    const attr = el.closest('[dir]')?.getAttribute('dir');
    return (attr ?? getComputedStyle(el).direction) === 'rtl';
  };

  // Visual direction: in RTL the next slide sits to the left, so ArrowLeft advances.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') go(index + (isRtl() ? 1 : -1));
    else if (e.key === 'ArrowRight') go(index + (isRtl() ? -1 : 1));
    else return;
    e.preventDefault();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    // Dragging toward the inline-end reveals the next slide: right-drag in RTL, left-drag in LTR.
    const towardEnd = isRtl() ? dx > 0 : dx < 0;
    go(index + (towardEnd ? 1 : -1));
  };

  if (total === 0 || !current) return null;

  return (
    <div
      ref={rootRef}
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={teamUi.carouselLabel}
      onKeyDown={onKeyDown}
    >
      <div
        className="carousel__viewport"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (start.current = null)}
      >
        <div id={trackId} className="carousel__track" style={{ '--index': index } as CSSProperties}>
          {members.map((member, i) => (
            <div
              key={member.id}
              className="facet carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${member.nameFa}، ${teamUi.slideLabel(toFa(i + 1), toFa(total))}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel__bar">
        <CarouselControls
          onPrevious={() => go(index - 1)}
          onNext={() => go(index + 1)}
          previousLabel={teamUi.previous}
          nextLabel={teamUi.next}
          controlsId={trackId}
        />
        <ul className="carousel__pager" aria-label={teamUi.pagerLabel}>
          {members.map((member, i) => (
            <li key={member.id}>
              <button
                type="button"
                className="carousel__dot"
                aria-current={i === index ? 'true' : undefined}
                aria-label={`${member.nameFa}، ${teamUi.slideLabel(toFa(i + 1), toFa(total))}`}
                onClick={() => go(i)}
              >
                <span aria-hidden="true">{member.nameFa}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {current.nameFa}، {teamUi.slideLabel(toFa(index + 1), toFa(total))}
      </p>
    </div>
  );
}
