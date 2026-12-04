'use client';

import { Suspense } from 'react';
import styled from 'styled-components';
import { GameGridSkeleton } from '@/entities/game/ui/GameGridSkeleton';
import { PlayerPanel } from '@/features/achievements';
import { Catalog } from '@/features/catalog';
import { FavoriteButton } from '@/features/favorites';
import { Container } from '@/shared/ui/Container';
import { PageIntro } from './PageIntro';

export function LobbyView() {
  return (
    <Page>
      <Hero>
        <PageIntro title="Find your next game">
          Slots, tables, live studios and quick arcade rounds from independent studios. Save
          favorites and open games to level up.
        </PageIntro>
        <PlayerPanel />
      </Hero>
      <Suspense fallback={<GameGridSkeleton />}>
        <Catalog CardAction={FavoriteButton} />
      </Suspense>
    </Page>
  );
}

const Page = styled(Container)`
  padding-bottom: ${({ theme }) => theme.space.huge};
`;

const Hero = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};
  align-items: center;
  padding-block: ${({ theme }) => theme.space.xxl} ${({ theme }) => theme.space.xxl};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: 1fr ${({ theme }) => theme.sizes.sidebar};
    gap: ${({ theme }) => theme.space.xxxl};
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: 1fr ${({ theme }) => theme.sizes.sidebarWide};
  }
`;
