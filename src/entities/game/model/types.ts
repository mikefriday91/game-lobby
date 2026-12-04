export const GAME_CATEGORIES = ['slots', 'table', 'live', 'arcade'] as const;

export type GameCategory = (typeof GAME_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<GameCategory, string> = {
  slots: 'Slots',
  table: 'Table',
  live: 'Live',
  arcade: 'Arcade',
};

export interface Game {
  id: string;
  title: string;
  provider: string;
  category: GameCategory;
  tags: string[];
  isNew: boolean;
  /** 0–100, higher is more popular. */
  popularity: number;
  /** Base hex color used to derive the generated cover gradient. */
  coverColor: string;
  /** ISO date (YYYY-MM-DD). */
  releasedAt: string;
  description: string;
}

export interface GamesResponse {
  items: Game[];
  total: number;
}

export const isGameCategory = (value: unknown): value is GameCategory =>
  typeof value === 'string' && (GAME_CATEGORIES as readonly string[]).includes(value);
