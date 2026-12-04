/**
 * Generates the mock catalog in src/entities/game/data/games.json.
 * Deterministic (seeded PRNG), so re-running produces the same file.
 * All titles and studios are fictional.
 *
 * Usage: node scripts/generate-catalog.mjs
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PROVIDERS = [
  'Hollowpeak',
  'Brightwick',
  'Tidebreak Studio',
  'Quillfox',
  'Emberline',
  'Glasshouse Nine',
  'Marrow & Moss',
  'Orbit Teacup',
];

const TITLES = {
  slots: [
    'Lantern Harbor',
    'Copper Comet',
    'Velvet Pharaoh',
    'Orchard Bandit',
    'Nine Lives Nebula',
    'Frostbite Fortune',
    'Golden Gourd',
    'Tidal Treasury',
    'Neon Koi',
    'Clockwork Canary',
    'Saffron Sphinx',
    'Midnight Mint',
    'Thunder Pantry',
    'Jade Abacus',
    'Starfruit Stack',
    'Lucky Lighthouse',
    'Ember Vault',
    'Moss Temple',
    'Prism Parade',
    'Wild Weather Vane',
  ],
  table: [
    'Blackwater Twenty-One',
    'Velvet Roulette',
    'Baccarat Noir',
    'Three-Card Lagoon',
    "Highroller Hold'em",
    'Dragon Dice Duel',
    'Copper Craps',
    'Midnight Baccarat',
    'Double Deck Dash',
    'Riverboat Poker',
    'Crown & Anchor Classic',
    'Sic Bo Sunrise',
    'Single Zero Deluxe',
    'Pontoon Parlour',
  ],
  live: [
    'Lantern Roulette Live',
    'Blackjack Lounge Live',
    'Baccarat Pavilion Live',
    'Spin the Big Dial',
    'Lucky Ball Showroom',
    'Dice Arena Live',
    'Grand Wheel Live',
    "Hold'em Table Live",
    'Deal or Dash Live',
    'Sic Bo Garden Live',
    'Coin Toss Live',
    'Ladder Climb Live',
  ],
  arcade: [
    'Rocket Crash',
    'Peg Drop Peaks',
    'Gem Mines',
    'Tower Climb',
    'Comet Catcher',
    'Duck Pond Dash',
    'Hi-Lo Hoops',
    'Pixel Penalty',
    'Keno Constellation',
    'Scratch Galaxy',
    'Turbo Dice',
    'Limbo Lift',
    'Balloon Pop Rush',
    'Stack the Stars',
  ],
};

const TAGS = {
  slots: [
    'jackpot',
    'bonus-buy',
    'free-spins',
    'high-volatility',
    'low-volatility',
    'classic',
    'cascading',
  ],
  table: ['cards', 'dice', 'wheel', 'classic', 'strategy', 'high-limit'],
  live: ['live-dealer', 'game-show', 'wheel', 'cards', 'multiplayer', 'high-limit'],
  arcade: ['instant-win', 'crash', 'skill', 'multiplier', 'fast', 'retro'],
};

const DESCRIPTIONS = {
  slots: (title, provider) =>
    `${title} is a reel game from ${provider} built around stacked symbols and a bonus round that rewards patience over luck.`,
  table: (title, provider) =>
    `${title} brings a familiar table classic to the screen, with clear odds, a quick pace and ${provider}'s signature clean felt.`,
  live: (title, provider) =>
    `${title} is streamed from a ${provider} studio with real hosts, side bets and a chat that keeps every round social.`,
  arcade: (title, provider) =>
    `${title} is a short-session arcade game by ${provider}: every round lasts seconds and the multiplier climbs until you cash out.`,
};

const COVER_COLORS = [
  '#E4572E',
  '#F3A712',
  '#29335C',
  '#2E86AB',
  '#A23B72',
  '#3B8B5A',
  '#6C4AB6',
  '#D1495B',
  '#00798C',
  '#EDAE49',
  '#5D576B',
  '#C2185B',
];

/** Mulberry32 — tiny deterministic PRNG. */
function createRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = createRandom(20261204);
const pick = (items) => items[Math.floor(random() * items.length)];
const pickSome = (items, count) => [...items].sort(() => random() - 0.5).slice(0, count);

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const RELEASE_START = Date.UTC(2023, 0, 1);
const RELEASE_END = Date.UTC(2026, 10, 30);
const NEW_THRESHOLD = Date.UTC(2026, 3, 1);

const games = Object.entries(TITLES).flatMap(([category, titles]) =>
  titles.map((title) => {
    const provider = pick(PROVIDERS);
    const releasedAt = new Date(RELEASE_START + random() * (RELEASE_END - RELEASE_START));
    return {
      id: slugify(title),
      title,
      provider,
      category,
      tags: pickSome(TAGS[category], 2 + Math.floor(random() * 2)).sort(),
      isNew: releasedAt.getTime() >= NEW_THRESHOLD,
      popularity: 10 + Math.floor(random() * 90),
      coverColor: pick(COVER_COLORS),
      releasedAt: releasedAt.toISOString().slice(0, 10),
      description: DESCRIPTIONS[category](title, provider),
    };
  }),
);

const target = fileURLToPath(new URL('../src/entities/game/data/games.json', import.meta.url));
writeFileSync(target, `${JSON.stringify(games, null, 2)}\n`);
console.warn(`Wrote ${games.length} games to ${target}`);
