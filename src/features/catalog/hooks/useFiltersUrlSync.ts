'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store/hooks';
import { filtersHydrated } from '../model/filtersSlice';
import { selectFilters } from '../model/selectors';
import { parseFilters, serializeFilters } from '../model/urlState';

/**
 * Two-way binding between the filters slice and the query string.
 *
 * - URL → store: on first load, shared links and client navigation.
 * - store → URL: `history.replaceState` (Next.js keeps `useSearchParams` in
 *   sync), so filtering is shallow — no server round-trip and no history
 *   entry per keystroke.
 *
 * Equality is checked on the serialized form, which also canonicalizes
 * invalid URLs (e.g. `?category=bogus` is rewritten to `/`).
 */
export function useFiltersUrlSync(): void {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const filters = useAppSelector(selectFilters);
  const pathname = usePathname();
  const urlQuery = useSearchParams().toString();

  useEffect(() => {
    const fromUrl = parseFilters(new URLSearchParams(urlQuery));
    const current = selectFilters(store.getState());
    if (serializeFilters(fromUrl) !== serializeFilters(current)) {
      dispatch(filtersHydrated(fromUrl));
    }
  }, [urlQuery, dispatch, store]);

  useEffect(() => {
    // On mount the effect above may have just hydrated the store, making this
    // render's `filters` stale; the next render will carry the fresh value.
    if (selectFilters(store.getState()) !== filters) return;

    const nextQuery = serializeFilters(filters);
    const currentQuery = new URLSearchParams(window.location.search).toString();
    if (nextQuery === currentQuery) return;

    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    window.history.replaceState(window.history.state, '', nextUrl);
  }, [filters, pathname, store]);
}
