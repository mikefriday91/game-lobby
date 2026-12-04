import {
  combineReducers,
  configureStore,
  createListenerMiddleware,
  type TypedStartListening,
} from '@reduxjs/toolkit';
import { gamesApi } from '@/entities/game/api/gamesApi';
import { achievementsSlice } from '@/features/achievements/model/achievementsSlice';
import { registerAchievementListeners } from '@/features/achievements/model/listeners';
import { filtersSlice } from '@/features/catalog/model/filtersSlice';
import { favoritesSlice } from '@/features/favorites/model/favoritesSlice';
import { registerFavoritesPersistence } from '@/features/favorites/model/persistence';

const rootReducer = combineReducers({
  [gamesApi.reducerPath]: gamesApi.reducer,
  [filtersSlice.name]: filtersSlice.reducer,
  [favoritesSlice.name]: favoritesSlice.reducer,
  [achievementsSlice.name]: achievementsSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/**
 * A factory rather than a module-level singleton: on the server every request
 * must get its own store, otherwise state would leak between users.
 * The listener middleware is per store too, so side effects never cross stores.
 */
export function makeStore(preloadedState?: Partial<RootState>) {
  const listenerMiddleware = createListenerMiddleware();

  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(gamesApi.middleware),
  });

  const startListening = listenerMiddleware.startListening.withTypes<RootState, AppDispatch>();
  registerFavoritesPersistence(startListening);
  registerAchievementListeners(startListening);

  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
export type AppStartListening = TypedStartListening<RootState, AppDispatch>;
