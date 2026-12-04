import 'server-only';
import catalog from '../data/games.json';
import { parseGames } from '../model/parseGame';
import type { Game } from '../model/types';

/**
 * Server-side data access. Pages and route handlers read from here directly;
 * a Server Component should never fetch its own API route over HTTP.
 */
const games: readonly Game[] = parseGames(catalog);
const gamesById = new Map(games.map((game) => [game.id, game]));

export function getAllGames(): readonly Game[] {
  return games;
}

export function getGameById(id: string): Game | undefined {
  return gamesById.get(id);
}

/** Other games from the same category, most popular first. */
export function getRelatedGames(game: Game, limit: number): Game[] {
  return games
    .filter((candidate) => candidate.category === game.category && candidate.id !== game.id)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}
