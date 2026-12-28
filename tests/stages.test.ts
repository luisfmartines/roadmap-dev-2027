// @vitest-environment node
import { describe, expect, it } from 'vitest';
import nextConfig from '@/next.config';
import { continuousStage, parts, stages } from '@/lib/content';
import { emptyProgress, firstPendingStage, partsCount } from '@/lib/progress';
import { firstTopicHref, stageParts } from '@/lib/stages';

const items = stages.map((stage) => ({
  stage,
  parts: stageParts(stage.partNumbers, parts),
}));

/** Progresso com todos os tópicos e projetos das partes citadas. */
function finished(numbers: string[]) {
  const progress = emptyProgress();
  for (const part of parts.filter((p) => numbers.includes(p.number))) {
    progress.projects[part.number] = true;
    for (const topic of part.topics) progress.topics[topic.id] = true;
  }
  return progress;
}

describe('firstPendingStage', () => {
  it('sem nada feito, é a etapa 1', () => {
    expect(firstPendingStage(items, emptyProgress())?.stage.number).toBe(1);
  });

  it('só passa adiante quando a etapa inteira está feita, com os projetos', () => {
    const progress = finished(['00', '01', '02', '03']);
    expect(firstPendingStage(items, progress)?.stage.number).toBe(2);
    delete progress.projects['03'];
    expect(firstPendingStage(items, progress)?.stage.number).toBe(1);
  });

  it('volta à primeira pendente mesmo com etapas seguintes feitas', () => {
    const progress = finished(['00', '01', '02', '03', '07', '08']);
    expect(firstPendingStage(items, progress)?.stage.number).toBe(2);
  });

  it('com as quatro etapas feitas, nenhuma: a faixa contínua não conta', () => {
    const progress = finished(stages.flatMap((s) => s.partNumbers));
    expect(firstPendingStage(items, progress)).toBeNull();
  });
});

describe('stageParts', () => {
  it('devolve as partes na ordem pedida, também para a faixa contínua', () => {
    for (const { partNumbers } of [...stages, continuousStage]) {
      expect(stageParts(partNumbers, parts).map((p) => p.number)).toEqual(
        partNumbers,
      );
    }
  });

  it('leva só o necessário: link do primeiro tópico e ids dos tópicos', () => {
    const part = parts[0]!;
    expect(stageParts([part.number], parts)).toEqual([
      {
        number: part.number,
        title: part.title,
        tone: part.tone,
        topics: part.topics.map(({ id }) => ({ id })),
        href: `/?topic=${part.topics[0]!.id}`,
      },
    ]);
  });

  it('lança quando cita uma parte que não existe', () => {
    expect(() => stageParts(['99'], parts)).toThrow('99');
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

describe('endereço antigo', () => {
  it('/trimestres redireciona de vez para /etapas', async () => {
    expect(await nextConfig.redirects?.()).toEqual([
      { source: '/trimestres', destination: '/etapas', permanent: true },
    ]);
  });
});
