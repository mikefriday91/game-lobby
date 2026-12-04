import type { Game } from '@/entities/game';
import type { FiltersState, SortOption } from './filtersSlice';

const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

const byTitle = (a: Game, b: Game): number => collator.compare(a.title, b.title);

const comparators: Record<SortOption, (a: Game, b: Game) => number> = {
  popular: (a, b) => b.popularity - a.popularity || byTitle(a, b),
  // ISO dates compare correctly as strings.
  new: (a, b) => b.releasedAt.localeCompare(a.releasedAt) || byTitle(a, b),
  az: byTitle,
};

/** Pure, so it can be unit-tested and memoized by a selector. */
export function filterAndSortGames(games: readonly Game[], filters: FiltersState): Game[] {
  const query = filters.query.toLocaleLowerCase('en');

  return games
    .filter(
      (game) =>
        (filters.category === null || game.category === filters.category) &&
        (filters.provider === null || game.provider === filters.provider) &&
        (query === '' || game.title.toLocaleLowerCase('en').includes(query)),
    )
    .sort(comparators[filters.sort]);
}

export function hasActiveFilters(filters: FiltersState): boolean {
  return filters.category !== null || filters.provider !== null || filters.query !== '';
}
