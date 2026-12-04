'use client';

import Link from 'next/link';
import { memo, type ComponentType } from 'react';
import styled from 'styled-components';
import { CATEGORY_LABELS, type Game } from '@/entities/game';
import { CoverTitle, GameCover } from '@/entities/game/ui/GameCover';
import { Badge } from '@/shared/ui/Badge';

export type GameCardAction = ComponentType<{ game: Game }>;

interface GameCardProps {
  game: Game;
  /**
   * Action rendered above the card link (e.g. a favorite toggle). Passed as a
   * component, not an element, so props stay referentially stable for memo.
   */
  Action?: GameCardAction;
}

/**
 * The whole card is clickable through a stretched link, while the action
 * button stays a separate tab stop — no interactive elements nested in <a>.
 */
export const GameCard = memo(function GameCard({ game, Action }: GameCardProps) {
  const titleId = `game-title-${game.id}`;

  return (
    <Card aria-labelledby={titleId}>
      <GameCover game={game}>
        <CoverTitle id={titleId}>
          <StretchedLink href={`/games/${game.id}`}>{game.title}</StretchedLink>
        </CoverTitle>
      </GameCover>
      <Body>
        <Provider>{game.provider}</Provider>
        <Meta>
          <Badge>{CATEGORY_LABELS[game.category]}</Badge>
          {game.isNew ? <Badge $tone="positive">New</Badge> : null}
        </Meta>
      </Body>
      {Action ? (
        <ActionSlot>
          <Action game={game} />
        </ActionSlot>
      ) : null}
    </Card>
  );
});

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: box-shadow ${({ theme }) => theme.motion.base} ${({ theme }) => theme.motion.easing};

  @media (hover: hover) {
    &:hover {
      box-shadow: ${({ theme }) => theme.shadows.raised};
    }
  }

  &:has(a:focus-visible) {
    outline: ${({ theme }) => theme.sizes.focusRing} solid ${({ theme }) => theme.colors.focus};
    outline-offset: ${({ theme }) => theme.space.xxs};
  }
`;

const Body = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xs};
  padding: ${({ theme }) => theme.space.md};
`;

const StretchedLink = styled(Link)`
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  /* The card draws the focus ring for the link. */
  &:focus-visible {
    outline: none;
  }
`;

const Provider = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xs};
`;

const ActionSlot = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.space.sm};
  right: ${({ theme }) => theme.space.sm};
  z-index: 1;
`;
