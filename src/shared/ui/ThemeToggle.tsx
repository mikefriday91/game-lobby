'use client';

import { useColorMode } from '@/shared/theme/colorMode';
import { IconButton } from './Button';
import { MoonIcon, SunIcon } from './icons';

export function ThemeToggle() {
  const { mode, toggle } = useColorMode();
  const isDark = mode === 'dark';

  return (
    <IconButton
      $variant="ghost"
      onClick={toggle}
      aria-label="Dark theme"
      aria-pressed={mode === null ? undefined : isDark}
    >
      {isDark ? <MoonIcon /> : <SunIcon />}
    </IconButton>
  );
}
