/**
 * Endereço público do site, para canonical, Open Graph e sitemap. Na Vercel,
 * o domínio de produção vem sozinho; em outro lugar, defina
 * NEXT_PUBLIC_SITE_URL no build.
 */
export function siteUrl(): URL {
  const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, PORT } =
    process.env;
  if (NEXT_PUBLIC_SITE_URL) return new URL(NEXT_PUBLIC_SITE_URL);
  if (VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return new URL(`http://localhost:${PORT ?? 3000}`);
}
