import { createSelector } from '@reduxjs/toolkit';
import type { Game } from '@/entities/game';
import type { RootState } from '@/store/store';
import { gamesApi } from '../api/gamesApi';
import { filterAndSortGames, hasActiveFilters } from './filterGames';

const EMPTY_GAMES: readonly Game[] = [];

export const selectFilters = (state: RootState) => state.filters;
export const selectQuery = (state: RootState) => state.filters.query;

const selectGamesResult = gamesApi.endpoints.getGames.select();

export const selectAllGames = createSelector(
  [selectGamesResult],
  (result): readonly Game[] => result.data?.items ?? EMPTY_GAMES,
);

export const selectVisibleGames = createSelector(
  [selectAllGames, selectFilters],
  filterAndSortGames,
);

export const selectProviders = createSelector([selectAllGames], (games) =>
  [...new Set(games.map((game) => game.provider))].sort((a, b) => a.localeCompare(b, 'en')),
);

export const selectHasActiveFilters = createSelector([selectFilters], hasActiveFilters);
