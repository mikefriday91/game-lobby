import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { Provider } from 'react-redux';
import { AppThemeProvider } from '@/shared/theme/AppThemeProvider';
import { makeStore, type AppStore, type RootState } from '@/store/store';

interface ProviderOptions {
  preloadedState?: Partial<RootState>;
  store?: AppStore;
}

export function createWrapper({
  preloadedState,
  store = makeStore(preloadedState),
}: ProviderOptions = {}) {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <Provider store={store}>
        <AppThemeProvider>{children}</AppThemeProvider>
      </Provider>
    );
  }
  return { store, Wrapper };
}

export function renderWithProviders(
  ui: ReactElement,
  options: ProviderOptions & Omit<RenderOptions, 'wrapper'> = {},
) {
  const { preloadedState, store: providedStore, ...renderOptions } = options;
  const { store, Wrapper } = createWrapper({ preloadedState, store: providedStore });
  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
