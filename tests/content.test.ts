// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { aluraTotalHours as rawAluraTotalHours } from '@/content/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  certifications,
  continuousStage,
  continuousTrack,
  freeResources,
  parts,
  site,
  stages,
} from '@/lib/content';
import { continuousTrackSchema } from '@/lib/schema';

const numbers = parts.map((part) => part.number);
const topics = parts.flatMap((part) => part.topics);
const resources = [
  ...parts.flatMap((part) => part.resources),
  ...topics.flatMap((topic) => topic.resources),
];

/** Conta frases terminadas em ponto, exclamação ou interrogação. */
function sentences(text: string): number {
  return text.split(/[.!?](?:\s|$)/).filter((s) => s.trim()).length;
}

const levels = new Set(['jr', 'pleno', 'senior']);

// Recursos da Alura nas partes só podem usar cursos conferidos em
// content/alura.ts.
const aluraUrls = new Set(aluraCourses.map((course) => course.url));

describe('conteúdo do roadmap', () => {
  it('tem exatamente 12 partes, de "00" a "11", em ordem', () => {
    expect(numbers).toEqual(
      Array.from({ length: 12 }, (_, i) => String(i).padStart(2, '0')),
    );
  });

  it('tem 80 tópicos, com ids únicos', () => {
    expect(topics).toHaveLength(80);
    expect(new Set(topics.map((topic) => topic.id)).size).toBe(80);
  });

  it('tem um projeto por parte', () => {
    expect(parts.filter((part) => part.project?.title)).toHaveLength(12);
  });

  it('não menciona Bedrock em nenhum tópico ou recurso', () => {
    const texts = [
      ...topics.flatMap((t) => [t.id, t.title, t.summary, ...t.tags]),
      ...resources.flatMap((r) => [r.label, r.url]),
    ];
    expect(texts.filter((text) => /bedrock/i.test(text))).toEqual([]);
  });

  it('tem trilha contínua válida, entre partes que existem', () => {
    expect(continuousTrackSchema.safeParse(continuousTrack).success).toBe(true);
    expect(numbers).toContain(continuousTrack.fromPart);
    expect(numbers).toContain(continuousTrack.toPart);
    expect(numbers).toContain(continuousTrack.topicsPart);
  });

  it.each(parts)('parte $number tem projeto e de 2 a 4 recursos', (part) => {
    expect(part.project).toBeDefined();
    expect(part.resources.length).toBeGreaterThanOrEqual(2);
    expect(part.resources.length).toBeLessThanOrEqual(4);
  });

  it('dá nível válido a todo tópico', () => {
    const invalid = topics.filter((topic) => !levels.has(topic.level));
    expect(invalid.map((topic) => topic.id)).toEqual([]);
  });

  it.each(parts)(
    'parte $number tem de 4 a 8 tópicos, equilibrados entre os lados',
    (part) => {
      const left = part.topics.filter((topic) => topic.side === 'left').length;
      const right = part.topics.length - left;
      expect(part.topics.length).toBeGreaterThanOrEqual(4);
      expect(part.topics.length).toBeLessThanOrEqual(8);
      expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
    },
  );

  it('resume a parte em 1 a 2 frases', () => {
    const fora = parts.filter((part) => {
      const n = sentences(part.summary);
      return n < 1 || n > 2;
    });
    expect(fora.map((part) => part.number)).toEqual([]);
  });

  it('resume cada tópico em 2 a 3 frases', () => {
    const fora = topics.filter((topic) => {
      const n = sentences(topic.summary);
      return n < 2 || n > 3;
    });
    expect(fora.map((topic) => topic.id)).toEqual([]);
  });

  it('dá a todo projeto resumo de 1 a 3 frases, "pronto quando" e o entregável padrão', () => {
    for (const { project } of parts) {
      const n = sentences(project.summary);
      expect(n, project.title).toBeGreaterThanOrEqual(1);
      expect(n, project.title).toBeLessThanOrEqual(3);
      expect(project.requirements.at(-1)).toMatch(/^Pronto quando: /);
      expect(project.deliverable).toBe(
        'Repositório + README com diagrama e números',
      );
    }
  });

  it('não repete título de projeto', () => {
    const titles = parts.map((part) => part.project.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('usa só os preços combinados', () => {
    const invalid = resources
      .map((resource) => resource.price)
      .filter(
        (price) =>
          price !== undefined &&
          price !== 'Alura · incluso' &&
          price !== 'Grátis' &&
          !/^Pago · R\$ \d/.test(price),
      );
    expect(invalid).toEqual([]);
  });

  it('não inventa URL de curso da Alura', () => {
    const invented = resources
      .filter(
        (resource) =>
          resource.kind === 'alura' || resource.url.includes('alura.com.br'),
      )
      .map((resource) => resource.url)
      .filter((url) => !aluraUrls.has(url));
    expect(invented).toEqual([]);
  });

  it('marca recursos da Alura como incluídos na assinatura', () => {
    const wrong = resources.filter(
      (resource) =>
        resource.kind === 'alura' && resource.price !== 'Alura · incluso',
    );
    expect(wrong).toEqual([]);
  });

  it('usa só documentação oficial nos recursos dos tópicos', () => {
    const kinds = new Set(
      topics.flatMap((topic) => topic.resources.map((r) => r.kind)),
    );
    expect([...kinds]).toEqual(['doc']);
  });

  it('tem as etapas 1 a 4 em ordem', () => {
    expect(stages.map((stage) => stage.number)).toEqual([1, 2, 3, 4]);
  });

  it('põe cada parte de 00 a 09 em exatamente uma etapa, em ordem', () => {
    expect(stages.flatMap((stage) => stage.partNumbers)).toEqual(
      numbers.slice(0, 10),
    );
  });

  it('põe as partes 10 e 11 só na faixa contínua', () => {
    expect(continuousStage.partNumbers).toEqual(['10', '11']);
    const inStages = new Set(stages.flatMap((stage) => stage.partNumbers));
    expect(inStages.has('10') || inStages.has('11')).toBe(false);
  });

  it('usa em stages.ts a mesma fase informada em cada parte', () => {
    const inStages = stages.flatMap((stage) => stage.partNumbers);
    for (const part of parts) {
      let planned: typeof part.phase = 2;
      if (inStages.includes(part.number)) planned = 1;
      if (continuousStage.partNumbers.includes(part.number)) {
        planned = 'continua';
      }
      expect(part.phase, part.number).toBe(planned);
    }
  });

  it('divide os tópicos por fase e por nível como em conteudo-v4.md', () => {
    const count = (phase: (typeof parts)[number]['phase']) =>
      parts.filter((p) => p.phase === phase).flatMap((p) => p.topics).length;
    expect([count(1), count(2), count('continua')]).toEqual([62, 33, 7]);
    const level = (name: string) =>
      topics.filter((topic) => topic.level === name).length;
    expect(['jr', 'pleno', 'senior'].map(level)).toEqual([69, 33, 0]);
  });

  it('não cita data, mês nem hora de estudo nas etapas', () => {
    const texts = JSON.stringify([
      stages.map((s) => ({ ...s, courses: [] })),
      continuousStage,
      site.etapas,
    ]);
    expect(texts).not.toMatch(
      /20\d\d|\bQ[1-4]\b|trimestre|\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b|\d+ ?h\b|semana|\bm[eê]s/i,
    );
  });

  it('deriva os cursos principais da etapa das partes dela, na ordem de estudo', () => {
    for (const stage of stages) {
      expect(stage.courses, String(stage.number)).toEqual(
        aluraCourses
          .filter(
            (c) =>
              c.track === 'principal' &&
              stage.partNumbers.includes(c.partNumber),
          )
          .map((c) => c.name),
      );
    }
  });

  it('lista as certificações na ordem de prioridade do plano', () => {
    expect(certifications.map((c) => [c.name, c.priority, c.when])).toEqual([
      ['EF SET (inglês)', 'Alta', 'No começo e no fim'],
      ['AWS Certified AI Practitioner', 'Média', 'Depois da parte 09'],
      [
        'AWS Certified Cloud Practitioner (CLF-C02)',
        'Média',
        'Depois da parte 06',
      ],
      [
        'Microsoft Azure Fundamentals (AZ-900)',
        'Baixa',
        'Só com voucher grátis',
      ],
      [
        'AWS Certified Developer – Associate',
        'Baixa',
        'Depois da primeira vaga',
      ],
      [
        'AWS Certified Solutions Architect – Associate',
        'Baixa',
        'Depois da primeira vaga',
      ],
      ['CKAD (Kubernetes)', 'Baixa', 'Depois da primeira vaga'],
      ['Google Associate Cloud Engineer', 'Cortar', '—'],
    ]);
  });

  it('dá nível a toda certificação', () => {
    expect(certifications.every((c) => c.level)).toBe(true);
  });

  it('usa https:// em toda URL', () => {
    const urls = [
      ...resources.map((r) => r.url),
      ...aluraCourses.map((course) => course.url),
      ...aluraCareers.map((career) => career.url),
      ...freeResources.map((item) => item.url),
      continuousTrack.url,
    ];
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([]);
  });
});

describe('conteúdo da Alura', () => {
  const main = aluraCourses.filter((c) => c.track === 'principal');

  it('tem 64 itens: 43 principais, que somam 379h, e 21 de apoio', () => {
    expect(aluraCourses).toHaveLength(64);
    expect(main).toHaveLength(43);
    expect(aluraTotalHours).toBe(379);
    expect(aluraCourses.filter((c) => c.track === 'apoio')).toHaveLength(21);
  });

  it('não repete id nem URL', () => {
    expect(new Set(aluraCourses.map((c) => c.id)).size).toBe(64);
    expect(new Set(aluraCourses.map((c) => c.url)).size).toBe(64);
  });

  it('numera order de 1 a 64, sem buracos, na ordem do arquivo', () => {
    expect(aluraCourses.map((c) => c.order)).toEqual(
      Array.from({ length: 64 }, (_, i) => i + 1),
    );
  });

  it('só cita partes que existem em parts.ts', () => {
    const existing = new Set(numbers);
    expect(
      aluraCourses
        .map((course) => course.partNumber)
        .filter((n) => !existing.has(n)),
    ).toEqual([]);
  });

  it('tem exatamente 1 carreira principal', () => {
    expect(aluraCareers.filter((c) => c.role === 'principal')).toHaveLength(1);
  });

  it('bate a contagem de itens de cada carreira com o campo courses', () => {
    const counts = Object.fromEntries(
      aluraCareers.map((career) => [
        career.name,
        aluraCourses.filter((c) => c.careers.includes(career.name)).length,
      ]),
    );
    expect(counts).toEqual(
      Object.fromEntries(aluraCareers.map((c) => [c.name, c.courses])),
    );
  });

  it('só cita carreiras que existem, ou "Avulso"', () => {
    const names = new Set([...aluraCareers.map((c) => c.name), 'Avulso']);
    expect(
      aluraCourses.flatMap((c) => c.careers).filter((n) => !names.has(n)),
    ).toEqual([]);
  });

  it('usa nível "—" só (e sempre) em item avulso', () => {
    const wrong = aluraCourses.filter(
      (c) => c.careers.includes('Avulso') !== (c.careerLevel === '—'),
    );
    expect(wrong.map((course) => course.id)).toEqual([]);
  });

  it('tem nome curto para o selo de toda carreira', () => {
    const siglas = site.alura.cursos.siglas;
    expect(aluraCareers.filter((c) => !siglas[c.name])).toEqual([]);
  });

  it('expõe o total de horas de content/alura.ts, igual à soma dos principais', () => {
    const sum = main.reduce((t, c) => t + (c.hours ?? 0), 0);
    expect(aluraTotalHours).toBe(rawAluraTotalHours);
    expect(aluraTotalHours).toBe(sum);
  });

  it('usa https://www.alura.com.br/ em toda URL de item e de carreira', () => {
    const urls = [
      ...aluraCourses.map((course) => course.url),
      ...aluraCareers.map((career) => career.url),
    ];
    expect(
      urls.filter((url) => !url.startsWith('https://www.alura.com.br/')),
    ).toEqual([]);
  });

  it('tem pelo menos 1 principal em cada parte, de 00 a 11', () => {
    const empty = numbers.filter(
      (n) => !main.some((course) => course.partNumber === n),
    );
    expect(empty).toEqual([]);
  });

  it('não aponta recurso de parte para categoria, formação ou artigo da Alura', () => {
    const category = resources.filter((r) =>
      /alura\.com\.br\/(cursos-online-|formacao-|artigos\/)/.test(r.url),
    );
    expect(category.map((r) => r.url)).toEqual([]);
  });
});

describe('materiais gratuitos e cobertura dos tópicos', () => {
  it('tem 23 materiais, sem id nem URL repetidos', () => {
    expect(freeResources).toHaveLength(23);
    expect(new Set(freeResources.map((r) => r.id)).size).toBe(23);
    expect(new Set(freeResources.map((r) => r.url)).size).toBe(23);
  });

  it('só cita partes que existem', () => {
    expect(
      freeResources
        .map((r) => r.partNumber)
        .filter((n) => !numbers.includes(n)),
    ).toEqual([]);
  });

  it('todo id em topics existe em parts.ts', () => {
    const existing = new Set(topics.map((topic) => topic.id));
    const cited = [...aluraCourses, ...freeResources].flatMap((c) => c.topics);
    expect(cited.filter((id) => !existing.has(id))).toEqual([]);
  });

  it('cada um dos 80 tópicos tem pelo menos um curso ou material', () => {
    const covered = new Set(
      [...aluraCourses, ...freeResources].flatMap((c) => c.topics),
    );
    expect(topics).toHaveLength(80);
    expect(topics.map((t) => t.id).filter((id) => !covered.has(id))).toEqual(
      [],
    );
  });

  it('deixa o EF SET só nas certificações', () => {
    const texts = [
      ...freeResources.flatMap((r) => [r.name, r.url]),
      ...resources.flatMap((r) => [r.label, r.url]),
    ];
    expect(texts.filter((t) => /ef ?set/i.test(t))).toEqual([]);
    expect(certifications.some((c) => c.name.startsWith('EF SET'))).toBe(true);
  });
});
