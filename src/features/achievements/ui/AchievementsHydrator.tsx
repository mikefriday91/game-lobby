'use client';

import { useAchievementsHydration } from '../hooks/useAchievementsHydration';

/** Renders nothing; restores achievement progress once per app. */
export function AchievementsHydrator() {
  useAchievementsHydration();
  return null;
}
