'use client';

import { Button } from '@/shared/ui/Button';
import { StatusMessage } from '@/shared/ui/StatusMessage';
import { useGetGamesQuery } from '../api/gamesApi';
import { CatalogSkeleton } from './CatalogSkeleton';
import type { GameCardAction } from './GameCard';
import { GameGrid } from './GameGrid';

interface CatalogProps {
  CardAction?: GameCardAction;
}

export function Catalog({ CardAction }: CatalogProps) {
  const { data, isLoading, isError, refetch, isFetching } = useGetGamesQuery();

  if (isLoading) return <CatalogSkeleton />;

  if (isError || !data) {
    return (
      <StatusMessage
        role="alert"
        tone="danger"
        title="Games didn't load"
        description="The catalog service didn't respond. Check your connection and try again."
        action={
          <Button $variant="primary" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Try again'}
          </Button>
        }
      />
    );
  }

  return <GameGrid games={data.items} CardAction={CardAction} />;
}
