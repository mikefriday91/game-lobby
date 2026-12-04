'use client';

import type { ReactNode } from 'react';
import { StyledComponentsRegistry } from '@/shared/lib/StyledComponentsRegistry';
import { AppThemeProvider } from '@/shared/theme/AppThemeProvider';
import { FavoritesHydrator } from '@/features/favorites';
import { StoreProvider } from '@/store/StoreProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <AppThemeProvider>
        <StoreProvider>
          <FavoritesHydrator />
          {children}
        </StoreProvider>
      </AppThemeProvider>
    </StyledComponentsRegistry>
  );
}
