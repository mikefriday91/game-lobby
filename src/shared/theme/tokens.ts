/**
 * Design tokens.
 *
 * Mode-dependent tokens (colors, shadows) are emitted as CSS custom properties
 * so switching light/dark is a single attribute change on <html> — no React
 * re-render and no flash before hydration. Mode-independent tokens (spacing,
 * radii, type scale) are plain values.
 */

export type ColorMode = 'light' | 'dark';

const lightColors = {
  bg: '#EDF0F7',
  surface: '#FFFFFF',
  surfaceMuted: '#E1E6F0',
  border: '#C9D1E1',
  text: '#151C33',
  textMuted: '#4B5672',
  accent: '#875800',
  accentHover: '#6E4700',
  accentSoft: '#F5E2B5',
  onAccent: '#FFFFFF',
  positive: '#0B7166',
  positiveSoft: '#CDEEE9',
  danger: '#B42318',
  dangerSoft: '#FBE3E0',
  focus: '#2F5BEA',
  skeleton: '#DCE2EC',
  skeletonShine: '#F1F4F9',
  coverText: '#FFFFFF',
  coverShade: 'rgba(10, 14, 30, 0.45)',
} as const;

type ColorTokens = { readonly [K in keyof typeof lightColors]: string };

const darkColors: ColorTokens = {
  bg: '#111730',
  surface: '#1A2241',
  surfaceMuted: '#242D51',
  border: '#343F6B',
  text: '#EEF1FA',
  textMuted: '#A8B1CE',
  accent: '#F0BE55',
  accentHover: '#F6D085',
  accentSoft: '#3B3422',
  onAccent: '#1A1405',
  positive: '#4CC9B8',
  positiveSoft: '#16393B',
  danger: '#FF8F80',
  dangerSoft: '#40222A',
  focus: '#8FB0FF',
  skeleton: '#222B4C',
  skeletonShine: '#2E3862',
  coverText: '#FFFFFF',
  coverShade: 'rgba(5, 8, 20, 0.55)',
};

const lightShadows = {
  card: '0 1px 2px rgba(21, 28, 51, 0.06), 0 6px 18px rgba(21, 28, 51, 0.07)',
  raised: '0 2px 4px rgba(21, 28, 51, 0.08), 0 16px 40px rgba(21, 28, 51, 0.14)',
} as const;

type ShadowTokens = { readonly [K in keyof typeof lightShadows]: string };

const darkShadows: ShadowTokens = {
  card: '0 1px 2px rgba(0, 0, 0, 0.3), 0 6px 18px rgba(0, 0, 0, 0.25)',
  raised: '0 2px 4px rgba(0, 0, 0, 0.35), 0 16px 40px rgba(0, 0, 0, 0.45)',
};

export const modeTokens: Record<ColorMode, { colors: ColorTokens; shadows: ShadowTokens }> = {
  light: { colors: lightColors, shadows: lightShadows },
  dark: { colors: darkColors, shadows: darkShadows },
};

export const space = {
  none: '0',
  xxs: '2px',
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  xxl: '32px',
  xxxl: '48px',
  huge: '72px',
} as const;

export const radii = {
  sm: '6px',
  md: '10px',
  lg: '16px',
  xl: '22px',
  pill: '999px',
  round: '50%',
} as const;

export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  md: '1rem',
  lg: '1.125rem',
  xl: '1.375rem',
  xxl: '1.75rem',
  display: 'clamp(2rem, 1.45rem + 2.4vw, 3.5rem)',
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  heavy: 800,
} as const;

export const lineHeights = {
  tight: 1.05,
  snug: 1.25,
  normal: 1.5,
} as const;

export const letterSpacings = {
  tight: '-0.02em',
  normal: '0',
} as const;

export const breakpoints = {
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1440,
} as const;

export const sizes = {
  contentMax: '1600px',
  proseMax: '68ch',
  control: '40px',
  touchTarget: '44px',
  icon: '20px',
  focusRing: '3px',
  border: '1px',
  progressTrack: '8px',
  cardMinMobile: '136px',
  cardMinTablet: '180px',
  cardMinDesktop: '210px',
  sidebar: '340px',
  sidebarWide: '400px',
  selectMin: '180px',
  /** Sticky header height (it wraps onto two rows on small screens). */
  headerOffset: '128px',
  headerOffsetDesktop: '72px',
  cardIntrinsicHeight: '340px',
  coverAspect: '4 / 5',
  coverAspectHero: '16 / 10',
} as const;

export const zIndices = {
  header: 10,
  toast: 50,
} as const;

export const motion = {
  fast: '120ms',
  base: '200ms',
  slow: '360ms',
  shimmer: '1400ms',
  easing: 'cubic-bezier(0.2, 0, 0, 1)',
} as const;
