'use client';

import styled from 'styled-components';
import { LockIcon, TrophyIcon } from '@/shared/ui/icons';
import { ProgressBar } from '@/shared/ui/ProgressBar';
import { Skeleton } from '@/shared/ui/Skeleton';
import { useAppSelector } from '@/store/hooks';
import {
  selectAchievementsHydrated,
  selectAchievementStatuses,
  selectLevelProgress,
  type AchievementStatus,
} from '../model/selectors';

const dateFormatter = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' });

export function PlayerPanel() {
  const hydrated = useAppSelector(selectAchievementsHydrated);
  const level = useAppSelector(selectLevelProgress);
  const achievements = useAppSelector(selectAchievementStatuses);

  return (
    <Panel aria-labelledby="player-panel-title" aria-busy={!hydrated}>
      <Header>
        <Title id="player-panel-title">Your progress</Title>
        {hydrated ? <LevelBadge>Level {level.level}</LevelBadge> : <LevelPlaceholder />}
      </Header>

      <XpRow>
        <ProgressBar
          label={`Level ${level.level} progress`}
          value={hydrated ? level.xpIntoLevel : 0}
          max={level.xpPerLevel}
          valueText={`${level.xpIntoLevel} of ${level.xpPerLevel} XP`}
        />
        <XpText aria-hidden="true">
          {hydrated ? `${level.xpIntoLevel} / ${level.xpPerLevel} XP` : '\u00a0'}
        </XpText>
      </XpRow>

      <List>
        {achievements.map((status) => (
          <AchievementItem key={status.definition.id} status={status} />
        ))}
      </List>
    </Panel>
  );
}

function AchievementItem({ status }: { status: AchievementStatus }) {
  const { definition, progress, unlockedAt } = status;
  const unlocked = unlockedAt !== null;

  return (
    <Item $unlocked={unlocked}>
      <Medal $unlocked={unlocked} aria-hidden="true">
        {unlocked ? <TrophyIcon /> : <LockIcon />}
      </Medal>
      <ItemBody>
        <ItemTitle>{definition.title}</ItemTitle>
        <ItemDescription>{definition.description}</ItemDescription>
        {unlocked ? (
          <ItemStatus>Unlocked {dateFormatter.format(new Date(unlockedAt))}</ItemStatus>
        ) : (
          <ProgressBar
            size="sm"
            label={`${definition.title} progress`}
            value={progress}
            max={definition.goal}
            valueText={`${progress} of ${definition.goal}`}
          />
        )}
      </ItemBody>
      {unlocked ? null : (
        <Counter aria-hidden="true">
          {progress}/{definition.goal}
        </Counter>
      )}
    </Item>
  );
}

const Panel = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};
  padding: ${({ theme }) => theme.space.xl};
  border: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const LevelBadge = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: ${({ theme }) => theme.fontWeights.heavy};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  color: ${({ theme }) => theme.colors.accent};
  font-variant-numeric: tabular-nums;
`;

const LevelPlaceholder = styled(Skeleton)`
  width: ${({ theme }) => theme.space.huge};
  height: ${({ theme }) => theme.fontSizes.xxl};
`;

const XpRow = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xs};
`;

const XpText = styled.p`
  justify-self: end;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-variant-numeric: tabular-nums;
`;

const List = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
  padding: 0;
  list-style: none;
`;

const Item = styled.li<{ $unlocked: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.md};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme, $unlocked }) =>
    $unlocked ? theme.colors.accentSoft : theme.colors.surfaceMuted};
`;

const Medal = styled.span<{ $unlocked: boolean }>`
  display: grid;
  place-items: center;
  width: ${({ theme }) => theme.sizes.control};
  height: ${({ theme }) => theme.sizes.control};
  border-radius: ${({ theme }) => theme.radii.round};
  background: ${({ theme, $unlocked }) => ($unlocked ? theme.colors.accent : theme.colors.surface)};
  color: ${({ theme, $unlocked }) => ($unlocked ? theme.colors.onAccent : theme.colors.textMuted)};
  font-size: ${({ theme }) => theme.sizes.icon};
`;

const ItemBody = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xxs};
  min-width: 0;
`;

const ItemTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const ItemDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  margin-bottom: ${({ theme }) => theme.space.xxs};
`;

const ItemStatus = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

const Counter = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
`;
