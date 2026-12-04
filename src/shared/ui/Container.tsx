'use client';

import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.sizes.contentMax};
  margin-inline: auto;
  padding-inline: ${({ theme }) => theme.space.lg};

  ${({ theme }) => theme.media.md} {
    padding-inline: ${({ theme }) => theme.space.xl};
  }

  ${({ theme }) => theme.media.xl} {
    padding-inline: ${({ theme }) => theme.space.xxl};
  }
`;
