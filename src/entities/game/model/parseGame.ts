import { isGameCategory, type Game } from './types';

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isString = (value: unknown): value is string => typeof value === 'string';

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Narrows untrusted JSON into a `Game`. The catalog is a static file today,
 * but treating it as external input keeps the boundary honest when it is
 * swapped for a real backend.
 */
export function parseGame(value: unknown): Game {
  if (!isRecord(value)) throw new TypeError('Game must be an object');

  const {
    id,
    title,
    provider,
    category,
    tags,
    isNew,
    popularity,
    coverColor,
    releasedAt,
    description,
  } = value;

  if (!isString(id) || id.length === 0) throw new TypeError('Game.id must be a non-empty string');
  if (!isString(title) || !isString(provider) || !isString(description)) {
    throw new TypeError(`Game ${id}: title, provider and description must be strings`);
  }
  if (!isGameCategory(category)) throw new TypeError(`Game ${id}: unknown category`);
  if (!Array.isArray(tags) || !tags.every(isString)) {
    throw new TypeError(`Game ${id}: tags must be strings`);
  }
  if (typeof isNew !== 'boolean') throw new TypeError(`Game ${id}: isNew must be boolean`);
  if (typeof popularity !== 'number' || popularity < 0 || popularity > 100) {
    throw new TypeError(`Game ${id}: popularity must be within 0–100`);
  }
  if (!isString(coverColor) || !HEX_COLOR.test(coverColor)) {
    throw new TypeError(`Game ${id}: coverColor must be a #rrggbb color`);
  }
  if (!isString(releasedAt) || !ISO_DATE.test(releasedAt)) {
    throw new TypeError(`Game ${id}: releasedAt must be an ISO date`);
  }

  return {
    id,
    title,
    provider,
    category,
    tags,
    isNew,
    popularity,
    coverColor,
    releasedAt,
    description,
  };
}

export function parseGames(value: unknown): Game[] {
  if (!Array.isArray(value)) throw new TypeError('Catalog must be an array');
  return value.map(parseGame);
}
