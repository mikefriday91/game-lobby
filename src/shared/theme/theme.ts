import {
  breakpoints,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  modeTokens,
  motion,
  radii,
  sizes,
  space,
  zIndices,
} from './tokens';

type VarRefs<T> = { readonly [K in keyof T]: string };

const toKebabCase = (value: string): string =>
  value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const cssVarName = (prefix: string, key: string): string =>
  `--${prefix}-${toKebabCase(key)}`;

const toVarRefs = <T extends Record<string, string>>(prefix: string, tokens: T): VarRefs<T> =>
  Object.fromEntries(
    Object.keys(tokens).map((key) => [key, `var(${cssVarName(prefix, key)})`]),
  ) as VarRefs<T>;

type Breakpoint = keyof typeof breakpoints;

const media = Object.fromEntries(
  Object.entries(breakpoints).map(([name, px]) => [name, `@media (min-width: ${px}px)`]),
) as Record<Breakpoint, string>;

/**
 * The object passed to styled-components' ThemeProvider. Color and shadow
 * entries resolve to CSS variables, so one theme object serves both modes.
 */
export const theme = {
  colors: toVarRefs('color', modeTokens.light.colors),
  shadows: toVarRefs('shadow', modeTokens.light.shadows),
  fonts: {
    display: 'var(--font-display), ui-sans-serif, system-ui, sans-serif',
    body: 'var(--font-body), ui-sans-serif, system-ui, sans-serif',
  },
  space,
  radii,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacings,
  breakpoints,
  media,
  sizes,
  zIndices,
  motion,
} as const;

export type AppTheme = typeof theme;
