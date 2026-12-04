'use client';

import { createGlobalStyle } from 'styled-components';
import { cssVarName } from './theme';
import { modeTokens, type ColorMode } from './tokens';

const declarationsFor = (mode: ColorMode): string => {
  const { colors, shadows } = modeTokens[mode];
  const colorVars = Object.entries(colors).map(
    ([key, value]) => `${cssVarName('color', key)}: ${value};`,
  );
  const shadowVars = Object.entries(shadows).map(
    ([key, value]) => `${cssVarName('shadow', key)}: ${value};`,
  );
  return [...colorVars, ...shadowVars, `color-scheme: ${mode};`].join('\n');
};

const lightDeclarations = declarationsFor('light');
const darkDeclarations = declarationsFor('dark');

export const GlobalStyle = createGlobalStyle`
  :root,
  :root[data-theme='light'] {
    ${lightDeclarations}
  }

  :root[data-theme='dark'] {
    ${darkDeclarations}
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html {
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
    /* Keeps focused or scrolled-to elements clear of the sticky header. */
    scroll-padding-top: ${({ theme }) => theme.sizes.headerOffset};

    ${({ theme }) => theme.media.md} {
      scroll-padding-top: ${({ theme }) => theme.sizes.headerOffsetDesktop};
    }
  }

  body {
    min-height: 100dvh;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: ${({ theme }) => theme.lineHeights.normal};
    -webkit-font-smoothing: antialiased;
    transition: background-color ${({ theme }) => theme.motion.base} ${({ theme }) => theme.motion.easing};
  }

  h1, h2, h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    line-height: ${({ theme }) => theme.lineHeights.snug};
    letter-spacing: ${({ theme }) => theme.letterSpacings.tight};
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  a {
    color: inherit;
  }

  button,
  input,
  select {
    font: inherit;
    color: inherit;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  :focus-visible {
    outline: ${({ theme }) => theme.sizes.focusRing} solid ${({ theme }) => theme.colors.focus};
    outline-offset: ${({ theme }) => theme.space.xxs};
  }

  [tabindex='-1']:focus {
    outline: none;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
