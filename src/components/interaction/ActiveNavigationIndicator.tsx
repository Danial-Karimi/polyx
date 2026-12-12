'use client';

import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from 'react';

interface Props {
  /** The positioned <ul> that contains the links. */
  listRef: RefObject<HTMLElement | null>;
  activeId: string | null;
}

/** A single underline that slides under the active link. Uses physical coordinates, so it is RTL-safe. */
export function ActiveNavigationIndicator({ listRef, activeId }: Props) {
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list || !activeId) return setBox(null);
    const link = list.querySelector<HTMLElement>(`[data-nav-id="${activeId}"]`);
    if (!link) return setBox(null);
    setBox({ x: link.offsetLeft, w: link.offsetWidth });
  }, [listRef, activeId]);

  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    // Web fonts change link widths after first paint.
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  return (
    <span
      aria-hidden="true"
      className="nav-indicator"
      data-visible={box !== null}
      style={box ? { transform: `translateX(${box.x}px)`, width: `${box.w}px` } : undefined}
    />
  );
}
