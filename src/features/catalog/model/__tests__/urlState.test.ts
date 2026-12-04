import { initialFiltersState } from '../filtersSlice';
import { parseFilters, serializeFilters } from '../urlState';

describe('URL state', () => {
  it('round-trips filters through the query string', () => {
    const filters = {
      category: 'live',
      provider: 'Marrow & Moss',
      query: 'grand wheel',
      sort: 'az',
    } as const;
    const query = serializeFilters(filters);

    expect(query).toBe('category=live&studio=Marrow+%26+Moss&q=grand+wheel&sort=az');
    expect(parseFilters(new URLSearchParams(query))).toEqual(filters);
  });

  it('omits defaults so the canonical lobby URL has no query', () => {
    expect(serializeFilters(initialFiltersState)).toBe('');
  });

  it('falls back to defaults for invalid values from hand-edited links', () => {
    const parsed = parseFilters(
      new URLSearchParams('category=lottery&sort=random&studio=%20%20&q=%20'),
    );
    expect(parsed).toEqual(initialFiltersState);
  });
});
