'use client';

import { useFavoritesHydration } from '../hooks/useFavoritesHydration';

/** Renders nothing; mounts the favorites storage sync once per app. */
export function FavoritesHydrator() {
  useFavoritesHydration();
  return null;
}
