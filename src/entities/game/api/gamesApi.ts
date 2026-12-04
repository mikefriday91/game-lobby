import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { createSelector } from '@reduxjs/toolkit';
import type { Game, GamesResponse } from '../model/types';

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

const EMPTY_GAMES: readonly Game[] = [];
const selectGamesResult = gamesApi.endpoints.getGames.select();

/** All loaded games, or a stable empty array while loading. */
export const selectAllGames = createSelector(
  [selectGamesResult],
  (result): readonly Game[] => result.data?.items ?? EMPTY_GAMES,
);
