import { isGameCategory } from '@/entities/game';
import {
  initialFiltersState,
  normalizeQuery,
  SORT_OPTIONS,
  type FiltersState,
  type SortOption,
} from './filtersSlice';

/** Short, human-readable keys: links are meant to be shared. */
const PARAM = {
  category: 'category',
  provider: 'studio',
  query: 'q',
  sort: 'sort',
} as const;

type ReadableParams = Pick<URLSearchParams, 'get'>;

const isSortOption = (value: unknown): value is SortOption =>
  typeof value === 'string' && (SORT_OPTIONS as readonly string[]).includes(value);

/**
 * URL → state. The URL is user input: unknown values fall back to defaults
 * instead of producing an impossible state.
 */
export function parseFilters(params: ReadableParams): FiltersState {
  const category = params.get(PARAM.category);
  const provider = params.get(PARAM.provider)?.trim();
  const sort = params.get(PARAM.sort);

  return {
    category: isGameCategory(category) ? category : initialFiltersState.category,
    provider: provider ? provider : initialFiltersState.provider,
    query: normalizeQuery(params.get(PARAM.query) ?? ''),
    sort: isSortOption(sort) ? sort : initialFiltersState.sort,
  };
}

/** State → URL. Defaults are omitted to keep links short and canonical. */
export function serializeFilters(filters: FiltersState): string {
  const params = new URLSearchParams();
  if (filters.category) params.set(PARAM.category, filters.category);
  if (filters.provider) params.set(PARAM.provider, filters.provider);
  if (filters.query) params.set(PARAM.query, filters.query);
  if (filters.sort !== initialFiltersState.sort) params.set(PARAM.sort, filters.sort);
  return params.toString();
}
