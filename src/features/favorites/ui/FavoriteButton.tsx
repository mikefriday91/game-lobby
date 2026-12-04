'use client';

import { useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import type { Game } from '@/entities/game';
import { HeartIcon } from '@/shared/ui/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { favoriteToggled } from '../model/favoritesSlice';
import { selectIsFavorite } from '../model/selectors';

export type FavoriteButtonVariant = 'overlay' | 'standalone';

interface FavoriteButtonProps {
  game: Pick<Game, 'id' | 'title'>;
  variant?: FavoriteButtonVariant;
}

/**
 * Toggle button: the label stays constant and `aria-pressed` carries the
 * state, which is how screen readers expect toggles to behave.
 */
export function FavoriteButton({ game, variant = 'overlay' }: FavoriteButtonProps) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) => selectIsFavorite(state, game.id));
  // Animate only in response to the user's click, not on hydration.
  const [justAdded, setJustAdded] = useState(false);

  const handleClick = () => {
    setJustAdded(!isFavorite);
    dispatch(favoriteToggled(game.id));
  };

  return (
    <Toggle
      type="button"
      aria-pressed={isFavorite}
      aria-label={`Favorite ${game.title}`}
      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      onClick={handleClick}
      onAnimationEnd={() => setJustAdded(false)}
      $variant={variant}
      $animate={justAdded}
    >
      <HeartIcon filled={isFavorite} />
      {variant === 'standalone' ? (
        <span>{isFavorite ? 'In favorites' : 'Add to favorites'}</span>
      ) : null}
    </Toggle>
  );
}

const pop = keyframes`
  50% { transform: scale(1.25); }
`;

const variants = {
  overlay: css`
    width: ${({ theme }) => theme.sizes.touchTarget};
    border-radius: ${({ theme }) => theme.radii.round};
    border-color: transparent;
    background: ${({ theme }) => theme.colors.coverShade};
    color: ${({ theme }) => theme.colors.coverText};

    &:hover {
      background: ${({ theme }) => theme.colors.surface};
      color: ${({ theme }) => theme.colors.text};
    }

    &[aria-pressed='true'] {
      background: ${({ theme }) => theme.colors.surface};
      color: ${({ theme }) => theme.colors.danger};
    }
  `,
  standalone: css`
    padding: 0 ${({ theme }) => theme.space.lg};
    border-radius: ${({ theme }) => theme.radii.md};
    border-color: ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};

    &:hover {
      border-color: ${({ theme }) => theme.colors.textMuted};
    }

    &[aria-pressed='true'] svg {
      color: ${({ theme }) => theme.colors.danger};
    }
  `,
} as const;

const Toggle = styled.button<{ $variant: FavoriteButtonVariant; $animate: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.sm};
  height: ${({ theme }) => theme.sizes.touchTarget};
  border: ${({ theme }) => theme.sizes.border} solid;
  font-size: ${({ theme }) => theme.fontSizes.md};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.motion.fast} ${({ theme }) => theme.motion.easing},
    color ${({ theme }) => theme.motion.fast} ${({ theme }) => theme.motion.easing};

  svg {
    font-size: ${({ theme }) => theme.sizes.icon};
  }

  ${({ $animate, theme }) =>
    $animate &&
    css`
      svg {
        animation: ${pop} ${theme.motion.slow} ${theme.motion.easing};
      }
    `}

  ${({ $variant }) => variants[$variant]}
`;
