import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import { resolveSiteUrl } from '@/shared/config/siteUrl';
import { colorModeScript } from '@/shared/theme/colorModeScript';
import { modeTokens } from '@/shared/theme/tokens';
import { AppHeader } from './_components/AppHeader';
import { MAIN_CONTENT_ID, SkipLink } from './_components/SkipLink';
import { Providers } from './providers';

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: {
    default: 'Game Lobby',
    template: '%s · Game Lobby',
  },
  description: 'Browse, filter and favorite games from independent studios.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: modeTokens.light.colors.bg },
    { media: '(prefers-color-scheme: dark)', color: modeTokens.dark.colors.bg },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
      </head>
      <body>
        <Providers>
          <SkipLink>Skip to content</SkipLink>
          <AppHeader />
          <main id={MAIN_CONTENT_ID} tabIndex={-1}>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
