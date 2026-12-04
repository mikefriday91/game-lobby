import { gamesApi } from '@/entities/game/api/gamesApi';
import { makeStore } from '@/store/store';
import { FIXTURE_GAMES } from '@/test/fixtures';
import {
  favoritesHydrated,
  favoritesSlice,
  favoriteToggled,
  initialFavoritesState,
} from '../favoritesSlice';
import { FAVORITES_STORAGE_KEY } from '../persistence';
import { selectFavoriteGames } from '../selectors';

const reduce = favoritesSlice.reducer;

describe('favoritesSlice', () => {
  it('toggles an id on and off, newest first', () => {
    const added = [favoriteToggled('a'), favoriteToggled('b')].reduce(
      reduce,
      initialFavoritesState,
    );
    expect(added.ids).toEqual(['b', 'a']);

    expect(reduce(added, favoriteToggled('b')).ids).toEqual(['a']);
  });

  it('deduplicates ids on hydration and marks the state as hydrated', () => {
    const state = reduce(initialFavoritesState, favoritesHydrated(['a', 'b', 'a']));
    expect(state).toEqual({ ids: ['a', 'b'], hydrated: true });
  });
});

describe('favorites persistence and selectors', () => {
  it('never writes before stored favorites have been read', () => {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['stored']));
    makeStore().dispatch(favoriteToggled('early-click'));

    expect(window.localStorage.getItem(FAVORITES_STORAGE_KEY)).toBe(JSON.stringify(['stored']));
  });

  beforeEach(() => window.localStorage.clear());

  it('writes favorites to localStorage whenever they are toggled', () => {
    const store = makeStore();
    store.dispatch(favoritesHydrated([]));
    store.dispatch(favoriteToggled('neon-koi'));
    store.dispatch(favoriteToggled('rocket-crash'));

    expect(JSON.parse(window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? 'null')).toEqual([
      'rocket-crash',
      'neon-koi',
    ]);
  });

  it('resolves favorite ids to games, skipping ids missing from the catalog', async () => {
    const store = makeStore();
    await store.dispatch(
      gamesApi.util.upsertQueryData('getGames', undefined, {
        items: [...FIXTURE_GAMES],
        total: FIXTURE_GAMES.length,
      }),
    );
    store.dispatch(favoritesHydrated(['rocket-crash', 'removed-game', 'neon-koi']));

    expect(selectFavoriteGames(store.getState()).map((game) => game.id)).toEqual([
      'rocket-crash',
      'neon-koi',
    ]);
  });
});
