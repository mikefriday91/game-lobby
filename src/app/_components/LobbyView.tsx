'use client';

import { Suspense } from 'react';
import styled from 'styled-components';
import { Catalog, CatalogSkeleton } from '@/features/catalog';
import { Container } from '@/shared/ui/Container';
import { PageIntro } from './PageIntro';

export function LobbyView() {
  return (
    <Page>
      <PageIntro title="Find your next game">
        Slots, tables, live studios and quick arcade rounds from independent studios.
      </PageIntro>
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog />
      </Suspense>
    </Page>
  );
}

const Page = styled(Container)`
  padding-bottom: ${({ theme }) => theme.space.huge};
`;
