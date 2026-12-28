// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { parts, site } from './content';

describe('conteúdo publicado', () => {
  it('expõe o site', () => {
    expect(site.titulo).toBe('Roadmap Dev 2027');
  });

  it('tem todos os tópicos pedidos em cada parte', () => {
    expect(parts.map((part) => part.topics.length)).toEqual([
      8, 8, 8, 5, 13, 8, 8, 4, 6, 6, 6, 6, 5, 4, 4, 3,
    ]);
  });
});
