import { ImageResponse } from 'next/og';
import { CATEGORY_LABELS } from '@/entities/game';
import { getCoverPalette } from '@/entities/game/lib/coverPalette';
import { getAllGames, getGameById } from '@/entities/game/server/repository';
import { modeTokens } from '@/shared/theme/tokens';

export const alt = 'Game cover';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllGames().map((game) => ({ id: game.id }));
}

/**
 * Social preview built from the same palette as the on-site cover.
 * Satori (behind ImageResponse) takes inline styles only, so the values
 * below are image-canvas measurements, not UI tokens.
 */
export default async function OpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = getGameById(id);
  const palette = getCoverPalette(game?.coverColor ?? modeTokens.dark.colors.surface);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 72,
        color: modeTokens.dark.colors.coverText,
        background: `linear-gradient(160deg, ${palette.from}, ${palette.to})`,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ fontSize: 32, opacity: 0.85 }}>
        {game ? `${CATEGORY_LABELS[game.category]} game by ${game.provider}` : 'Game Lobby'}
      </div>
      <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
        {game?.title ?? 'Game not found'}
      </div>
    </div>,
    size,
  );
}
