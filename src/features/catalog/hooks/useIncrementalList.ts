'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/** How far below the viewport the next page starts rendering. */
const LOOKAHEAD_MARGIN = '0px 0px 600px 0px';

/**
 * Renders a long list in pages. The next page is appended when a sentinel
 * element approaches the viewport; `showMore` exists as an explicit fallback
 * for keyboard users and environments without IntersectionObserver.
 * The page count resets whenever a new `items` array arrives (new filters).
 */
export function useIncrementalList<T>(items: readonly T[], pageSize: number) {
  const [state, setState] = useState({ source: items, count: pageSize });

  // Resetting during render (instead of in an effect) avoids a frame that
  // shows the previous page count against the new list.
  if (state.source !== items) {
    setState({ source: items, count: pageSize });
  }

  const count = state.source === items ? state.count : pageSize;
  const visibleItems = useMemo(() => items.slice(0, count), [items, count]);
  const hasMore = count < items.length;

  const showMore = useCallback(() => {
    setState((current) => ({ ...current, count: current.count + pageSize }));
  }, [pageSize]);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) showMore();
      },
      { rootMargin: LOOKAHEAD_MARGIN },
    );
    observer.observe(node);
    return () => observer.disconnect();
    // `count` is a dependency on purpose: re-observing after each page makes
    // the observer fire again if the sentinel is still in view.
  }, [hasMore, showMore, count]);

  return {
    visibleItems,
    hasMore,
    remaining: items.length - visibleItems.length,
    showMore,
    sentinelRef,
  };
}
