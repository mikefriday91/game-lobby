'use client';

import { css } from 'styled-components';

/** Shared by the real grid and its skeleton so both lay out identically. */
export const gameGridLayout = css`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, ${({ theme }) => theme.sizes.cardMinMobile}), 1fr)
  );
  gap: ${({ theme }) => theme.space.md};
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(
      auto-fill,
      minmax(${({ theme }) => theme.sizes.cardMinTablet}, 1fr)
    );
    gap: ${({ theme }) => theme.space.lg};
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: repeat(
      auto-fill,
      minmax(${({ theme }) => theme.sizes.cardMinDesktop}, 1fr)
    );
    gap: ${({ theme }) => theme.space.xl};
  }
`;
