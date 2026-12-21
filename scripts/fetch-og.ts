/**
 * Busca a imagem de prévia (og:image / twitter:image) de cada recurso de
 * content/parts.ts e grava em content/og-cache.json.
 *
 *   npx tsx scripts/fetch-og.ts           só o que falta ou tem mais de 30 dias
 *   npx tsx scripts/fetch-og.ts --force   refaz tudo
 *
 * Nunca derruba o build: erro de rede vira aviso no console e `image: null`.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parts } from '../content/parts';
import {
  extractOgImage,
  needsFetch,
  resourceUrls,
  youtubeId,
  youtubeThumbnail,
} from '../lib/og';
import { ogCacheSchema, type OgCache } from '../lib/schema';

const CACHE_FILE = fileURLToPath(
  new URL('../content/og-cache.json', import.meta.url),
);
const TIMEOUT_MS = 5000;
const CONCURRENCY = 8;
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';

async function readCache(): Promise<OgCache> {
  try {
    const raw: unknown = JSON.parse(await readFile(CACHE_FILE, 'utf8'));
    const parsed = ogCacheSchema.safeParse(raw);
    if (parsed.success) return parsed.data;
    console.warn('[og] cache inválido, recomeçando do zero');
  } catch {
    // Primeira execução: arquivo ainda não existe.
  }
  return {};
}

async function fetchImage(url: string): Promise<string | null> {
  const id = youtubeId(url);
  if (id) return youtubeThumbnail(id);

  const res = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      'user-agent': USER_AGENT,
      accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get('content-type') ?? '';
  if (!type.includes('html')) return null;
  // Relativas resolvem contra a URL final, depois dos redirecionamentos.
  return extractOgImage(await res.text(), res.url || url);
}

async function main() {
  const force = process.argv.includes('--force');
  const now = Date.now();
  const cache = await readCache();
  const urls = resourceUrls(parts);
  const pending = urls.filter((url) => force || needsFetch(cache[url], now));

  console.log(
    `[og] ${urls.length} recursos, ${pending.length} para buscar${force ? ' (--force)' : ''}`,
  );

  let next = 0;
  let failures = 0;
  async function worker() {
    while (next < pending.length) {
      const url = pending[next++]!;
      let image: string | null = null;
      try {
        image = await fetchImage(url);
      } catch (error) {
        failures++;
        const reason = error instanceof Error ? error.message : String(error);
        console.warn(`[og] aviso: ${url} → ${reason}`);
      }
      cache[url] = { image, fetchedAt: new Date().toISOString() };
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  // Só o que ainda está no conteúdo, em ordem alfabética (diff estável).
  const output: OgCache = {};
  for (const url of [...urls].sort()) {
    const entry = cache[url];
    if (entry) output[url] = entry;
  }
  await writeFile(CACHE_FILE, `${JSON.stringify(output, null, 2)}\n`);

  const withImage = Object.values(output).filter((e) => e.image).length;
  console.log(
    `[og] gravado: ${withImage}/${urls.length} com imagem, ${failures} falha(s) de rede`,
  );
}

main().catch((error: unknown) => {
  // Último recurso: o build segue mesmo se algo inesperado quebrar aqui.
  console.warn(
    '[og] aviso: falha inesperada, cache mantido como estava',
    error,
  );
});
