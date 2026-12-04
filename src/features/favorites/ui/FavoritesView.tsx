'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useGetGamesQuery } from '@/entities/game/api/gamesApi';
import { GameGrid } from '@/entities/game/ui/GameGrid';
import { GameGridSkeleton } from '@/entities/game/ui/GameGridSkeleton';
import { Button, ButtonLink } from '@/shared/ui/Button';
import { StatusMessage } from '@/shared/ui/StatusMessage';
import { useAppSelector } from '@/store/hooks';
import { selectFavoriteGames, selectFavoritesHydrated } from '../model/selectors';
import { FavoriteButton } from './FavoriteButton';

export function FavoritesView() {
  const { isLoading, isError, isFetching, refetch } = useGetGamesQuery();
  const hydrated = useAppSelector(selectFavoritesHydrated);
  const games = useAppSelector(selectFavoriteGames);
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const previousCount = useRef(games.length);

  // Un-favoriting a card here removes it — together with the focused button.
  // Move focus to the summary instead of dropping it on <body>.
  useEffect(() => {
    const removed = games.length < previousCount.current;
    previousCount.current = games.length;
    if (removed && document.activeElement === document.body) summaryRef.current?.focus();
  }, [games.length]);

  if (isLoading || !hydrated) return <GameGridSkeleton />;

  if (isError) {
    return (
      <StatusMessage
        role="alert"
        tone="danger"
        title="Favorites didn't load"
        description="The catalog service didn't respond. Your favorites are saved on this device."
        action={
          <Button $variant="primary" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Try again'}
          </Button>
        }
      />
    );
  }

  return (
    <section aria-labelledby="favorites-summary">
      <Summary id="favorites-summary" ref={summaryRef} tabIndex={-1} aria-live="polite">
        {games.length === 1 ? '1 saved game' : `${games.length} saved games`}
      </Summary>
      {games.length > 0 ? (
        <GameGrid games={games} CardAction={FavoriteButton} />
      ) : (
        <StatusMessage
          title="No favorites yet"
          description="Tap the heart on any game to keep it here. Favorites are saved on this device."
          action={
            <ButtonLink href="/" $variant="primary">
              Browse games
            </ButtonLink>
          }
        />
      )}
    </section>
  );
}

const Summary = styled.h2`
  margin-bottom: ${({ theme }) => theme.space.lg};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;
