'use client';

import type { ReactNode } from 'react';
import { StyledComponentsRegistry } from '@/shared/lib/StyledComponentsRegistry';
import { AppThemeProvider } from '@/shared/theme/AppThemeProvider';
import { AchievementsHydrator, AchievementToast } from '@/features/achievements';
import { FavoritesHydrator } from '@/features/favorites';
import { StoreProvider } from '@/store/StoreProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <AppThemeProvider>
        <StoreProvider>
          <FavoritesHydrator />
          <AchievementsHydrator />
          {children}
          <AchievementToast />
        </StoreProvider>
      </AppThemeProvider>
    </StyledComponentsRegistry>
  );
}
