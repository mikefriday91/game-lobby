import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { GamesResponse } from '@/entities/game';

export const gamesApi = createApi({
  reducerPath: 'gamesApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (build) => ({
    getGames: build.query<GamesResponse, void>({
      query: () => 'games',
    }),
  }),
});

export const { useGetGamesQuery } = gamesApi;
