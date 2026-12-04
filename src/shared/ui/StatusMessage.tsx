'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';

type Tone = 'neutral' | 'danger';

interface StatusMessageProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  tone?: Tone;
  /** `alert` interrupts screen readers; use it for errors only. */
  role?: 'status' | 'alert';
}

/** Shared layout for empty and error states. */
export function StatusMessage({
  title,
  description,
  action,
  tone = 'neutral',
  role = 'status',
}: StatusMessageProps) {
  return (
    <Wrapper role={role} $tone={tone}>
      <Title>{title}</Title>
      {description ? <Description>{description}</Description> : null}
      {action ? <Action>{action}</Action> : null}
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $tone: Tone }>`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.space.sm};
  padding: ${({ theme }) => theme.space.xxxl} ${({ theme }) => theme.space.xl};
  border: ${({ theme }) => theme.sizes.border} dashed
    ${({ theme, $tone }) => ($tone === 'danger' ? theme.colors.danger : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme, $tone }) =>
    $tone === 'danger' ? theme.colors.dangerSoft : theme.colors.surface};
  text-align: center;
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xl};
`;

const Description = styled.p`
  max-width: ${({ theme }) => theme.sizes.proseMax};
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Action = styled.div`
  margin-top: ${({ theme }) => theme.space.sm};
`;
