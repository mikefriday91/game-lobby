import { getCoverPalette, hexToHsl } from '../coverPalette';

const lightnessOf = (hsl: string): number => Number(/(\d+)%\)$/.exec(hsl)?.[1]);

describe('coverPalette', () => {
  it('converts hex to HSL', () => {
    expect(hexToHsl('#FF0000')).toEqual({ h: 0, s: 100, l: 50 });
    expect(hexToHsl('#808080')).toEqual({ h: 0, s: 0, l: 50 });
  });

  it('caps lightness so white cover text stays readable on light inputs', () => {
    const palette = getCoverPalette('#F3E9A0');
    expect(lightnessOf(palette.from)).toBeLessThanOrEqual(42);
    expect(lightnessOf(palette.to)).toBeLessThanOrEqual(26);
  });
});
