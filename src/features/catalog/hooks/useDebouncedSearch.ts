'use client';

import { useCallback, useEffect, useState } from 'react';
import { useDebouncedValue } from '@/shared/lib/useDebouncedValue';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store/hooks';
import { normalizeQuery, queryChanged } from '../model/filtersSlice';
import { selectQuery } from '../model/selectors';

export const SEARCH_DEBOUNCE_MS = 300;

/**
 * Keeps the search input responsive (local draft state, updated on every
 * keystroke) while the store — and therefore filtering and the URL — only
 * sees the value once typing pauses.
 */
export function useDebouncedSearch(delayMs: number = SEARCH_DEBOUNCE_MS) {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const committed = useAppSelector(selectQuery);
  const [draft, setDraft] = useState(committed);
  const [previousCommitted, setPreviousCommitted] = useState(committed);

  // The store can change from outside (URL navigation, "Clear filters").
  // Adopt that value unless the draft already represents it — otherwise we
  // would strip a trailing space the user is still typing.
  if (committed !== previousCommitted) {
    setPreviousCommitted(committed);
    if (normalizeQuery(draft) !== committed) setDraft(committed);
  }

  const debounced = useDebouncedValue(draft, delayMs);

  // Only a settled draft triggers a commit; the store is read, not subscribed
  // to, so external query changes never echo back as a dispatch.
  useEffect(() => {
    if (normalizeQuery(debounced) !== selectQuery(store.getState())) {
      dispatch(queryChanged(debounced));
    }
  }, [debounced, dispatch, store]);

  const clear = useCallback(() => {
    setDraft('');
    dispatch(queryChanged(''));
  }, [dispatch]);

  return { value: draft, setValue: setDraft, clear };
}
