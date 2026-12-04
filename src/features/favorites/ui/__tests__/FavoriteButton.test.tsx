import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/render';
import { FavoriteButton } from '../FavoriteButton';

describe('FavoriteButton', () => {
  it('is a keyboard-operable toggle with a stable accessible name', async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(
      <FavoriteButton game={{ id: 'neon-koi', title: 'Neon Koi' }} />,
    );
    const toggle = screen.getByRole('button', { name: 'Favorite Neon Koi' });

    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.tab();
    expect(toggle).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(store.getState().favorites.ids).toEqual(['neon-koi']);

    await user.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });
});
