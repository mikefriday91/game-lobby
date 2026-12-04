'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { favoritesHydrated } from '../model/favoritesSlice';
import { FAVORITES_STORAGE_KEY, readStoredFavorites } from '../model/persistence';

/**
 * Loads favorites after mount (never during render, to keep SSR and the
 * first client render identical) and keeps other open tabs in sync.
 */
export function useFavoritesHydration(): void {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(favoritesHydrated(readStoredFavorites()));

    const handleStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_STORAGE_KEY) dispatch(favoritesHydrated(readStoredFavorites()));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [dispatch]);
}
