import { describe, expect, it } from 'vitest';
import { faviconUrl } from '@/lib/resources';
import { topicHref } from '@/lib/useUrlTopic';

describe('topicHref', () => {
  const at = (search: string, hash = '') => ({ pathname: '/', search, hash });

  it('grava o tópico preservando outros parâmetros e o hash', () => {
    expect(topicHref(at('?a=1', '#x'), '02-nestjs')).toBe(
      '/?a=1&topic=02-nestjs#x',
    );
    expect(topicHref(at('?topic=01-http'), '02-nestjs')).toBe(
      '/?topic=02-nestjs',
    );
  });

  it('remove o parâmetro sem deixar "?" sobrando', () => {
    expect(topicHref(at('?topic=01-http'), null)).toBe('/');
    expect(topicHref(at('?a=1&topic=01-http'), null)).toBe('/?a=1');
  });
});

describe('faviconUrl', () => {
  it('usa só o host do recurso', () => {
    expect(faviconUrl('https://docs.nestjs.com/first-steps?x=1')).toBe(
      'https://www.google.com/s2/favicons?domain=docs.nestjs.com&sz=64',
    );
  });
});
