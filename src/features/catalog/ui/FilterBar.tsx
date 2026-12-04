'use client';

import { useMemo } from 'react';
import styled from 'styled-components';
import { CATEGORY_LABELS, GAME_CATEGORIES, type GameCategory } from '@/entities/game';
import { SearchField } from '@/shared/ui/SearchField';
import { SegmentedControl, type SegmentedOption } from '@/shared/ui/SegmentedControl';
import { Select, type SelectOption } from '@/shared/ui/Select';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useDebouncedSearch } from '../hooks/useDebouncedSearch';
import {
  categoryChanged,
  MAX_QUERY_LENGTH,
  providerChanged,
  SORT_LABELS,
  SORT_OPTIONS,
  sortChanged,
  type SortOption,
} from '../model/filtersSlice';
import { selectFilters, selectProviders } from '../model/selectors';

const ALL = 'all';
type CategoryValue = GameCategory | typeof ALL;

const CATEGORY_OPTIONS: readonly SegmentedOption<CategoryValue>[] = [
  { value: ALL, label: 'All' },
  ...GAME_CATEGORIES.map((category) => ({ value: category, label: CATEGORY_LABELS[category] })),
];

const SORT_SELECT_OPTIONS: readonly SelectOption<SortOption>[] = SORT_OPTIONS.map((sort) => ({
  value: sort,
  label: SORT_LABELS[sort],
}));

/** Empty string can never be a studio name, so it is a safe "all" sentinel. */
const ALL_PROVIDERS = '';

export function FilterBar() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);
  const providers = useAppSelector(selectProviders);
  const search = useDebouncedSearch();

  const providerOptions = useMemo<readonly SelectOption<string>[]>(() => {
    const options = providers.map((provider) => ({ value: provider, label: provider }));
    // A studio from a shared link may not exist (yet); keep it selectable so
    // the control never lies about the active filter.
    if (filters.provider && !providers.includes(filters.provider)) {
      options.push({ value: filters.provider, label: filters.provider });
    }
    return [{ value: ALL_PROVIDERS, label: 'All studios' }, ...options];
  }, [providers, filters.provider]);

  return (
    <Bar>
      <SearchSlot>
        <SearchField
          label="Search games by title"
          placeholder="Search by title"
          value={search.value}
          onChange={search.setValue}
          onClear={search.clear}
          maxLength={MAX_QUERY_LENGTH}
        />
      </SearchSlot>
      <SegmentedControl
        legend="Category"
        options={CATEGORY_OPTIONS}
        value={filters.category ?? ALL}
        onChange={(value) => dispatch(categoryChanged(value === ALL ? null : value))}
      />
      <Selects>
        <Select
          label="Studio"
          options={providerOptions}
          value={filters.provider ?? ALL_PROVIDERS}
          onChange={(value) => dispatch(providerChanged(value === ALL_PROVIDERS ? null : value))}
        />
        <Select
          label="Sort by"
          options={SORT_SELECT_OPTIONS}
          value={filters.sort}
          onChange={(value) => dispatch(sortChanged(value))}
        />
      </Selects>
    </Bar>
  );
}

const Bar = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};
  align-items: end;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: auto 1fr;
  }
`;

const SearchSlot = styled.div`
  ${({ theme }) => theme.media.lg} {
    grid-column: 1 / -1;
    max-width: ${({ theme }) => theme.sizes.proseMax};
  }
`;

const Selects = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space.md};

  ${({ theme }) => theme.media.lg} {
    justify-self: end;
    grid-template-columns: repeat(2, minmax(${({ theme }) => theme.sizes.selectMin}, auto));
  }
`;
