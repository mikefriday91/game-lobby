/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server';
import type { GamesResponse } from '@/entities/game';
import { ARTIFICIAL_LATENCY_MS } from '../constants';
import { GET } from '../route';

const request = (query = '') => new NextRequest(`http://localhost/api/games${query}`);

describe('GET /api/games', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('responds with the full catalog only after the artificial latency', async () => {
    let settled = false;
    const pending = GET(request()).then((response) => {
      settled = true;
      return response;
    });

    await jest.advanceTimersByTimeAsync(ARTIFICIAL_LATENCY_MS - 1);
    expect(settled).toBe(false);

    await jest.advanceTimersByTimeAsync(1);
    const response = await pending;
    const body = (await response.json()) as GamesResponse;

    expect(response.status).toBe(200);
    expect(body.total).toBe(60);
    expect(body.items).toHaveLength(60);
  });

  it('can simulate an outage for demoing the error state', async () => {
    const pending = GET(request('?simulateError=1'));
    await jest.advanceTimersByTimeAsync(ARTIFICIAL_LATENCY_MS);

    expect((await pending).status).toBe(503);
  });
});
