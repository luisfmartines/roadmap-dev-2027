import type { OgCache, Part } from './schema';

/** Prazo de validade de uma entrada do content/og-cache.json. */
export const OG_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

/** URLs únicas de todos os recursos (da parte e dos tópicos), em ordem. */
export function resourceUrls(parts: Pick<Part, 'resources' | 'topics'>[]) {
  const urls = parts.flatMap((part) => [
    ...part.resources.map((resource) => resource.url),
    ...part.topics.flatMap((topic) => topic.resources.map((r) => r.url)),
  ]);
  return [...new Set(urls)];
}

/** Id do vídeo em links do YouTube (watch, youtu.be, embed, shorts, live). */
export function youtubeId(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^(www|m)\./, '');
  const valid = (id: string | null | undefined) =>
    id && /^[\w-]{11}$/.test(id) ? id : null;

  if (host === 'youtu.be') return valid(parsed.pathname.split('/')[1]);
  if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return null;
  if (parsed.pathname === '/watch') return valid(parsed.searchParams.get('v'));
  const [, kind, id] = parsed.pathname.split('/');
  return kind && ['embed', 'shorts', 'live'].includes(kind) ? valid(id) : null;
}

export function youtubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
};

function decodeEntities(value: string): string {
  return value.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code: string) => {
    if (code[0] === '#') {
      const n =
        code[1]?.toLowerCase() === 'x'
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
      return Number.isNaN(n) ? match : String.fromCodePoint(n);
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** Atributos de uma tag HTML: nome em minúsculas → valor decodificado. */
function attributes(tag: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  for (const m of tag.matchAll(re)) {
    const name = m[1];
    if (name)
      attrs[name.toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return attrs;
}

// Em ordem de preferência: og:image vence twitter:image.
const IMAGE_KEYS = [
  'og:image:secure_url',
  'og:image:url',
  'og:image',
  'twitter:image',
  'twitter:image:src',
];

/**
 * Imagem de prévia declarada no HTML (og:image, senão twitter:image),
 * resolvida contra `pageUrl`. Só devolve https: http vira https, e data:,
 * javascript: e afins são descartados.
 */
export function extractOgImage(html: string, pageUrl: string): string | null {
  const found = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = attributes(tag);
    const key = (attrs.property ?? attrs.name ?? '').toLowerCase();
    const content = attrs.content?.trim();
    if (content && IMAGE_KEYS.includes(key) && !found.has(key)) {
      found.set(key, content);
    }
  }
  for (const key of IMAGE_KEYS) {
    const raw = found.get(key);
    if (!raw) continue;
    try {
      const resolved = new URL(raw, pageUrl);
      if (resolved.protocol === 'http:') resolved.protocol = 'https:';
      if (resolved.protocol === 'https:') return resolved.href;
    } catch {
      // URL malformada: tenta a próxima chave.
    }
  }
  return null;
}

/** Entrada ausente ou buscada há mais de 30 dias. */
export function needsFetch(
  entry: OgCache[string] | undefined,
  now: number,
): boolean {
  if (!entry) return true;
  const fetchedAt = Date.parse(entry.fetchedAt);
  return Number.isNaN(fetchedAt) || now - fetchedAt > OG_MAX_AGE_MS;
}

type WithResources = Pick<Part, 'resources' | 'topics'>;

/**
 * Junta a cada recurso a imagem de prévia do cache (`image`, null quando não
 * há). Roda no servidor, em lib/content.ts: o JSON inteiro não vai para o
 * bundle do cliente, só a imagem de cada recurso, nas props.
 */
export function withOgImages<P extends WithResources>(
  parts: P[],
  cache: OgCache,
): P[] {
  const add = <R extends { url: string }>(resource: R) =>
    Object.assign({}, resource, { image: cache[resource.url]?.image ?? null });
  return parts.map((part) =>
    Object.assign({}, part, {
      resources: part.resources.map(add),
      topics: part.topics.map((topic) =>
        Object.assign({}, topic, { resources: topic.resources.map(add) }),
      ),
    }),
  );
}
