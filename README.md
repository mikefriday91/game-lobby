# Game Lobby

A game catalog for a fictional gaming platform: browse 60 made-up titles, filter and search them, keep favorites, and level up a small player profile as you explore. It is a portfolio project, so it is small in scope and built with production habits: typed end to end, accessible, tested, and with no style flash on load.

**Live demo:** [game-lobby-one.vercel.app](https://game-lobby-one.vercel.app)

![Game Lobby in the dark theme: player progress panel, filters and the game grid](docs/screenshot.png)

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · styled-components 6 with SSR · Redux Toolkit + RTK Query · Jest + React Testing Library · ESLint + Prettier

All games, studios and artwork are fictional. Covers are CSS gradients generated from each game's color, with no images loaded from the network.

## Features

- **Responsive grid** from 320px to 1920px, with skeleton loading and dedicated empty and error states. The error state has a retry button.
- **Filters:** category and studio filters, sorting (most popular, newest, A–Z) and a debounced title search.
- **Shareable URLs:** the filters are stored in the query string, so a link opens the lobby in exactly the same state.
- **Favorites:** a heart on every card, saved to `localStorage`, synced between tabs, with its own Favorites page.
- **Game pages** at `/games/[id]`: statically generated, with per-game metadata, a canonical URL and a generated Open Graph image.
- **Light and dark themes** that follow the OS setting until the player picks one.
- **Player progress:** XP and levels, plus three achievements (Collector, Explorer, All-rounder) that unlock with a toast.
- **Accessibility:** works with the keyboard alone, has a skip link and a visible focus ring, uses native form controls, announces live result counts and manages focus after destructive actions.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Script                  | What it does                                             |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Development server                                       |
| `npm run build`         | Production build (60 pre-rendered game pages)            |
| `npm start`             | Serve the production build                               |
| `npm test`              | Unit and integration tests                               |
| `npm run test:coverage` | Tests with a coverage report                             |
| `npm run check`         | Lint, typecheck, formatting check and tests: the CI gate |

Useful extras:

- `/api/games` answers after an artificial 400 ms delay, so the skeletons are visible. Open `/api/games?simulateError=1` to see the 503 response; the error UI is covered by the integration tests.
- `node scripts/generate-catalog.mjs` regenerates `src/entities/game/data/games.json`. A seeded PRNG keeps the output deterministic.

## Project structure

```
src/
├── app/                 # Routes, layouts, metadata and the /api/games Route Handler
├── features/            # User-facing capabilities, each with model / hooks / ui
│   ├── catalog/         # Filters, search, sorting, URL sync, the lobby grid
│   ├── favorites/       # Toggle, persistence, Favorites page
│   └── achievements/    # XP, levels, achievements, unlock toasts
├── entities/game/       # Game type, validation, RTK Query API, card/grid/details UI, server repository
├── shared/              # Design tokens and theme, UI kit, generic hooks, config
├── store/               # Store factory, typed hooks, provider
└── test/                # Test environment, fixtures, render helpers
```

Imports only point downward: `app → features → entities → shared`. Features never import each other. The page composes them instead: for example, the lobby passes `FavoriteButton` into the catalog grid as the card's action.

## Architecture decisions

1. **Theme colors are CSS custom properties, not JavaScript values.** The theme object passes `var(--color-*)` references to styled-components, and a tiny inline script sets `data-theme` before the first paint. With server rendering, a JS-only theme either flashes or makes every styled component re-render on toggle. With CSS variables the server HTML is already correct and switching themes is one attribute change. Spacing, type, radii, motion and sizes come from typed tokens, so no component holds a magic number.

2. **Server state and client state are kept apart.** RTK Query owns the catalog: request lifecycle, caching and refetching. Plain slices own what the player does: filters, favorites, progress. Derived data (the visible list, studios, XP) comes from memoized selectors and is never stored. A new store is created per request through `makeStore`, as the App Router requires, so state never leaks between users on the server.

3. **Redux is the source of truth for filters, and the URL is a serialized view of it.** Filters are parsed with validation (unknown values fall back to defaults) and written in canonical form, omitting defaults. The URL is updated with `history.replaceState`: no server round trip and no history entry per keystroke. The sync hook ignores its own echo and stale router snapshots. An integration test caught a race here: a late echo could undo a search typed right after a category change.

4. **Side effects live in listener middleware, not in components or reducers.** Persistence and achievement tracking subscribe to actions from other features. Reducers stay pure, and features stay decoupled: favorites knows nothing about achievements. Stored data is restored by merging it into state, then a `hydrated` flag allows writes. Without that gate, the empty pre-hydration state would overwrite what the player saved.

5. **Progress is derived, not accumulated.** XP is computed from sets: favorites, viewed games, browsed categories, unlocked achievements. It cannot drift, double count or go negative, and changing the reward table re-scores old progress correctly. Achievement timestamps enter through `prepare` callbacks, so reducers stay deterministic and easy to test.

6. **Game pages are static and read the data source directly.** `generateStaticParams` pre-renders all 60 pages with `generateMetadata` and an `opengraph-image`. Server components call the repository, which is marked `server-only`, instead of fetching their own API over HTTP. The client lobby uses the Route Handler, which models a real backend with latency and failures.

7. **Accessibility starts from native elements.** Categories are real radio buttons in a `fieldset`, studio and sort are native `select`s, and search sits in a `role="search"` landmark. Each card has one stretched link inside its heading. Removing a favorite or clearing filters moves focus to the live results heading, so keyboard and screen reader users are never left on a node that no longer exists.

Performance follows the same idea: cards are memoized and receive their action as a component (`CardAction`), not as an element, so `memo` really skips renders. The grid renders in batches through an `IntersectionObserver`, with a visible "Show more" fallback, and uses `content-visibility` for off-screen rows.

## Testing

The 13 suites cover the parts with the most logic. All tests run against the real store and providers; only `fetch` and the Next.js router are mocked.

- **Reducers:** filters, favorites (including hydration merge and the pre-hydration write guard), achievements.
- **Selectors:** filtering, sorting with locale-aware collation, studio lists, XP and level progress.
- **Hooks:** debounced search, including external resets and clear.
- **URL state:** parsing, validation and canonical serialization.
- **Integration:** the catalog end to end, covering filtering and searching with URL sync, the empty state and recovery, restoring state from a shared link, and the error state with retry.
- **Utilities:** the Route Handler, runtime data validation, `localStorage` helpers, cover palette, site URL resolution.

## Deploying to Vercel

The project deploys with Vercel's zero-config Next.js preset: no `vercel.json` is needed.

1. Push the repository and import it in Vercel. The framework, build command and output are detected automatically, and `engines` pins Node 20.9+.
2. Optionally set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) when serving from a custom domain. Without it, canonical and Open Graph URLs fall back to the project's Vercel production domain.

Or from the CLI:

```bash
npx vercel        # preview deployment
npx vercel --prod # production
```

## What I would do next

- **Move filtering and pagination to the server.** That becomes necessary once the catalog grows past a few hundred titles: cursor pagination in the API and RTK Query infinite queries on the client.
- **Add end-to-end tests with Playwright plus axe.** They would cover the real browser flows (theme without flash, cross-tab favorites, deep links) and catch accessibility regressions automatically in CI.
- **Sync favorites and progress to an account backend.** It would replace `localStorage` with optimistic updates through RTK Query mutations; the listener-based design already isolates where that change goes.
- **Add Storybook and visual regression tests** for the `shared/ui` kit and card states in both themes.
- **Virtualize the grid** if a single view ever needs thousands of cards.
- **Add i18n** for copy, number and date formats; dates already go through `Intl`.
- **Add analytics events** wired through the same listener middleware, so components stay free of tracking code.
