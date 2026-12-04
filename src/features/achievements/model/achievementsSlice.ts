import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { GameCategory } from '@/entities/game';
import { ACHIEVEMENTS, type AchievementId, type PlayerActivity } from './definitions';

export interface UnlockNotice {
  key: string;
  achievementId: AchievementId;
}

export interface AchievementsState extends PlayerActivity {
  /** Unlock timestamps (ISO). Unlocks are permanent. */
  unlockedAt: Partial<Record<AchievementId, string>>;
  /** Unlocks waiting to be announced to the player. Not persisted. */
  notices: UnlockNotice[];
  hydrated: boolean;
}

export type PersistedAchievements = PlayerActivity & Pick<AchievementsState, 'unlockedAt'>;

export const initialAchievementsState: AchievementsState = {
  favoritedIds: [],
  peakFavorites: 0,
  viewedGameIds: [],
  browsedCategories: [],
  unlockedAt: {},
  notices: [],
  hydrated: false,
};

const union = <T>(current: readonly T[], incoming: readonly T[]): T[] => [
  ...new Set([...current, ...incoming]),
];

/** Pure: the timestamp comes in through the action, never from `Date.now()`. */
function unlockReached(state: AchievementsState, at: string): void {
  for (const achievement of ACHIEVEMENTS) {
    if (state.unlockedAt[achievement.id]) continue;
    if (achievement.progress(state) >= achievement.goal) {
      state.unlockedAt[achievement.id] = at;
      state.notices.push({ key: `${achievement.id}-${at}`, achievementId: achievement.id });
    }
  }
}

/** Every activity action carries the time it happened, for unlock dates. */
const withTimestamp = <T>(payload: T) => ({ payload, meta: { at: new Date().toISOString() } });

type TimedAction<T> = PayloadAction<T, string, { at: string }>;

export const achievementsSlice = createSlice({
  name: 'achievements',
  initialState: initialAchievementsState,
  reducers: {
    favoritesObserved: {
      reducer(state, action: TimedAction<readonly string[]>) {
        state.favoritedIds = union(state.favoritedIds, action.payload);
        state.peakFavorites = Math.max(state.peakFavorites, action.payload.length);
        unlockReached(state, action.meta.at);
      },
      prepare: withTimestamp<readonly string[]>,
    },
    gameViewed: {
      reducer(state, action: TimedAction<string>) {
        state.viewedGameIds = union(state.viewedGameIds, [action.payload]);
        unlockReached(state, action.meta.at);
      },
      prepare: withTimestamp<string>,
    },
    categoryBrowsed: {
      reducer(state, action: TimedAction<GameCategory>) {
        state.browsedCategories = union(state.browsedCategories, [action.payload]);
        unlockReached(state, action.meta.at);
      },
      prepare: withTimestamp<GameCategory>,
    },
    /**
     * Merges stored progress with anything recorded before storage was read
     * (e.g. a game page view on first render), instead of overwriting it.
     */
    achievementsHydrated: {
      reducer(state, action: TimedAction<PersistedAchievements | null>) {
        const stored = action.payload;
        if (stored) {
          state.favoritedIds = union(stored.favoritedIds, state.favoritedIds);
          state.peakFavorites = Math.max(stored.peakFavorites, state.peakFavorites);
          state.viewedGameIds = union(stored.viewedGameIds, state.viewedGameIds);
          state.browsedCategories = union(stored.browsedCategories, state.browsedCategories);
          state.unlockedAt = { ...state.unlockedAt, ...stored.unlockedAt };
          state.notices = state.notices.filter(
            (notice) => !stored.unlockedAt[notice.achievementId],
          );
        }
        state.hydrated = true;
        unlockReached(state, action.meta.at);
      },
      prepare: withTimestamp<PersistedAchievements | null>,
    },
    noticeDismissed(state, action: PayloadAction<string>) {
      state.notices = state.notices.filter((notice) => notice.key !== action.payload);
    },
  },
});

export const {
  favoritesObserved,
  gameViewed,
  categoryBrowsed,
  achievementsHydrated,
  noticeDismissed,
} = achievementsSlice.actions;
