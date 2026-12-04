import { createSelector } from '@reduxjs/toolkit';
import type { Game } from '@/entities/game';
import { selectAllGames } from '@/entities/game/api/gamesApi';
import type { RootState } from '@/store/store';

export const selectFavoriteIds = (state: RootState) => state.favorites.ids;
export const selectFavoritesHydrated = (state: RootState) => state.favorites.hydrated;
export const selectFavoriteCount = (state: RootState) => state.favorites.ids.length;

export const selectIsFavorite = (state: RootState, gameId: string): boolean =>
  state.favorites.ids.includes(gameId);

/**
 * Favorites in the order they were added (newest first). Ids whose game no
 * longer exists in the catalog are skipped rather than rendered as blanks.
 */
export const selectFavoriteGames = createSelector(
  [selectAllGames, selectFavoriteIds],
  (games, ids): Game[] => {
    const byId = new Map(games.map((game) => [game.id, game]));
    return ids.flatMap((id) => byId.get(id) ?? []);
  },
);
