'use client';

import styled, { css } from 'styled-components';

export type BadgeTone = 'neutral' | 'accent' | 'positive';

const tones = {
  neutral: css`
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.textMuted};
  `,
  accent: css`
    background: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.text};
  `,
  positive: css`
    background: ${({ theme }) => theme.colors.positiveSoft};
    color: ${({ theme }) => theme.colors.text};
  `,
} as const;

export const Badge = styled.span<{ $tone?: BadgeTone }>`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.space.xxs} ${({ theme }) => theme.space.sm};
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  white-space: nowrap;

  ${({ $tone = 'neutral' }) => tones[$tone]}
`;
