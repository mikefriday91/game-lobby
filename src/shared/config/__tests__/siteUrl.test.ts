import { resolveSiteUrl } from '../siteUrl';

describe('resolveSiteUrl', () => {
  it('prefers an explicit NEXT_PUBLIC_SITE_URL', () => {
    const url = resolveSiteUrl({
      NEXT_PUBLIC_SITE_URL: 'https://lobby.example.com',
      VERCEL_PROJECT_PRODUCTION_URL: 'game-lobby.vercel.app',
    });
    expect(url.origin).toBe('https://lobby.example.com');
  });

  it('falls back to the Vercel production domain, then the deployment URL', () => {
    expect(
      resolveSiteUrl({
        VERCEL_PROJECT_PRODUCTION_URL: 'game-lobby.vercel.app',
        VERCEL_URL: 'game-lobby-abc123.vercel.app',
      }).origin,
    ).toBe('https://game-lobby.vercel.app');
    expect(resolveSiteUrl({ VERCEL_URL: 'game-lobby-abc123.vercel.app' }).origin).toBe(
      'https://game-lobby-abc123.vercel.app',
    );
  });

  it('uses localhost when nothing is configured', () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: '  ' }).origin).toBe('http://localhost:3000');
  });
});
