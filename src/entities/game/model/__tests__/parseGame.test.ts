import catalog from '../../data/games.json';
import { parseGame, parseGames } from '../parseGame';

const validGame = {
  id: 'test-game',
  title: 'Test Game',
  provider: 'Test Studio',
  category: 'slots',
  tags: ['classic'],
  isNew: false,
  popularity: 50,
  coverColor: '#123456',
  releasedAt: '2026-01-01',
  description: 'A game used in tests.',
};

describe('parseGame', () => {
  it('accepts a well-formed game', () => {
    expect(parseGame(validGame)).toEqual(validGame);
  });

  it.each([
    ['unknown category', { category: 'lottery' }],
    ['popularity out of range', { popularity: 101 }],
    ['non-hex cover color', { coverColor: 'red' }],
    ['non-string tag', { tags: [1] }],
  ])('rejects %s', (_case, override) => {
    expect(() => parseGame({ ...validGame, ...override })).toThrow(TypeError);
  });

  it('validates the shipped catalog: 60 games with unique ids', () => {
    const games = parseGames(catalog);
    expect(games).toHaveLength(60);
    expect(new Set(games.map((game) => game.id)).size).toBe(60);
  });
});
