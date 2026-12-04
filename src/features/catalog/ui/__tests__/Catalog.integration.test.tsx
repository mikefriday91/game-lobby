import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { GamesResponse } from '@/entities/game';
import { FIXTURE_GAMES } from '@/test/fixtures';
import { renderWithProviders } from '@/test/render';
import { Catalog } from '../Catalog';

jest.mock('next/navigation', () => ({
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const catalogResponse: GamesResponse = { items: [...FIXTURE_GAMES], total: FIXTURE_GAMES.length };

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const cardTitles = () =>
  screen.queryAllByRole('article').map((card) => within(card).getByRole('heading').textContent);

describe('Catalog (integration)', () => {
  let fetchMock: jest.SpyInstance;

  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse(catalogResponse));
  });

  afterEach(() => fetchMock.mockRestore());

  it('filters by category and searches by title, keeping the URL in sync', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Catalog />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading games…');
    expect(await screen.findAllByRole('article')).toHaveLength(FIXTURE_GAMES.length);

    await user.click(screen.getByRole('radio', { name: 'Table' }));
    expect(cardTitles()).toEqual(['Baccarat Noir', 'Koi Roulette']);

    await user.type(screen.getByRole('searchbox', { name: 'Search games by title' }), 'koi');
    await waitFor(() => expect(cardTitles()).toEqual(['Koi Roulette']));

    expect(screen.getByRole('heading', { name: '1 game' })).toBeInTheDocument();
    expect(window.location.search).toBe('?category=table&q=koi');
  });

  it('shows an empty state for unmatched searches and recovers with "Clear filters"', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Catalog />);
    await screen.findAllByRole('article');

    await user.type(screen.getByRole('searchbox'), 'no such game');
    expect(await screen.findByText('No games match these filters')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear filters' }));

    expect(await screen.findAllByRole('article')).toHaveLength(FIXTURE_GAMES.length);
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.getByRole('heading', { name: '5 games' })).toHaveFocus();
    expect(window.location.search).toBe('');
  });

  it('restores filters from a shared link', async () => {
    window.history.replaceState(null, '', '/?category=table&sort=az');
    renderWithProviders(<Catalog />);

    await waitFor(() => expect(cardTitles()).toEqual(['Baccarat Noir', 'Koi Roulette']));
    expect(screen.getByRole('radio', { name: 'Table' })).toBeChecked();
    expect(screen.getByRole('combobox', { name: 'Sort by' })).toHaveValue('az');
  });

  it('shows an error state and retries the request', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce(jsonResponse({ message: 'down' }, 503));
    renderWithProviders(<Catalog />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent("Games didn't load");

    await user.click(within(alert).getByRole('button', { name: 'Try again' }));

    expect(await screen.findAllByRole('article')).toHaveLength(FIXTURE_GAMES.length);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
