// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { aluraHoursByPhase } from '@/content/alura';
import {
  aluraCareers,
  aluraCourses,
  certifications,
  continuousTrack,
  courses,
  coursesByPart,
  coursesByPhase,
  coursesByTopic,
  freeCourses,
  freeResources,
  hoursByPhase,
  parts,
  site,
  stagePlan,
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
  it('tem exatamente 16 partes, de "01" a "16", em ordem', () => {
    expect(numbers).toEqual(
      Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0')),
    );
  });

  it('tem 102 tópicos, com ids únicos', () => {
    expect(topics).toHaveLength(102);
    expect(new Set(topics.map((topic) => topic.id)).size).toBe(102);
  });

  it('tem um projeto por parte', () => {
    expect(parts.filter((part) => part.project?.title)).toHaveLength(16);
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
    'parte $number tem de 3 a 13 tópicos, equilibrados entre os lados',
    (part) => {
      const left = part.topics.filter((topic) => topic.side === 'left').length;
      const right = part.topics.length - left;
      expect(part.topics.length).toBeGreaterThanOrEqual(3);
      expect(part.topics.length).toBeLessThanOrEqual(13);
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

  it('resume cada tópico em 1 a 3 frases', () => {
    const fora = topics.filter((topic) => {
      const n = sentences(topic.summary);
      return n < 1 || n > 3;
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

  it('põe 01 a 08 na fase 1, 09 a 14 na fase 2 e 15 e 16 nas contínuas', () => {
    const of = (phase: (typeof parts)[number]['phase']) =>
      parts.filter((part) => part.phase === phase).map((part) => part.number);
    expect(of(1)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
    expect(of(2)).toEqual(['09', '10', '11', '12', '13', '14']);
    expect(of('continua')).toEqual(['15', '16']);
  });

  it('divide os tópicos por fase e por nível como em conteudo-v4.md', () => {
    const count = (phase: (typeof parts)[number]['phase']) =>
      parts.filter((p) => p.phase === phase).flatMap((p) => p.topics).length;
    expect([count(1), count(2), count('continua')]).toEqual([62, 33, 7]);
    const level = (name: string) =>
      topics.filter((topic) => topic.level === name).length;
    expect(['jr', 'pleno', 'senior'].map(level)).toEqual([69, 33, 0]);
  });

  it('não cita data, semana, mês nem hora de estudo na aba Etapas', () => {
    const texts = JSON.stringify([
      stages.map((s) => ({ ...s, courses: [] })),
      stagePlan,
      site.etapas,
      // O marco diz a frequência das candidaturas, não o tempo de estudo.
    ]).replaceAll('Comece a se candidatar toda semana', '');
    expect(texts).not.toMatch(
      /20\d\d|\bQ[1-4]\b|trimestre|\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b|\d+ ?h\b|semana|\bm[eê]s/i,
    );
  });

  it('lista as certificações na ordem de prioridade do plano', () => {
    expect(certifications.map((c) => [c.name, c.priority, c.when])).toEqual([
      ['AWS Certified AI Practitioner', 'Média', 'Depois do módulo 11'],
      [
        'AWS Certified Cloud Practitioner (CLF-C02)',
        'Média',
        'Depois da etapa 03',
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
      ['CKAD (Kubernetes)', 'Baixa', 'Depois do módulo 14'],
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
  it('tem 70 cursos: 393h na fase 1, 253h na fase 2 e 23h nas contínuas', () => {
    expect(aluraCourses).toHaveLength(70);
    for (const hours of [aluraHoursByPhase, hoursByPhase]) {
      expect([hours(1), hours(2), hours('continua')]).toEqual([393, 253, 23]);
    }
  });

  it('não repete id nem URL', () => {
    expect(new Set(aluraCourses.map((c) => c.id)).size).toBe(70);
    expect(new Set(aluraCourses.map((c) => c.url)).size).toBe(70);
  });

  it('numera order de 1 a 70, sem buracos, na ordem do arquivo', () => {
    expect(aluraCourses.map((c) => c.order)).toEqual(
      Array.from({ length: 70 }, (_, i) => i + 1),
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

  it('usa https://www.alura.com.br/ em toda URL de item e de carreira', () => {
    const urls = [
      ...aluraCourses.map((course) => course.url),
      ...aluraCareers.map((career) => career.url),
    ];
    expect(
      urls.filter((url) => !url.startsWith('https://www.alura.com.br/')),
    ).toEqual([]);
  });

  it('tem pelo menos 1 curso em cada parte, de 01 a 16', () => {
    const empty = numbers.filter(
      (n) => !aluraCourses.some((course) => course.partNumber === n),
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

describe('gratuitos, lista única e cobertura dos tópicos', () => {
  it('tem 31 materiais, sem id nem URL repetidos', () => {
    expect(freeResources).toHaveLength(31);
    expect(new Set(freeResources.map((r) => r.id)).size).toBe(31);
    expect(new Set(freeResources.map((r) => r.url)).size).toBe(31);
  });

  it('só cita partes que existem', () => {
    expect(
      freeResources
        .map((r) => r.partNumber)
        .filter((n) => !numbers.includes(n)),
    ).toEqual([]);
  });

  it('junta tudo em 101 itens, com ids únicos e order contínuo', () => {
    expect(courses).toHaveLength(101);
    expect(new Set(courses.map((c) => c.id)).size).toBe(101);
    expect(courses.map((c) => c.order)).toEqual(
      Array.from({ length: 101 }, (_, i) => i + 1),
    );
    expect(courses.map((c) => c.id).sort()).toEqual(
      [...aluraCourses, ...freeResources].map((c) => c.id).sort(),
    );
    expect(freeCourses).toHaveLength(31);
  });

  it('tem 63 itens na fase 1, 33 na fase 2 e 5 nas contínuas', () => {
    expect(
      ([1, 2, 'continua'] as const).map((p) => coursesByPhase(p).length),
    ).toEqual([63, 33, 5]);
  });

  it('dá a cada curso a mesma fase da parte dele', () => {
    const phases = new Map(parts.map((part) => [part.number, part.phase]));
    const wrong = [...aluraCourses, ...courses].filter(
      (c) => c.phase !== phases.get(c.partNumber),
    );
    expect(wrong.map((c) => c.id)).toEqual([]);
  });

  it('a origem é "Alura" ou "Gratuito · canal", nunca "Avulso"', () => {
    for (const course of courses) {
      expect(course.origin).toBe(
        course.source === 'alura' ? 'Alura' : `Gratuito · ${course.provider}`,
      );
    }
    expect(JSON.stringify([courses, site])).not.toContain('Avulso');
  });

  it('todo id em topics existe em parts.ts', () => {
    const existing = new Set(topics.map((topic) => topic.id));
    const cited = [...aluraCourses, ...freeResources, ...courses].flatMap(
      (c) => c.topics,
    );
    expect(cited.filter((id) => !existing.has(id))).toEqual([]);
  });

  it('cada um dos 102 tópicos tem pelo menos uma fonte, e cada parte, um curso', () => {
    expect(topics).toHaveLength(102);
    expect(
      topics.map((t) => t.id).filter((id) => coursesByTopic(id).length === 0),
    ).toEqual([]);
    expect(numbers.filter((n) => coursesByPart(n).length === 0)).toEqual([]);
  });

  it('não cita o EF SET em lugar nenhum', () => {
    const texts = [
      ...freeResources.flatMap((r) => [r.name, r.url]),
      ...resources.flatMap((r) => [r.label, r.url]),
      ...certifications.flatMap((c) => [c.name, c.note]),
    ];
    expect(texts.filter((t) => /ef ?set/i.test(t))).toEqual([]);
  });
});
