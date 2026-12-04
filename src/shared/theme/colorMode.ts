'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { readStorage, writeStorage } from '@/shared/lib/storage';
import { COLOR_MODE_STORAGE_KEY } from './colorModeScript';
import type { ColorMode } from './tokens';

const listeners = new Set<() => void>();

const isColorMode = (value: unknown): value is ColorMode => value === 'light' || value === 'dark';

function getColorMode(): ColorMode {
  const fromAttribute = document.documentElement.dataset.theme;
  if (isColorMode(fromAttribute)) return fromAttribute;
  return readStorage(COLOR_MODE_STORAGE_KEY, isColorMode) ?? 'light';
}

function setColorMode(mode: ColorMode): void {
  document.documentElement.dataset.theme = mode;
  writeStorage(COLOR_MODE_STORAGE_KEY, mode);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** `mode` is `null` during SSR and hydration: the server cannot know the user's choice. */
export function useColorMode(): { mode: ColorMode | null; toggle: () => void } {
  const mode = useSyncExternalStore(subscribe, getColorMode, () => null);
  const toggle = useCallback(() => setColorMode(getColorMode() === 'dark' ? 'light' : 'dark'), []);
  return { mode, toggle };
}
