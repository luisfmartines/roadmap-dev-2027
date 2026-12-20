// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  aluraCareers,
  aluraCourses,
  certifications,
  parts,
  quarters,
} from '@/lib/content';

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

// URLs da Alura que os recursos das partes podem usar: os cursos conferidos
// em content/alura.ts e as formações antigas que ainda não foram trocadas.
const legacyAluraUrls = [
  'https://www.alura.com.br/curso-online-ci-cd-conceitos-e-praticas-de-pipeline',
  'https://www.alura.com.br/formacao-containers-aws',
  'https://cursos.alura.com.br/formacao-next-js',
  'https://www.alura.com.br/formacao-criando-agentes-ia',
];
const aluraUrls = new Set([
  ...aluraCourses.map((course) => course.url),
  ...legacyAluraUrls,
]);

describe('conteúdo do roadmap', () => {
  it('tem exatamente 14 partes, de "00" a "13", em ordem', () => {
    expect(numbers).toEqual(
      Array.from({ length: 14 }, (_, i) => String(i).padStart(2, '0')),
    );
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

  it('não repete id de tópico', () => {
    const ids = topics.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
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

  it('dá a todo projeto resumo de 2 frases e o entregável padrão', () => {
    for (const { project } of parts) {
      expect(sentences(project.summary), project.title).toBe(2);
      expect(project.deliverable).toBe(
        'Repositório + deploy + README com diagrama',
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

  // As partes contínuas (12 e 13) aparecem no trimestre em que começam,
  // que pode ser diferente do quarter de destaque informado na parte.
  it('coloca toda parte em algum trimestre', () => {
    const planned = new Set(quarters.flatMap((q) => q.partNumbers));
    expect(numbers.filter((n) => !planned.has(n))).toEqual([]);
  });

  it('só referencia partes que existem em alura e quarters', () => {
    const existing = new Set(numbers);
    const referenced = [
      ...aluraCourses.map((course) => course.partNumber),
      ...quarters.flatMap((quarter) => quarter.partNumbers),
    ];
    expect(referenced.filter((n) => !existing.has(n))).toEqual([]);
  });

  it('dá nível a toda certificação', () => {
    expect(certifications.every((c) => c.level)).toBe(true);
  });

  it('usa https:// em toda URL', () => {
    const urls = [
      ...resources.map((r) => r.url),
      ...aluraCourses.map((course) => course.url),
      ...aluraCareers.map((career) => career.url),
    ];
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([]);
  });
});

describe('conteúdo da Alura', () => {
  const careerLevels = new Set(['Base', 'N1', 'N2', 'N3', '—']);

  it('usa https://www.alura.com.br/ em toda URL de curso e de carreira', () => {
    const urls = [
      ...aluraCourses.map((course) => course.url),
      ...aluraCareers.map((career) => career.url),
    ];
    expect(
      urls.filter((url) => !url.startsWith('https://www.alura.com.br/')),
    ).toEqual([]);
  });

  it('dá carreira de origem e nível a todo curso', () => {
    const missing = aluraCourses.filter(
      (course) => !course.career || !careerLevels.has(course.careerLevel),
    );
    expect(missing.map((course) => course.id)).toEqual([]);
  });

  it('usa nível "—" só em curso avulso', () => {
    const wrong = aluraCourses.filter(
      (course) => (course.career === 'Avulso') !== (course.careerLevel === '—'),
    );
    expect(wrong.map((course) => course.id)).toEqual([]);
  });

  it('só cita partes que existem', () => {
    const existing = new Set(numbers);
    expect(
      aluraCourses
        .map((course) => course.partNumber)
        .filter((n) => !existing.has(n)),
    ).toEqual([]);
  });

  it('não repete id nem URL de curso', () => {
    expect(new Set(aluraCourses.map((c) => c.id)).size).toBe(
      aluraCourses.length,
    );
    expect(new Set(aluraCourses.map((c) => c.url)).size).toBe(
      aluraCourses.length,
    );
  });

  it('tem exatamente 1 carreira principal', () => {
    expect(aluraCareers.filter((c) => c.role === 'principal')).toHaveLength(1);
  });
});
