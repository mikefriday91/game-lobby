'use client';

import { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { IconButton } from '@/shared/ui/Button';
import { CloseIcon, TrophyIcon } from '@/shared/ui/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { noticeDismissed } from '../model/achievementsSlice';
import { ACHIEVEMENTS, XP_REWARDS } from '../model/definitions';
import { selectNextNotice } from '../model/selectors';

export const TOAST_DURATION_MS = 6000;

/**
 * Announces unlocks one at a time. The live region is always mounted so
 * screen readers pick up content changes reliably.
 */
export function AchievementToast() {
  const dispatch = useAppDispatch();
  const notice = useAppSelector(selectNextNotice);
  const achievement = notice
    ? ACHIEVEMENTS.find((definition) => definition.id === notice.achievementId)
    : undefined;

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => dispatch(noticeDismissed(notice.key)), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [notice, dispatch]);

  return (
    <Region role="status" aria-live="polite">
      {notice && achievement ? (
        <Toast key={notice.key}>
          <Medal aria-hidden="true">
            <TrophyIcon />
          </Medal>
          <Text>
            <strong>Achievement unlocked: {achievement.title}</strong>
            <span>
              {achievement.description}. +{XP_REWARDS.achievement} XP
            </span>
          </Text>
          <IconButton
            $variant="ghost"
            aria-label="Dismiss notification"
            onClick={() => dispatch(noticeDismissed(notice.key))}
          >
            <CloseIcon />
          </IconButton>
        </Toast>
      ) : null}
    </Region>
  );
}

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(100%); }
`;

const Region = styled.div`
  position: fixed;
  right: ${({ theme }) => theme.space.lg};
  bottom: ${({ theme }) => theme.space.lg};
  left: ${({ theme }) => theme.space.lg};
  z-index: ${({ theme }) => theme.zIndices.toast};
  display: flex;
  justify-content: center;
  pointer-events: none;

  ${({ theme }) => theme.media.md} {
    left: auto;
  }
`;

const Toast = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
  max-width: ${({ theme }) => theme.sizes.proseMax};
  padding: ${({ theme }) => theme.space.md};
  padding-left: ${({ theme }) => theme.space.lg};
  border: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.raised};
  pointer-events: auto;
  animation: ${slideIn} ${({ theme }) => theme.motion.slow} ${({ theme }) => theme.motion.easing};
`;

const Medal = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: ${({ theme }) => theme.sizes.control};
  height: ${({ theme }) => theme.sizes.control};
  border-radius: ${({ theme }) => theme.radii.round};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: ${({ theme }) => theme.sizes.icon};
`;

const Text = styled.p`
  display: grid;
  font-size: ${({ theme }) => theme.fontSizes.sm};

  span {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;
