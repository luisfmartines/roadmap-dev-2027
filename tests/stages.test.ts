// @vitest-environment node
import { describe, expect, it } from 'vitest';
import nextConfig from '@/next.config';
import { aluraCourses, parts, stagePlan, stages } from '@/lib/content';
import {
  emptyProgress,
  firstPendingStage,
  partsCount,
  partsOfPhase,
} from '@/lib/progress';
import { buildStages, firstTopicHref, stageParts } from '@/lib/stages';

const items = stages.map((stage) => ({
  stage,
  parts: stageParts([stage.number], parts),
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

describe('stages', () => {
  it('tem uma etapa por parte da fase 1, de 01 a 08', () => {
    expect(stages.map((stage) => stage.number)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
    ]);
  });

  it('lê entregável e "avance quando" do projeto de cada parte', () => {
    for (const stage of stages) {
      const part = parts.find((p) => p.number === stage.number)!;
      expect(stage.title).toBe(part.title);
      expect(stage.tone).toBe(part.tone);
      expect(stage.deliverable).toBe(part.project.title);
      expect(`Pronto quando: ${stage.advanceWhen}`).toBe(
        part.project.requirements.at(-1),
      );
    }
  });

  it('deriva os cursos principais da parte, na ordem de estudo', () => {
    for (const stage of stages) {
      expect(stage.courses, stage.number).toEqual(
        aluraCourses
          .filter(
            (c) => c.track === 'principal' && c.partNumber === stage.number,
          )
          .map((c) => c.name),
      );
    }
  });

  it('põe o marco das candidaturas só depois da etapa 05', () => {
    expect(
      stages
        .filter((stage) => stage.milestones.length > 0)
        .map((stage) => [stage.number, stage.milestones]),
    ).toEqual([['05', ['Comece a se candidatar toda semana']]]);
  });

  it('lança com marco fora da fase 1 e com projeto sem "Pronto quando"', () => {
    expect(() =>
      buildStages(parts, [], [{ after: '09', text: 'Marco' }]),
    ).toThrow('09');
    const part = parts[0]!;
    const broken = {
      ...part,
      project: { ...part.project, requirements: ['Roda'] },
    };
    expect(() => buildStages([broken], [], [])).toThrow('01');
  });
});

describe('stagePlan', () => {
  it('traz os textos da fase 2, das contínuas e a regra para avançar', () => {
    expect(stagePlan.phase1.title).toBe('Fase 1 · Entrar como júnior');
    expect(stagePlan.phase2).toEqual({
      title: 'Fase 2 · Crescer até pleno',
      summary: 'Escolha pelo que o seu emprego ou a próxima vaga pedir.',
    });
    expect(stagePlan.continuous.summary).toBe(
      'Algoritmos da etapa 02 em diante e candidaturas a partir da 05.',
    );
    expect(stagePlan.rule).toEqual({
      title: 'Regra para avançar',
      items: [
        'Refazer sem copiar',
        'Explicar a escolha e a alternativa',
        'Quebrar e consertar',
        'Mostrar um número antes e depois',
      ],
    });
  });
});

describe('firstPendingStage', () => {
  it('sem nada feito, é a etapa 01', () => {
    expect(firstPendingStage(items, emptyProgress())?.stage.number).toBe('01');
  });

  it('só passa adiante quando a etapa inteira está feita, com o projeto', () => {
    const progress = finished(['01', '02']);
    expect(firstPendingStage(items, progress)?.stage.number).toBe('03');
    delete progress.projects['02'];
    expect(firstPendingStage(items, progress)?.stage.number).toBe('02');
  });

  it('volta à primeira pendente mesmo com etapas seguintes feitas', () => {
    const progress = finished(['01', '03', '08']);
    expect(firstPendingStage(items, progress)?.stage.number).toBe('02');
  });

  it('com a fase 1 feita, nenhuma: nunca aponta para a fase 2', () => {
    const progress = finished(stages.map((s) => s.number));
    expect(firstPendingStage(items, progress)).toBeNull();
  });
});

describe('stageParts', () => {
  it('devolve as partes na ordem pedida', () => {
    for (const phase of [1, 2, 'continua'] as const) {
      const numbers = partsOfPhase(parts, phase).map((p) => p.number);
      expect(stageParts(numbers, parts).map((p) => p.number)).toEqual(numbers);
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
