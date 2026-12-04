'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import { Badge } from '@/shared/ui/Badge';
import { ProgressBar } from '@/shared/ui/ProgressBar';
import { formatReleaseDate } from '../lib/formatReleaseDate';
import { CATEGORY_LABELS, type Game } from '../model/types';
import { CoverTitle, GameCover } from './GameCover';

interface GameDetailsProps {
  game: Game;
  /** Feature-provided controls, e.g. the favorite toggle. */
  actions?: ReactNode;
}

export function GameDetails({ game, actions }: GameDetailsProps) {
  return (
    <Layout>
      <CoverFrame>
        <GameCover game={game} size="hero">
          <CoverTitle as="h1" $size="hero">
            {game.title}
          </CoverTitle>
          <Studio>{game.provider}</Studio>
        </GameCover>
      </CoverFrame>

      <Info>
        <Badges>
          <Badge $tone="accent">{CATEGORY_LABELS[game.category]}</Badge>
          {game.isNew ? <Badge $tone="positive">New</Badge> : null}
        </Badges>

        <Description>{game.description}</Description>

        {actions ? <Actions>{actions}</Actions> : null}

        <Facts>
          <Fact>
            <dt>Studio</dt>
            <dd>{game.provider}</dd>
          </Fact>
          <Fact>
            <dt>Released</dt>
            <dd>
              <time dateTime={game.releasedAt}>{formatReleaseDate(game.releasedAt)}</time>
            </dd>
          </Fact>
          <Fact>
            <dt>Popularity</dt>
            <dd>
              <Popularity>
                <ProgressBar
                  size="sm"
                  label="Popularity"
                  value={game.popularity}
                  max={100}
                  valueText={`${game.popularity} out of 100`}
                />
                <span aria-hidden="true">{game.popularity}</span>
              </Popularity>
            </dd>
          </Fact>
          <Fact>
            <dt>Tags</dt>
            <dd>
              <Tags>
                {game.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag.replace(/-/g, ' ')}</Badge>
                  </li>
                ))}
              </Tags>
            </dd>
          </Fact>
        </Facts>
      </Info>
    </Layout>
  );
}

const Layout = styled.article`
  display: grid;
  gap: ${({ theme }) => theme.space.xl};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: ${({ theme }) => theme.space.xxxl};
    align-items: start;
  }
`;

const CoverFrame = styled.div`
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.xl};
  box-shadow: ${({ theme }) => theme.shadows.raised};
`;

const Studio = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  opacity: 0.9;
`;

const Info = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xl};
`;

const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xs};
`;

const Description = styled.p`
  max-width: ${({ theme }) => theme.sizes.proseMax};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.sm};
`;

const Facts = styled.dl`
  display: grid;
  border-top: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};
`;

const Fact = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: ${({ theme }) => theme.space.md};
  align-items: center;
  padding-block: ${({ theme }) => theme.space.md};
  border-bottom: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};

  dt {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.fontSizes.sm};
  }

  dd {
    margin: 0;
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`;

const Popularity = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
  font-variant-numeric: tabular-nums;
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xs};
  padding: 0;
  list-style: none;
`;
