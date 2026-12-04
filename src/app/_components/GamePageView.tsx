'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import styled from 'styled-components';
import { CATEGORY_LABELS, type Game } from '@/entities/game';
import { GameDetails } from '@/entities/game/ui/GameDetails';
import { GameGrid } from '@/entities/game/ui/GameGrid';
import { gameViewed } from '@/features/achievements';
import { selectFilters } from '@/features/catalog/model/selectors';
import { serializeFilters } from '@/features/catalog/model/urlState';
import { FavoriteButton } from '@/features/favorites';
import { Container } from '@/shared/ui/Container';
import { ArrowLeftIcon } from '@/shared/ui/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

interface GamePageViewProps {
  game: Game;
  related: Game[];
}

export function GamePageView({ game, related }: GamePageViewProps) {
  const dispatch = useAppDispatch();
  // Return to the lobby exactly as the player left it.
  const lobbyQuery = serializeFilters(useAppSelector(selectFilters));

  useEffect(() => {
    dispatch(gameViewed(game.id));
  }, [dispatch, game.id]);

  return (
    <Page>
      <BackLink href={lobbyQuery ? `/?${lobbyQuery}` : '/'}>
        <ArrowLeftIcon />
        Back to lobby
      </BackLink>

      <GameDetails game={game} actions={<FavoriteButton game={game} variant="standalone" />} />

      {related.length > 0 ? (
        <Related aria-labelledby="related-title">
          <RelatedTitle id="related-title">
            More {CATEGORY_LABELS[game.category]} games
          </RelatedTitle>
          <GameGrid games={related} CardAction={FavoriteButton} />
        </Related>
      ) : null}
    </Page>
  );
}

const Page = styled(Container)`
  display: grid;
  gap: ${({ theme }) => theme.space.xl};
  padding-block: ${({ theme }) => theme.space.xl} ${({ theme }) => theme.space.huge};
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  justify-self: start;
  min-height: ${({ theme }) => theme.sizes.touchTarget};
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  text-decoration: none;
  border-radius: ${({ theme }) => theme.radii.sm};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Related = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};
  margin-top: ${({ theme }) => theme.space.xxl};
`;

const RelatedTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xl};
`;
