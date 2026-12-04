import type { Game } from '@/entities/game';

let sequence = 0;

export function makeGame(overrides: Partial<Game> = {}): Game {
  sequence += 1;
  return {
    id: `game-${sequence}`,
    title: `Game ${sequence}`,
    provider: 'Test Studio',
    category: 'slots',
    tags: [],
    isNew: false,
    popularity: 50,
    coverColor: '#336699',
    releasedAt: '2025-01-01',
    description: 'Fixture game.',
    ...overrides,
  };
}

export const FIXTURE_GAMES: readonly Game[] = [
  makeGame({
    id: 'neon-koi',
    title: 'Neon Koi',
    category: 'slots',
    provider: 'Emberline',
    popularity: 90,
    releasedAt: '2026-05-10',
    isNew: true,
  }),
  makeGame({
    id: 'koi-roulette',
    title: 'Koi Roulette',
    category: 'table',
    provider: 'Quillfox',
    popularity: 40,
    releasedAt: '2024-02-01',
  }),
  makeGame({
    id: 'baccarat-noir',
    title: 'Baccarat Noir',
    category: 'table',
    provider: 'Emberline',
    popularity: 70,
    releasedAt: '2025-08-20',
  }),
  makeGame({
    id: 'rocket-crash',
    title: 'Rocket Crash',
    category: 'arcade',
    provider: 'Hollowpeak',
    popularity: 70,
    releasedAt: '2026-01-15',
  }),
  makeGame({
    id: 'grand-wheel',
    title: 'Grand Wheel Live',
    category: 'live',
    provider: 'Quillfox',
    popularity: 20,
    releasedAt: '2023-11-30',
  }),
];
