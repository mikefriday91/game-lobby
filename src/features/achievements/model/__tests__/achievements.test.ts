import { categoryChanged } from '@/features/catalog/model/filtersSlice';
import { favoritesHydrated, favoriteToggled } from '@/features/favorites/model/favoritesSlice';
import { makeStore } from '@/store/store';
import {
  achievementsHydrated,
  achievementsSlice,
  gameViewed,
  initialAchievementsState,
  noticeDismissed,
} from '../achievementsSlice';
import { ACHIEVEMENTS_STORAGE_KEY } from '../listeners';
import { selectAchievementStatuses, selectLevelProgress } from '../selectors';

const reduce = achievementsSlice.reducer;

const statusOf = (store: ReturnType<typeof makeStore>, id: string) =>
  selectAchievementStatuses(store.getState()).find((status) => status.definition.id === id);

describe('achievementsSlice', () => {
  it('unlocks Explorer on the third distinct game page and queues one notice', () => {
    const state = ['a', 'b', 'a', 'c']
      .map((id) => gameViewed(id))
      .reduce(reduce, initialAchievementsState);

    expect(state.viewedGameIds).toEqual(['a', 'b', 'c']);
    expect(state.unlockedAt.explorer).toEqual(expect.any(String));
    expect(state.notices.map((notice) => notice.achievementId)).toEqual(['explorer']);

    const dismissed = reduce(state, noticeDismissed(state.notices[0]!.key));
    expect(dismissed.notices).toHaveLength(0);
  });

  it('merges stored progress with activity recorded before hydration', () => {
    const early = reduce(initialAchievementsState, gameViewed('fresh'));
    const hydrated = reduce(
      early,
      achievementsHydrated({
        favoritedIds: ['x'],
        peakFavorites: 1,
        viewedGameIds: ['old-1', 'old-2'],
        browsedCategories: ['live'],
        unlockedAt: {},
      }),
    );

    expect(hydrated.hydrated).toBe(true);
    expect(hydrated.viewedGameIds).toEqual(['old-1', 'old-2', 'fresh']);
    expect(hydrated.unlockedAt.explorer).toEqual(expect.any(String));
  });
});

describe('achievements integration with other features', () => {
  beforeEach(() => window.localStorage.clear());

  it('unlocks Collector at 5 favorites and keeps it after favorites are removed', () => {
    const store = makeStore();
    store.dispatch(favoritesHydrated([]));
    store.dispatch(achievementsHydrated(null));

    ['a', 'b', 'c', 'd'].forEach((id) => store.dispatch(favoriteToggled(id)));
    expect(statusOf(store, 'collector')).toMatchObject({ progress: 4, unlockedAt: null });

    store.dispatch(favoriteToggled('e'));
    store.dispatch(favoriteToggled('e'));
    expect(statusOf(store, 'collector')?.unlockedAt).toEqual(expect.any(String));
  });

  it('derives XP and level from activity without double counting repeats', () => {
    const store = makeStore();
    store.dispatch(achievementsHydrated(null));

    store.dispatch(favoriteToggled('a'));
    store.dispatch(favoriteToggled('a'));
    store.dispatch(favoriteToggled('a'));
    store.dispatch(categoryChanged('slots'));
    store.dispatch(categoryChanged('slots'));
    store.dispatch(gameViewed('a'));

    // 20 (one favorite) + 10 (one category) + 15 (one game page)
    expect(selectLevelProgress(store.getState())).toEqual({
      level: 1,
      xpIntoLevel: 45,
      xpPerLevel: 100,
      totalXp: 45,
    });
  });

  it('persists progress only after stored progress has been loaded', () => {
    const store = makeStore();
    store.dispatch(gameViewed('early'));
    expect(window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY)).toBeNull();

    store.dispatch(achievementsHydrated(null));
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY) ?? 'null',
    );
    expect(saved).toMatchObject({ viewedGameIds: ['early'] });
  });
});
