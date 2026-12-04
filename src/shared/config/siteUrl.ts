const LOCAL_SITE_URL = 'http://localhost:3000';

type SiteEnv = Readonly<Record<string, string | undefined>>;

/**
 * Absolute origin used for canonical links and Open Graph URLs.
 *
 * An explicit `NEXT_PUBLIC_SITE_URL` wins (custom domains). On Vercel the
 * production domain is used, so previews also point search engines at
 * production; the deployment URL covers projects without one. Vercel exposes
 * both without a protocol.
 */
export function resolveSiteUrl(env: SiteEnv = process.env): URL {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(explicit);

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || env.VERCEL_URL?.trim();
  if (vercelHost) return new URL(`https://${vercelHost}`);

  return new URL(LOCAL_SITE_URL);
}
