import { readStorage, writeStorage } from '@/shared/lib/storage';
import type { AppStartListening } from '@/store/store';
import { favoriteToggled } from './favoritesSlice';

export const FAVORITES_STORAGE_KEY = 'game-lobby:favorites';

const isIdList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

export const readStoredFavorites = (): string[] =>
  readStorage(FAVORITES_STORAGE_KEY, isIdList) ?? [];

/**
 * Persistence lives in a listener, not in the reducer: reducers stay pure and
 * the storage strategy can change without touching the slice.
 */
export function registerFavoritesPersistence(startListening: AppStartListening): void {
  startListening({
    actionCreator: favoriteToggled,
    effect: (_action, api) => {
      const { ids, hydrated } = api.getState().favorites;
      // Writing before stored favorites are read would erase them.
      if (hydrated) writeStorage(FAVORITES_STORAGE_KEY, ids);
    },
  });
}
