'use client';

import styled from 'styled-components';
import { Skeleton } from '@/shared/ui/Skeleton';
import { VisuallyHidden } from '@/shared/ui/VisuallyHidden';
import { GRID_PAGE_SIZE } from './GameGrid';
import { gameGridLayout } from './gridLayout';

const PLACEHOLDERS = Array.from({ length: GRID_PAGE_SIZE }, (_, index) => index);

export function GameGridSkeleton() {
  return (
    <div role="status">
      <VisuallyHidden>Loading games…</VisuallyHidden>
      <Grid aria-hidden="true">
        {PLACEHOLDERS.map((index) => (
          <Card key={index}>
            <CoverPlaceholder />
            <Body>
              <TitlePlaceholder />
              <MetaPlaceholder />
            </Body>
          </Card>
        ))}
      </Grid>
    </div>
  );
}

const Grid = styled.div`
  ${gameGridLayout}
`;

const Card = styled.div`
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
`;

const CoverPlaceholder = styled(Skeleton)`
  height: auto;
  aspect-ratio: ${({ theme }) => theme.sizes.coverAspect};
  border-radius: 0;
`;

const TitlePlaceholder = styled(Skeleton)`
  width: 70%;
`;

const MetaPlaceholder = styled(Skeleton)`
  width: 45%;
  height: ${({ theme }) => theme.fontSizes.sm};
`;

const Body = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
  padding: ${({ theme }) => theme.space.md};
`;
