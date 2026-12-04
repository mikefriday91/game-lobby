import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';
import { ACHIEVEMENTS, XP_PER_LEVEL, XP_REWARDS, type AchievementDefinition } from './definitions';

const selectAchievementsState = (state: RootState) => state.achievements;

export const selectAchievementsHydrated = (state: RootState) => state.achievements.hydrated;
export const selectNextNotice = (state: RootState) => state.achievements.notices[0] ?? null;

export const selectXp = createSelector(
  [selectAchievementsState],
  (state) =>
    state.favoritedIds.length * XP_REWARDS.favorite +
    state.viewedGameIds.length * XP_REWARDS.gameView +
    state.browsedCategories.length * XP_REWARDS.category +
    Object.keys(state.unlockedAt).length * XP_REWARDS.achievement,
);

export interface LevelProgress {
  level: number;
  xpIntoLevel: number;
  xpPerLevel: number;
  totalXp: number;
}

export const selectLevelProgress = createSelector([selectXp], (xp): LevelProgress => ({
  level: Math.floor(xp / XP_PER_LEVEL) + 1,
  xpIntoLevel: xp % XP_PER_LEVEL,
  xpPerLevel: XP_PER_LEVEL,
  totalXp: xp,
}));

export interface AchievementStatus {
  definition: AchievementDefinition;
  /** Capped at the goal. */
  progress: number;
  unlockedAt: string | null;
}

export const selectAchievementStatuses = createSelector(
  [selectAchievementsState],
  (state): AchievementStatus[] =>
    ACHIEVEMENTS.map((definition) => ({
      definition,
      progress: Math.min(definition.progress(state), definition.goal),
      unlockedAt: state.unlockedAt[definition.id] ?? null,
    })),
);
