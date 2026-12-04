import type { Metadata } from 'next';
import { FavoritesPageView } from '../_components/FavoritesPageView';

export const metadata: Metadata = {
  title: 'Favorites',
  description: 'Games you saved in Game Lobby.',
};

export default function FavoritesPage() {
  return <FavoritesPageView />;
}
