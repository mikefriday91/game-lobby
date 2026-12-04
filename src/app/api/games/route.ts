import { NextResponse, type NextRequest } from 'next/server';
import type { GamesResponse } from '@/entities/game';
import { getAllGames } from '@/entities/game/server/repository';
import { ARTIFICIAL_LATENCY_MS } from './constants';

export const dynamic = 'force-dynamic';

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function GET(request: NextRequest) {
  await sleep(ARTIFICIAL_LATENCY_MS);

  // `?simulateError=1` lets reviewers see the error state without touching code.
  if (request.nextUrl.searchParams.get('simulateError') === '1') {
    return NextResponse.json({ message: 'Catalog is temporarily unavailable' }, { status: 503 });
  }

  const items = [...getAllGames()];
  const body: GamesResponse = { items, total: items.length };

  return NextResponse.json(body, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
