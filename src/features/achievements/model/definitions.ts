import type { GameCategory } from '@/entities/game';

/** The facts achievements are computed from. Sets are stored as arrays. */
export interface PlayerActivity {
  favoritedIds: string[];
  /** Highest number of favorites held at once. */
  peakFavorites: number;
  viewedGameIds: string[];
  browsedCategories: GameCategory[];
}

export const ACHIEVEMENT_IDS = ['collector', 'explorer', 'all-rounder'] as const;
export type AchievementId = (typeof ACHIEVEMENT_IDS)[number];

export interface AchievementDefinition {
  id: AchievementId;
  title: string;
  description: string;
  goal: number;
  progress: (activity: PlayerActivity) => number;
}

export const ACHIEVEMENTS: readonly AchievementDefinition[] = [
  {
    id: 'collector',
    title: 'Collector',
    description: 'Keep 5 games in your favorites',
    goal: 5,
    progress: (activity) => activity.peakFavorites,
  },
  {
    id: 'explorer',
    title: 'Explorer',
    description: 'Open 3 different game pages',
    goal: 3,
    progress: (activity) => activity.viewedGameIds.length,
  },
  {
    id: 'all-rounder',
    title: 'All-rounder',
    description: 'Browse all 4 categories',
    goal: 4,
    progress: (activity) => activity.browsedCategories.length,
  },
];

/** Experience is derived from activity, so it can never be double-counted. */
export const XP_REWARDS = {
  favorite: 20,
  gameView: 15,
  category: 10,
  achievement: 50,
} as const;

export const XP_PER_LEVEL = 100;
