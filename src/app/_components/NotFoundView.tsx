'use client';

import styled from 'styled-components';
import { ButtonLink } from '@/shared/ui/Button';
import { Container } from '@/shared/ui/Container';
import { StatusMessage } from '@/shared/ui/StatusMessage';

interface NotFoundViewProps {
  title: string;
  description: string;
}

export function NotFoundView({ title, description }: NotFoundViewProps) {
  return (
    <Page>
      <StatusMessage
        title={title}
        description={description}
        action={
          <ButtonLink href="/" $variant="primary">
            Back to lobby
          </ButtonLink>
        }
      />
    </Page>
  );
}

const Page = styled(Container)`
  padding-block: ${({ theme }) => theme.space.huge};
`;
