'use client';

import styled from 'styled-components';

interface ProgressBarProps {
  value: number;
  max: number;
  /** Accessible name, e.g. "Level 3 progress". */
  label: string;
  /** Human-readable value, e.g. "40 of 100 XP". */
  valueText?: string;
  size?: 'sm' | 'md';
}

export function ProgressBar({ value, max, label, valueText, size = 'md' }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <Track
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-valuetext={valueText}
      $size={size}
    >
      <Fill style={{ width: `${percent}%` }} />
    </Track>
  );
}

const Track = styled.div<{ $size: 'sm' | 'md' }>`
  overflow: hidden;
  height: ${({ theme, $size }) => ($size === 'sm' ? theme.space.xs : theme.sizes.progressTrack)};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surfaceMuted};
`;

const Fill = styled.div`
  height: 100%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.accent};
  transition: width ${({ theme }) => theme.motion.slow} ${({ theme }) => theme.motion.easing};
`;
