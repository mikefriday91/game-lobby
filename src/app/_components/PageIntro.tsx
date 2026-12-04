'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';

interface PageIntroProps {
  title: string;
  children?: ReactNode;
}

export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      {children ? <Lead>{children}</Lead> : null}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
  padding-block: ${({ theme }) => theme.space.xxl} ${({ theme }) => theme.space.xl};
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: ${({ theme }) => theme.fontWeights.heavy};
  line-height: ${({ theme }) => theme.lineHeights.tight};
`;

const Lead = styled.p`
  max-width: ${({ theme }) => theme.sizes.proseMax};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;
