import { readStorage, writeStorage } from '../storage';

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

describe('storage', () => {
  beforeEach(() => window.localStorage.clear());

  it('round-trips JSON values that pass validation', () => {
    writeStorage('key', ['a', 'b']);
    expect(readStorage('key', isStringArray)).toEqual(['a', 'b']);
  });

  it('returns null for malformed JSON or values of the wrong shape', () => {
    window.localStorage.setItem('broken', '{not json');
    window.localStorage.setItem('wrong-shape', JSON.stringify({ a: 1 }));

    expect(readStorage('broken', isStringArray)).toBeNull();
    expect(readStorage('wrong-shape', isStringArray)).toBeNull();
    expect(readStorage('missing', isStringArray)).toBeNull();
  });

  it('swallows quota errors instead of crashing the app', () => {
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError');
    });

    expect(() => writeStorage('key', ['a'])).not.toThrow();
    setItem.mockRestore();
  });
});
