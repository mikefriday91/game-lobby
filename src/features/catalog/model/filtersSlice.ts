import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { GameCategory } from '@/entities/game';

export const SORT_OPTIONS = ['popular', 'new', 'az'] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export const SORT_LABELS: Record<SortOption, string> = {
  popular: 'Most popular',
  new: 'Newest',
  az: 'A–Z',
};

export const MAX_QUERY_LENGTH = 80;

export interface FiltersState {
  category: GameCategory | null;
  provider: string | null;
  /** Normalized: trimmed and length-capped. */
  query: string;
  sort: SortOption;
}

export const initialFiltersState: FiltersState = {
  category: null,
  provider: null,
  query: '',
  sort: 'popular',
};

export const normalizeQuery = (value: string): string =>
  value.trim().replace(/\s+/g, ' ').slice(0, MAX_QUERY_LENGTH);

export const filtersSlice = createSlice({
  name: 'filters',
  initialState: initialFiltersState,
  reducers: {
    categoryChanged(state, action: PayloadAction<GameCategory | null>) {
      state.category = action.payload;
    },
    providerChanged(state, action: PayloadAction<string | null>) {
      state.provider = action.payload;
    },
    queryChanged(state, action: PayloadAction<string>) {
      state.query = normalizeQuery(action.payload);
    },
    sortChanged(state, action: PayloadAction<SortOption>) {
      state.sort = action.payload;
    },
    filtersReset(state) {
      // Sorting is a view preference, not a filter: keep it on reset.
      return { ...initialFiltersState, sort: state.sort };
    },
    /** Replaces the whole state from an external source (the URL). */
    filtersHydrated(_state, action: PayloadAction<FiltersState>) {
      return { ...action.payload, query: normalizeQuery(action.payload.query) };
    },
  },
});

export const {
  categoryChanged,
  providerChanged,
  queryChanged,
  sortChanged,
  filtersReset,
  filtersHydrated,
} = filtersSlice.actions;
