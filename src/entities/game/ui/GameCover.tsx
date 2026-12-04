'use client';

import type { CSSProperties, ReactNode } from 'react';
import styled, { css } from 'styled-components';
import { getCoverPalette } from '../lib/coverPalette';
import type { Game, GameCategory } from '../model/types';

type CoverVariables = CSSProperties & Record<'--cover-from' | '--cover-to', string>;

export type CoverSize = 'card' | 'hero';

interface GameCoverProps {
  game: Pick<Game, 'category' | 'coverColor'>;
  size?: CoverSize;
  /** Real content (title, studio) laid over the artwork. */
  children?: ReactNode;
}

/**
 * Generated artwork: a gradient derived from the game's color plus a pattern
 * hinting at its category. The artwork itself is pure CSS; the text laid over
 * it is real, accessible content supplied by the caller.
 */
export function GameCover({ game, size = 'card', children }: GameCoverProps) {
  const palette = getCoverPalette(game.coverColor);
  const style: CoverVariables = { '--cover-from': palette.from, '--cover-to': palette.to };

  return (
    <Cover style={style} $category={game.category} $size={size}>
      {children}
    </Cover>
  );
}

export const CoverTitle = styled.h3<{ $size?: CoverSize }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme, $size }) =>
    $size === 'hero' ? theme.fontSizes.display : theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.heavy};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  letter-spacing: ${({ theme }) => theme.letterSpacings.tight};
  overflow-wrap: break-word;
  hyphens: auto;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme, $size }) =>
      $size === 'hero' ? theme.fontSizes.display : theme.fontSizes.xl};
  }
`;

const WHITE_TINT = 'rgb(255 255 255 / 0.1)';
const WHITE_TINT_STRONG = 'rgb(255 255 255 / 0.16)';
const BASE_GRADIENT = 'linear-gradient(160deg, var(--cover-from), var(--cover-to))';

/* Category motifs: reels, a felt table edge, broadcast rings, a pixel grid. */
const patterns: Record<GameCategory, ReturnType<typeof css>> = {
  slots: css`
    background-image:
      repeating-linear-gradient(90deg, transparent 0 31%, ${WHITE_TINT} 31% 33.3%), ${BASE_GRADIENT};
  `,
  table: css`
    background-image:
      radial-gradient(ellipse 90% 55% at 50% 118%, ${WHITE_TINT_STRONG} 0 60%, transparent 61%),
      radial-gradient(
        ellipse 90% 55% at 50% 118%,
        transparent 0 68%,
        ${WHITE_TINT} 69% 71%,
        transparent 72%
      ),
      ${BASE_GRADIENT};
  `,
  live: css`
    background-image:
      repeating-radial-gradient(circle at 88% 12%, ${WHITE_TINT} 0 1.5%, transparent 1.5% 9%),
      ${BASE_GRADIENT};
  `,
  arcade: css`
    background-image:
      linear-gradient(${WHITE_TINT} ${({ theme }) => theme.sizes.border}, transparent 0),
      linear-gradient(90deg, ${WHITE_TINT} ${({ theme }) => theme.sizes.border}, transparent 0),
      ${BASE_GRADIENT};
    background-size:
      10% 10%,
      10% 10%,
      100% 100%;
  `,
};

const Cover = styled.div<{ $category: GameCategory; $size: CoverSize }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space.xs};
  aspect-ratio: ${({ theme, $size }) =>
    $size === 'hero' ? theme.sizes.coverAspectHero : theme.sizes.coverAspect};
  padding: ${({ theme, $size }) => ($size === 'hero' ? theme.space.xxl : theme.space.md)};
  overflow: hidden;
  color: ${({ theme }) => theme.colors.coverText};
  ${({ $category }) => patterns[$category]}

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, ${({ theme }) => theme.colors.coverShade}, transparent 55%);
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;
