// @vitest-environment node
import { describe, expect, it } from 'vitest';
import rawOgCache from '@/content/og-cache.json';
import { parts as rawParts } from '@/content/parts';
import { parts } from '@/lib/content';
import {
  extractOgImage,
  needsFetch,
  OG_MAX_AGE_MS,
  resourceUrls,
  youtubeId,
} from '@/lib/og';
import { ogCacheSchema, resourceSchema } from '@/lib/schema';

const page = 'https://exemplo.com/docs/intro';

describe('content/og-cache.json', () => {
  it('é válido no schema', () => {
    const result = ogCacheSchema.safeParse(rawOgCache);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  it('cobre todos os recursos (se falhar, rode npm run og)', () => {
    const cached = new Set(Object.keys(rawOgCache));
    expect(resourceUrls(rawParts).filter((url) => !cached.has(url))).toEqual(
      [],
    );
  });

  it('entrega a imagem do cache em cada recurso', () => {
    const cache = ogCacheSchema.parse(rawOgCache);
    for (const part of parts) {
      for (const resource of [
        ...part.resources,
        ...part.topics.flatMap((topic) => topic.resources),
      ]) {
        expect(resource).toHaveProperty(
          'image',
          cache[resource.url]?.image ?? null,
        );
      }
    }
  });
});

it('nenhum recurso fica sem URL https válida', () => {
  const resources = rawParts.flatMap((part) => [
    ...part.resources,
    ...part.topics.flatMap((topic) => topic.resources),
  ]);
  expect(resources.length).toBeGreaterThan(0);
  expect(
    resources.filter((r) => !resourceSchema.shape.url.safeParse(r.url).success),
  ).toEqual([]);
});

describe('youtubeId', () => {
  it.each([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10',
    'https://youtu.be/dQw4w9WgXcQ?si=abc',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://m.youtube.com/shorts/dQw4w9WgXcQ',
  ])('extrai o id de %s', (url) => {
    expect(youtubeId(url)).toBe('dQw4w9WgXcQ');
  });

  it.each([
    'https://www.youtube.com/playlist?list=PL123',
    'https://exemplo.com/watch?v=dQw4w9WgXcQ',
  ])('devolve null para %s', (url) => {
    expect(youtubeId(url)).toBeNull();
  });
});

describe('extractOgImage', () => {
  it('prefere og:image, resolve URL relativa e decodifica entidades', () => {
    const html = `<meta name="twitter:image" content="/t.png">
      <meta content='/og.png?a=1&amp;b=2' property='og:image'/>`;
    expect(extractOgImage(html, page)).toBe(
      'https://exemplo.com/og.png?a=1&b=2',
    );
  });

  it('usa twitter:image na falta de og:image', () => {
    expect(
      extractOgImage('<meta name="twitter:image" content="t.png">', page),
    ).toBe('https://exemplo.com/docs/t.png');
  });

  it('troca http por https e descarta outros protocolos', () => {
    const meta = (src: string) => `<meta property="og:image" content="${src}">`;
    expect(extractOgImage(meta('http://cdn.com/a.png'), page)).toBe(
      'https://cdn.com/a.png',
    );
    expect(extractOgImage(meta('data:image/png;base64,AA'), page)).toBeNull();
    expect(extractOgImage('<p>sem meta</p>', page)).toBeNull();
  });
});

it('needsFetch: refaz o que falta ou passou de 30 dias', () => {
  const now = Date.parse('2027-01-31T00:00:00.000Z');
  const entry = (age: number) => ({
    image: null,
    fetchedAt: new Date(now - age).toISOString(),
  });
  expect(needsFetch(undefined, now)).toBe(true);
  expect(needsFetch(entry(OG_MAX_AGE_MS + 1), now)).toBe(true);
  expect(needsFetch(entry(OG_MAX_AGE_MS - 1), now)).toBe(false);
});
