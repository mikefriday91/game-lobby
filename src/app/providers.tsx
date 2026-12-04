'use client';

import type { ReactNode } from 'react';
import { StyledComponentsRegistry } from '@/shared/lib/StyledComponentsRegistry';
import { AppThemeProvider } from '@/shared/theme/AppThemeProvider';
import { StoreProvider } from '@/store/StoreProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <AppThemeProvider>
        <StoreProvider>{children}</StoreProvider>
      </AppThemeProvider>
    </StyledComponentsRegistry>
  );
}
