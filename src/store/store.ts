import {
  combineReducers,
  configureStore,
  createListenerMiddleware,
  type TypedStartListening,
} from '@reduxjs/toolkit';
import { gamesApi } from '@/features/catalog/api/gamesApi';
import { filtersSlice } from '@/features/catalog/model/filtersSlice';

const rootReducer = combineReducers({
  [gamesApi.reducerPath]: gamesApi.reducer,
  [filtersSlice.name]: filtersSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/**
 * A factory rather than a module-level singleton: on the server every request
 * must get its own store, otherwise state would leak between users.
 */
export function makeStore(preloadedState?: Partial<RootState>) {
  const listenerMiddleware = createListenerMiddleware();

  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(gamesApi.middleware),
  });

  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
export type AppStartListening = TypedStartListening<RootState, AppDispatch>;
