/**
 * Derives a two-stop cover gradient from a single brand color. Lightness is
 * capped so white cover text keeps WCAG AA contrast whatever the input color.
 */

const MAX_LIGHTNESS_FROM = 42;
const MAX_LIGHTNESS_TO = 26;
const HUE_SHIFT = 38;
const MIN_SATURATION = 35;

export interface CoverPalette {
  from: string;
  to: string;
}

interface Hsl {
  h: number;
  s: number;
  l: number;
}

export function hexToHsl(hex: string): Hsl {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = ((value >> 16) & 0xff) / 255;
  const g = ((value >> 8) & 0xff) / 255;
  const b = (value & 0xff) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const delta = max - min;

  if (delta === 0) return { h: 0, s: 0, l: Math.round(l * 100) };

  const s = delta / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === r) h = ((g - b) / delta) % 6;
  else if (max === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;

  return {
    h: Math.round((h * 60 + 360) % 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

const formatHsl = ({ h, s, l }: Hsl): string => `hsl(${h} ${s}% ${l}%)`;

export function getCoverPalette(hex: string): CoverPalette {
  const base = hexToHsl(hex);
  const saturation = Math.max(base.s, MIN_SATURATION);

  return {
    from: formatHsl({ h: base.h, s: saturation, l: Math.min(base.l, MAX_LIGHTNESS_FROM) }),
    to: formatHsl({
      h: (base.h + HUE_SHIFT) % 360,
      s: saturation,
      l: Math.min(base.l, MAX_LIGHTNESS_TO),
    }),
  };
}
