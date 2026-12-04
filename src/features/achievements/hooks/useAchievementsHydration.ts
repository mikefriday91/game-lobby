'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { achievementsHydrated } from '../model/achievementsSlice';
import { readStoredAchievements } from '../model/listeners';

export function useAchievementsHydration(): void {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(achievementsHydrated(readStoredAchievements()));
  }, [dispatch]);
}
