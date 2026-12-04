'use client';

import { useRef } from 'react';
import styled from 'styled-components';
import { Button } from '@/shared/ui/Button';
import { StatusMessage } from '@/shared/ui/StatusMessage';
import { useGetGamesQuery } from '@/entities/game/api/gamesApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useFiltersUrlSync } from '../hooks/useFiltersUrlSync';
import { filtersReset } from '../model/filtersSlice';
import { selectFilters, selectHasActiveFilters, selectVisibleGames } from '../model/selectors';
import { FilterBar } from './FilterBar';
import type { GameCardAction } from '@/entities/game/ui/GameCard';
import { GameGrid } from '@/entities/game/ui/GameGrid';
import { GameGridSkeleton } from '@/entities/game/ui/GameGridSkeleton';

interface CatalogProps {
  CardAction?: GameCardAction;
}

/** Uses `useSearchParams`: render inside a <Suspense> boundary. */
export function Catalog({ CardAction }: CatalogProps) {
  useFiltersUrlSync();

  return (
    <Layout>
      <FilterBar />
      <CatalogResults CardAction={CardAction} />
    </Layout>
  );
}

function CatalogResults({ CardAction }: CatalogProps) {
  const dispatch = useAppDispatch();
  const { isLoading, isError, refetch, isFetching } = useGetGamesQuery();
  const games = useAppSelector(selectVisibleGames);
  const filters = useAppSelector(selectFilters);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const summaryRef = useRef<HTMLHeadingElement>(null);

  if (isLoading) return <GameGridSkeleton />;

  if (isError) {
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

  const handleClearFilters = () => {
    dispatch(filtersReset());
    // The clicked button unmounts; give focus a predictable place to land.
    summaryRef.current?.focus();
  };

  const clearFilters = hasActiveFilters ? (
    <Button onClick={handleClearFilters}>Clear filters</Button>
  ) : null;

  return (
    <section aria-labelledby="results-summary">
      <Summary>
        <Count id="results-summary" ref={summaryRef} tabIndex={-1} aria-live="polite">
          {games.length === 1 ? '1 game' : `${games.length} games`}
        </Count>
        {games.length > 0 ? clearFilters : null}
      </Summary>
      {games.length > 0 ? (
        <GameGrid games={games} CardAction={CardAction} />
      ) : (
        <StatusMessage
          title="No games match these filters"
          description={
            filters.query
              ? `Nothing found for “${filters.query}”. Check the spelling or try another category.`
              : 'Try another category or studio.'
          }
          action={clearFilters}
        />
      )}
    </section>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xl};
`;

const Summary = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  min-height: ${({ theme }) => theme.sizes.control};
  margin-bottom: ${({ theme }) => theme.space.md};
`;

const Count = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;
