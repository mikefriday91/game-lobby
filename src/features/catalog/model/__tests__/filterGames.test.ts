import { FIXTURE_GAMES } from '@/test/fixtures';
import { makeStore } from '@/store/store';
import { gamesApi } from '@/entities/game/api/gamesApi';
import { filterAndSortGames } from '../filterGames';
import {
  categoryChanged,
  initialFiltersState,
  providerChanged,
  queryChanged,
} from '../filtersSlice';
import { selectProviders, selectVisibleGames } from '../selectors';

const titles = (games: { title: string }[]) => games.map((game) => game.title);

describe('filterAndSortGames', () => {
  it('sorts by popularity by default, breaking ties alphabetically', () => {
    expect(titles(filterAndSortGames(FIXTURE_GAMES, initialFiltersState))).toEqual([
      'Neon Koi',
      'Baccarat Noir',
      'Rocket Crash',
      'Koi Roulette',
      'Grand Wheel Live',
    ]);
  });

  it('sorts by release date for "new" and by title for "az"', () => {
    expect(
      titles(filterAndSortGames(FIXTURE_GAMES, { ...initialFiltersState, sort: 'new' }))[0],
    ).toBe('Neon Koi');
    expect(
      titles(filterAndSortGames(FIXTURE_GAMES, { ...initialFiltersState, sort: 'az' })),
    ).toEqual(['Baccarat Noir', 'Grand Wheel Live', 'Koi Roulette', 'Neon Koi', 'Rocket Crash']);
  });

  it('combines category, studio and case-insensitive title search', () => {
    const filters = {
      ...initialFiltersState,
      category: 'table',
      provider: 'Quillfox',
      query: 'KOI',
    } as const;
    expect(titles(filterAndSortGames(FIXTURE_GAMES, filters))).toEqual(['Koi Roulette']);
  });

  it('does not mutate the input array', () => {
    const input = [...FIXTURE_GAMES];
    filterAndSortGames(input, { ...initialFiltersState, sort: 'az' });
    expect(input).toEqual(FIXTURE_GAMES);
  });
});

describe('catalog selectors', () => {
  const setup = async () => {
    const store = makeStore();
    await store.dispatch(
      gamesApi.util.upsertQueryData('getGames', undefined, {
        items: [...FIXTURE_GAMES],
        total: FIXTURE_GAMES.length,
      }),
    );
    return store;
  };

  it('derives a unique, sorted list of studios', async () => {
    const store = await setup();
    expect(selectProviders(store.getState())).toEqual(['Emberline', 'Hollowpeak', 'Quillfox']);
  });

  it('memoizes visible games until games or filters change', async () => {
    const store = await setup();
    const first = selectVisibleGames(store.getState());

    store.dispatch(providerChanged(null)); // no-op: same filters value
    expect(selectVisibleGames(store.getState())).toBe(first);

    store.dispatch(categoryChanged('table'));
    store.dispatch(queryChanged('noir'));
    expect(titles(selectVisibleGames(store.getState()))).toEqual(['Baccarat Noir']);
  });
});
