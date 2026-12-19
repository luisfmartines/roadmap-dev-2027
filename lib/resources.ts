/** Favicon do site do recurso, via serviço público do Google (64px). */
export function faviconUrl(url: string): string {
  const { hostname } = new URL(url);
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`;
}
