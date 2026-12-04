'use client';

import styled from 'styled-components';
import { FavoritesView } from '@/features/favorites';
import { Container } from '@/shared/ui/Container';
import { PageIntro } from './PageIntro';

export function FavoritesPageView() {
  return (
    <Page>
      <Intro>
        <PageIntro title="Favorites">Games you saved, newest first.</PageIntro>
      </Intro>
      <FavoritesView />
    </Page>
  );
}

const Intro = styled.div`
  padding-block: ${({ theme }) => theme.space.xxl} ${({ theme }) => theme.space.xl};
`;

const Page = styled(Container)`
  padding-bottom: ${({ theme }) => theme.space.huge};
`;
