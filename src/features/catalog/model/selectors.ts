import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';
import { selectAllGames } from '@/entities/game/api/gamesApi';
import { filterAndSortGames, hasActiveFilters } from './filterGames';

export const selectFilters = (state: RootState) => state.filters;
export const selectQuery = (state: RootState) => state.filters.query;

export const selectVisibleGames = createSelector(
  [selectAllGames, selectFilters],
  filterAndSortGames,
);

export const selectProviders = createSelector([selectAllGames], (games) =>
  [...new Set(games.map((game) => game.provider))].sort((a, b) => a.localeCompare(b, 'en')),
);

export const selectHasActiveFilters = createSelector([selectFilters], hasActiveFilters);
