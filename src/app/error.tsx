'use client';

import { useEffect } from 'react';
import styled from 'styled-components';
import { Button } from '@/shared/ui/Button';
import { Container } from '@/shared/ui/Container';
import { StatusMessage } from '@/shared/ui/StatusMessage';

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Page>
      <StatusMessage
        role="alert"
        tone="danger"
        title="This page failed to load"
        description="An unexpected error occurred. Try again, or go back to the lobby."
        action={
          <Button $variant="primary" onClick={reset}>
            Try again
          </Button>
        }
      />
    </Page>
  );
}

const Page = styled(Container)`
  padding-block: ${({ theme }) => theme.space.huge};
`;
