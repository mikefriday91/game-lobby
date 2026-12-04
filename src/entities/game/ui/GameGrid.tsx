'use client';

import styled from 'styled-components';
import { useIncrementalList } from '@/shared/lib/useIncrementalList';
import { Button } from '@/shared/ui/Button';
import type { Game } from '../model/types';
import { GameCard, type GameCardAction } from './GameCard';
import { gameGridLayout } from './gridLayout';

export const GRID_PAGE_SIZE = 12;

interface GameGridProps {
  games: readonly Game[];
  CardAction?: GameCardAction;
}

export function GameGrid({ games, CardAction }: GameGridProps) {
  const { visibleItems, hasMore, remaining, showMore, sentinelRef } = useIncrementalList(
    games,
    GRID_PAGE_SIZE,
  );

  return (
    <>
      <List>
        {visibleItems.map((game) => (
          <Item key={game.id}>
            <GameCard game={game} Action={CardAction} />
          </Item>
        ))}
      </List>
      {hasMore ? (
        <More>
          <div ref={sentinelRef} />
          <Button onClick={showMore}>Show {Math.min(remaining, GRID_PAGE_SIZE)} more</Button>
        </More>
      ) : null}
    </>
  );
}

const List = styled.ul`
  ${gameGridLayout}
`;

const Item = styled.li`
  content-visibility: auto;
  contain-intrinsic-size: auto ${({ theme }) => theme.sizes.cardIntrinsicHeight};
`;

const More = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: ${({ theme }) => theme.space.xl};
`;
