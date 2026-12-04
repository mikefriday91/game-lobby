import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORY_LABELS } from '@/entities/game';
import { getAllGames, getGameById, getRelatedGames } from '@/entities/game/server/repository';
import { GamePageView } from '../../_components/GamePageView';

const RELATED_LIMIT = 5;

/** Every known game is rendered to HTML at build time. */
export function generateStaticParams() {
  return getAllGames().map((game) => ({ id: game.id }));
}

export async function generateMetadata({ params }: PageProps<'/games/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) return { title: 'Game not found' };

  const description = game.description;
  return {
    title: game.title,
    description,
    keywords: [game.provider, CATEGORY_LABELS[game.category], ...game.tags],
    alternates: { canonical: `/games/${game.id}` },
    openGraph: {
      type: 'website',
      title: `${game.title} by ${game.provider}`,
      description,
      url: `/games/${game.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: game.title,
      description,
    },
  };
}

export default async function GamePage({ params }: PageProps<'/games/[id]'>) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  return <GamePageView game={game} related={getRelatedGames(game, RELATED_LIMIT)} />;
}
