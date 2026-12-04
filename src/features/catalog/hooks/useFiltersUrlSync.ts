'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store/hooks';
import { filtersHydrated } from '../model/filtersSlice';
import { selectFilters } from '../model/selectors';
import { parseFilters, serializeFilters } from '../model/urlState';

const readLiveQuery = (): string => new URLSearchParams(window.location.search).toString();

/**
 * Two-way binding between the filters slice and the query string.
 *
 * - URL → store: on first load, shared links and client navigation.
 * - store → URL: `history.replaceState` (Next.js keeps `useSearchParams` in
 *   sync), so filtering is shallow — no server round-trip and no history
 *   entry per keystroke.
 *
 * The router reports our own `replaceState` calls back to us, possibly a
 * render or two late. Those echoes must not be mistaken for navigation, or a
 * stale URL would overwrite a newer filter (e.g. a query typed right after a
 * category change). So the URL is only read when it changed for another
 * reason than our last write, and only when the router agrees with the
 * address bar.
 */
export function useFiltersUrlSync(): void {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const filters = useAppSelector(selectFilters);
  const pathname = usePathname();
  const urlQuery = useSearchParams().toString();
  const lastWrittenQuery = useRef<string | null>(null);

  useEffect(() => {
    const liveQuery = readLiveQuery();
    // A stale router snapshot: a newer URL is already in the address bar.
    if (urlQuery !== liveQuery) return;
    // The echo of our own write: the store is already ahead of it.
    if (liveQuery === lastWrittenQuery.current) return;

    const fromUrl = parseFilters(new URLSearchParams(liveQuery));
    if (serializeFilters(fromUrl) !== serializeFilters(selectFilters(store.getState()))) {
      dispatch(filtersHydrated(fromUrl));
    }
  }, [urlQuery, dispatch, store]);

  useEffect(() => {
    // On mount the effect above may have just hydrated the store, making this
    // render's `filters` stale; the next render will carry the fresh value.
    if (selectFilters(store.getState()) !== filters) return;

    const nextQuery = serializeFilters(filters);
    if (nextQuery === readLiveQuery()) return;

    lastWrittenQuery.current = nextQuery;
    window.history.replaceState(
      window.history.state,
      '',
      nextQuery ? `${pathname}?${nextQuery}` : pathname,
    );
  }, [filters, pathname, store]);
}
