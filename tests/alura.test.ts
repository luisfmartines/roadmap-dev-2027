// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { coursesByPart, resourcesByUrl } from '@/lib/alura';
import { aluraCourses, freeResources, parts, site } from '@/lib/content';

describe('coursesByPart', () => {
  it('devolve as 14 partes em ordem, com os cursos de cada uma', () => {
    const groups = coursesByPart(parts, aluraCourses);
    expect(groups.map((g) => g.part.number)).toEqual(
      parts.map((part) => part.number),
    );
    expect(groups.flatMap((g) => g.courses)).toHaveLength(aluraCourses.length);
    for (const { part, courses } of groups) {
      expect(courses.every((c) => c.partNumber === part.number)).toBe(true);
    }
  });

  it('mantém partes sem curso, com lista vazia', () => {
    const groups = coursesByPart(parts, []);
    expect(groups).toHaveLength(parts.length);
    expect(groups.every((g) => g.courses.length === 0)).toBe(true);
  });
});

describe('resourcesByUrl', () => {
  it('acha os complementos gratuitos nas partes, na ordem pedida', () => {
    expect(freeResources.map((r) => r.url)).toEqual(
      site.alura.complementos.urls,
    );
    expect(freeResources).toHaveLength(7);
  });

  it('lança quando a URL não existe em parts', () => {
    expect(() => resourcesByUrl(parts, ['https://nao-existe.dev'])).toThrow(
      'https://nao-existe.dev',
    );
  });
});
