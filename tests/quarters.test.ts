// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { parts, quarters, site } from '@/lib/content';
import { emptyProgress, partsCount } from '@/lib/progress';
import { currentQuarter, firstTopicHref, quarterParts } from '@/lib/quarters';

const year = site.trimestres.ano;
const at = (month: number, y = year) => new Date(y, month - 1, 15);

describe('currentQuarter', () => {
  it('destaca o Q1 antes do ano do plano', () => {
    expect(currentQuarter(new Date(2026, 11, 19), year)).toBe('Q1');
    expect(currentQuarter(at(6, year - 3), year)).toBe('Q1');
  });

  it('segue o mês dentro do ano do plano', () => {
    expect([1, 2, 3].map((m) => currentQuarter(at(m), year))).toEqual([
      'Q1',
      'Q1',
      'Q1',
    ]);
    expect(currentQuarter(at(4), year)).toBe('Q2');
    expect(currentQuarter(at(6), year)).toBe('Q2');
    expect(currentQuarter(at(7), year)).toBe('Q3');
    expect(currentQuarter(at(9), year)).toBe('Q3');
    expect(currentQuarter(at(10), year)).toBe('Q4');
    expect(currentQuarter(new Date(year, 11, 31, 23, 59), year)).toBe('Q4');
  });

  it('não destaca nenhum depois do ano do plano', () => {
    expect(currentQuarter(new Date(year + 1, 0, 1), year)).toBeNull();
  });
});

describe('quarterParts', () => {
  it('devolve as partes do trimestre na ordem de partNumbers', () => {
    const q2 = quarters.find((q) => q.id === 'Q2')!;
    expect(quarterParts(q2, parts).map((p) => p.number)).toEqual(
      q2.partNumbers,
    );
  });

  it('leva só o necessário: link do primeiro tópico e ids dos tópicos', () => {
    const q1 = quarters.find((q) => q.id === 'Q1')!;
    const [first] = quarterParts(q1, parts);
    const part = parts.find((p) => p.number === first!.number)!;
    expect(first).toEqual({
      number: part.number,
      title: part.title,
      tone: part.tone,
      topics: part.topics.map(({ id }) => ({ id })),
      href: `/?topic=${part.topics[0]!.id}`,
    });
  });

  it('lança quando o trimestre cita uma parte que não existe', () => {
    const q1 = { ...quarters[0]!, partNumbers: ['99'] };
    expect(() => quarterParts(q1, parts)).toThrow('99');
  });
});

describe('partsCount', () => {
  it('soma tópicos e projetos das partes vinculadas', () => {
    const linked = parts.filter((p) => ['05', '06'].includes(p.number));
    const progress = emptyProgress();
    const total = linked.reduce((sum, p) => sum + p.topics.length + 1, 0);
    expect(partsCount(linked, progress)).toEqual({ done: 0, total });

    progress.topics[linked[0]!.topics[0]!.id] = true;
    progress.projects['06'] = true;
    // Marcas de outras partes não contam.
    progress.projects['00'] = true;
    expect(partsCount(linked, progress)).toEqual({ done: 2, total });
  });
});

describe('firstTopicHref', () => {
  it('aponta para o primeiro tópico da parte no roadmap', () => {
    const part = parts.find((p) => p.number === '02')!;
    expect(firstTopicHref(part)).toBe(`/?topic=${part.topics[0]!.id}`);
  });
});
