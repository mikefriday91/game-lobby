'use client';

import styled from 'styled-components';
import { FavoritesView } from '@/features/favorites';
import { Container } from '@/shared/ui/Container';
import { PageIntro } from './PageIntro';

export function FavoritesPageView() {
  return (
    <Page>
      <PageIntro title="Favorites">Games you saved, newest first.</PageIntro>
      <FavoritesView />
    </Page>
  );
}

const Page = styled(Container)`
  padding-bottom: ${({ theme }) => theme.space.huge};
`;
