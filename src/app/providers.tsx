'use client';

import type { ReactNode } from 'react';
import { StyledComponentsRegistry } from '@/shared/lib/StyledComponentsRegistry';
import { AppThemeProvider } from '@/shared/theme/AppThemeProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <AppThemeProvider>{children}</AppThemeProvider>
    </StyledComponentsRegistry>
  );
}
