import { isAnyOf } from '@reduxjs/toolkit';
import { isGameCategory } from '@/entities/game';
import { categoryChanged, filtersHydrated } from '@/features/catalog/model/filtersSlice';
import { favoritesHydrated, favoriteToggled } from '@/features/favorites/model/favoritesSlice';
import { readStorage, writeStorage } from '@/shared/lib/storage';
import type { AppStartListening } from '@/store/store';
import {
  achievementsHydrated,
  categoryBrowsed,
  favoritesObserved,
  gameViewed,
  type PersistedAchievements,
} from './achievementsSlice';

export const ACHIEVEMENTS_STORAGE_KEY = 'game-lobby:achievements';

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

const isPersistedAchievements = (value: unknown): value is PersistedAchievements => {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    isStringArray(candidate.favoritedIds) &&
    isStringArray(candidate.viewedGameIds) &&
    Array.isArray(candidate.browsedCategories) &&
    candidate.browsedCategories.every(isGameCategory) &&
    typeof candidate.peakFavorites === 'number' &&
    typeof candidate.unlockedAt === 'object' &&
    candidate.unlockedAt !== null
  );
};

export const readStoredAchievements = (): PersistedAchievements | null =>
  readStorage(ACHIEVEMENTS_STORAGE_KEY, isPersistedAchievements);

/**
 * Achievements observe other features through the store instead of being
 * called by them: favorites and catalog stay unaware that gamification exists.
 */
export function registerAchievementListeners(startListening: AppStartListening): void {
  startListening({
    matcher: isAnyOf(favoriteToggled, favoritesHydrated),
    effect: (_action, api) => {
      api.dispatch(favoritesObserved(api.getState().favorites.ids));
    },
  });

  startListening({
    matcher: isAnyOf(categoryChanged, filtersHydrated),
    effect: (_action, api) => {
      const { category } = api.getState().filters;
      if (isGameCategory(category)) api.dispatch(categoryBrowsed(category));
    },
  });

  startListening({
    matcher: isAnyOf(favoritesObserved, gameViewed, categoryBrowsed, achievementsHydrated),
    effect: (_action, api) => {
      const state = api.getState().achievements;
      // Writing before stored progress is read would erase it.
      if (!state.hydrated) return;
      const persisted: PersistedAchievements = {
        favoritedIds: state.favoritedIds,
        peakFavorites: state.peakFavorites,
        viewedGameIds: state.viewedGameIds,
        browsedCategories: state.browsedCategories,
        unlockedAt: state.unlockedAt,
      };
      writeStorage(ACHIEVEMENTS_STORAGE_KEY, persisted);
    },
  });
}
