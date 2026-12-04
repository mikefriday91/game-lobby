import { act, renderHook } from '@testing-library/react';
import { createWrapper } from '@/test/render';
import { filtersReset } from '../../model/filtersSlice';
import { SEARCH_DEBOUNCE_MS, useDebouncedSearch } from '../useDebouncedSearch';

describe('useDebouncedSearch', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const setup = () => {
    const { store, Wrapper } = createWrapper();
    const hook = renderHook(() => useDebouncedSearch(), { wrapper: Wrapper });
    return { store, hook };
  };

  it('updates the input immediately but commits to the store only after typing pauses', () => {
    const { store, hook } = setup();

    act(() => hook.result.current.setValue('ne'));
    act(() => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1));
    act(() => hook.result.current.setValue('neon'));
    act(() => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1));

    expect(hook.result.current.value).toBe('neon');
    expect(store.getState().filters.query).toBe('');

    act(() => jest.advanceTimersByTime(1));
    expect(store.getState().filters.query).toBe('neon');
  });

  it('keeps a trailing space the user is still typing', () => {
    const { hook } = setup();

    act(() => hook.result.current.setValue('neon '));
    act(() => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS));

    expect(hook.result.current.value).toBe('neon ');
  });

  it('follows external resets and clears immediately without waiting for the debounce', () => {
    const { store, hook } = setup();

    act(() => hook.result.current.setValue('koi'));
    act(() => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    act(() => {
      store.dispatch(filtersReset());
    });
    expect(hook.result.current.value).toBe('');

    act(() => hook.result.current.setValue('wheel'));
    act(() => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    act(() => hook.result.current.clear());
    expect(store.getState().filters.query).toBe('');
    expect(hook.result.current.value).toBe('');
  });
});
