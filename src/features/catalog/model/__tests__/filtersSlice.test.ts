import {
  categoryChanged,
  filtersHydrated,
  filtersReset,
  filtersSlice,
  initialFiltersState,
  queryChanged,
  sortChanged,
} from '../filtersSlice';

const reduce = filtersSlice.reducer;

describe('filtersSlice', () => {
  it('normalizes the search query: trims, collapses spaces and caps length', () => {
    expect(reduce(initialFiltersState, queryChanged('  neon   koi ')).query).toBe('neon koi');
    expect(reduce(initialFiltersState, queryChanged('x'.repeat(200))).query).toHaveLength(80);
  });

  it('resets filters but keeps the chosen sort order', () => {
    const state = [categoryChanged('live'), queryChanged('wheel'), sortChanged('az')].reduce(
      reduce,
      initialFiltersState,
    );

    expect(reduce(state, filtersReset())).toEqual({ ...initialFiltersState, sort: 'az' });
  });

  it('replaces the whole state when hydrated from the URL', () => {
    const fromUrl = {
      category: 'arcade',
      provider: 'Quillfox',
      query: ' crash ',
      sort: 'new',
    } as const;

    expect(reduce(initialFiltersState, filtersHydrated(fromUrl))).toEqual({
      ...fromUrl,
      query: 'crash',
    });
  });
});
