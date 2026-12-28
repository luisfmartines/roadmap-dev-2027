import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { NextConfig } from 'next';

/**
 * Hosts das imagens de prévia em content/og-cache.json. Liberar só eles (e
 * não `**`) evita que o otimizador vire um proxy aberto para qualquer site.
 * Se o otimizador recusar uma imagem (host fora da lista, por exemplo, com
 * o cache atualizado depois de o servidor subir), o ResourceThumb tenta de
 * novo sem otimização, direto do host.
 */
function ogImageHosts(): string[] {
  try {
    const cache = JSON.parse(
      readFileSync(join(process.cwd(), 'content/og-cache.json'), 'utf8'),
    ) as Record<string, { image: string | null }>;
    const hosts = Object.values(cache).flatMap(({ image }) =>
      image ? [new URL(image).hostname] : [],
    );
    return [...new Set(hosts)].sort();
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [{ source: '/trimestres', destination: '/etapas', permanent: true }];
  },
  images: {
    remotePatterns: ogImageHosts().map((hostname) => ({
      protocol: 'https' as const,
      hostname,
      pathname: '/**',
    })),
  },
};

export default nextConfig;
