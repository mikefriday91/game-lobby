'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { selectFavoriteCount, selectFavoritesHydrated } from '@/features/favorites';
import { Container } from '@/shared/ui/Container';
import { ThemeToggle } from '@/shared/ui/ThemeToggle';
import { VisuallyHidden } from '@/shared/ui/VisuallyHidden';
import { useAppSelector } from '@/store/hooks';

export function AppHeader() {
  const pathname = usePathname();
  const favoritesHydrated = useAppSelector(selectFavoritesHydrated);
  const favoriteCount = useAppSelector(selectFavoriteCount);
  const showCount = favoritesHydrated && favoriteCount > 0;

  return (
    <Bar>
      <Inner>
        <Brand href="/">
          <BrandMark aria-hidden="true" />
          Game Lobby
        </Brand>
        <Nav aria-label="Main">
          <NavLink href="/" aria-current={pathname === '/' ? 'page' : undefined}>
            Lobby
          </NavLink>
          <NavLink href="/favorites" aria-current={pathname === '/favorites' ? 'page' : undefined}>
            Favorites
            {showCount ? (
              <>
                <Count aria-hidden="true">{favoriteCount}</Count>
                <VisuallyHidden>, {favoriteCount} saved</VisuallyHidden>
              </>
            ) : null}
          </NavLink>
        </Nav>
        <Actions>
          <ThemeToggle />
        </Actions>
      </Inner>
    </Bar>
  );
}

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndices.header};
  background: ${({ theme }) => theme.colors.bg};
  border-bottom: ${({ theme }) => theme.sizes.border} solid ${({ theme }) => theme.colors.border};
`;

const Inner = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm} ${({ theme }) => theme.space.lg};
  padding-block: ${({ theme }) => theme.space.sm};
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.heavy};
  letter-spacing: ${({ theme }) => theme.letterSpacings.tight};
  text-decoration: none;
  border-radius: ${({ theme }) => theme.radii.sm};
`;

/* A casino chip: dashed ring around a solid core. */
const BrandMark = styled.span`
  width: ${({ theme }) => theme.space.xl};
  height: ${({ theme }) => theme.space.xl};
  border-radius: ${({ theme }) => theme.radii.round};
  background: radial-gradient(circle, ${({ theme }) => theme.colors.accent} 0 38%, transparent 39%);
  border: ${({ theme }) => theme.space.xs} dashed ${({ theme }) => theme.colors.accent};
`;

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.space.xs};
  order: 3;
  width: 100%;

  ${({ theme }) => theme.media.md} {
    order: 0;
    width: auto;
    margin-inline-start: ${({ theme }) => theme.space.xl};
  }
`;

const NavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  min-height: ${({ theme }) => theme.sizes.touchTarget};
  padding: 0 ${({ theme }) => theme.space.md};
  border-radius: ${({ theme }) => theme.radii.pill};
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  &[aria-current='page'] {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Count = styled.span`
  display: inline-grid;
  place-items: center;
  min-width: ${({ theme }) => theme.space.xl};
  padding: 0 ${({ theme }) => theme.space.xs};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-variant-numeric: tabular-nums;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  margin-inline-start: auto;
`;
