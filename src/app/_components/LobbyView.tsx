'use client';

import styled from 'styled-components';
import { Catalog } from '@/features/catalog';
import { Container } from '@/shared/ui/Container';
import { PageIntro } from './PageIntro';

export function LobbyView() {
  return (
    <Page>
      <PageIntro title="Find your next game">
        Slots, tables, live studios and quick arcade rounds from independent studios.
      </PageIntro>
      <Catalog />
    </Page>
  );
}

const Page = styled(Container)`
  padding-bottom: ${({ theme }) => theme.space.huge};
`;
