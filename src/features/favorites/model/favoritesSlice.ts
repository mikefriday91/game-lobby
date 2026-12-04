import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface FavoritesState {
  /** Most recently added first. */
  ids: string[];
  /**
   * False until localStorage has been read on the client. The server and the
   * first client render cannot know the user's favorites, so the UI waits for
   * this flag instead of flashing an empty state.
   */
  hydrated: boolean;
}

export const initialFavoritesState: FavoritesState = {
  ids: [],
  hydrated: false,
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: initialFavoritesState,
  reducers: {
    favoriteToggled(state, action: PayloadAction<string>) {
      const id = action.payload;
      const index = state.ids.indexOf(id);
      if (index === -1) state.ids.unshift(id);
      else state.ids.splice(index, 1);
    },
    favoritesHydrated(state, action: PayloadAction<readonly string[]>) {
      state.ids = [...new Set(action.payload)];
      state.hydrated = true;
    },
  },
});

export const { favoriteToggled, favoritesHydrated } = favoritesSlice.actions;
