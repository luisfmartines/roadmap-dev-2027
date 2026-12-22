// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { aluraTotalHours as rawAluraTotalHours } from '@/content/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  certifications,
  continuousTrack,
  parts,
  quarters,
  site,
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
  it('tem exatamente 14 partes, de "00" a "13", em ordem', () => {
    expect(numbers).toEqual(
      Array.from({ length: 14 }, (_, i) => String(i).padStart(2, '0')),
    );
  });

  it('tem a 07 como arquitetura distribuída e a 08 como Java + Spring Boot', () => {
    const title = (n: string) => parts.find((p) => p.number === n)?.title;
    expect(title('07')).toBe('ARQUITETURA DISTRIBUÍDA');
    expect(title('08')).toBe('JAVA + SPRING BOOT');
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

  it('põe cada parte de 00 a 11 em exatamente um trimestre', () => {
    const times = (n: string) =>
      quarters.filter((q) => q.partNumbers.includes(n)).length;
    const wrong = numbers
      .filter((n) => n !== '12' && n !== '13')
      .filter((n) => times(n) !== 1);
    expect(wrong).toEqual([]);
  });

  it('deriva os cursos do trimestre das partes dele, na ordem de estudo', () => {
    for (const quarter of quarters) {
      expect(quarter.courses, quarter.id).toEqual(
        aluraCourses
          .filter((c) => quarter.partNumbers.includes(c.partNumber))
          .map((c) => c.name),
      );
    }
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
      continuousTrack.url,
    ];
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([]);
  });
});

describe('conteúdo da Alura', () => {
  const avulsos = aluraCourses.filter((c) => c.careers.includes('Avulso'));

  it('tem 106 itens: 95 de carreira e 11 avulsos', () => {
    expect(aluraCourses).toHaveLength(106);
    expect(avulsos).toHaveLength(11);
  });

  it('não repete id nem URL', () => {
    expect(new Set(aluraCourses.map((c) => c.id)).size).toBe(106);
    expect(new Set(aluraCourses.map((c) => c.url)).size).toBe(106);
  });

  it('numera order de 1 a 106, sem buracos, na ordem do arquivo', () => {
    expect(aluraCourses.map((c) => c.order)).toEqual(
      Array.from({ length: 106 }, (_, i) => i + 1),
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

  it('tem 9 carreiras e exatamente 1 principal', () => {
    expect(aluraCareers).toHaveLength(9);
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

  it('expõe o total de horas de content/alura.ts, igual à soma', () => {
    const sum = aluraCourses.reduce((t, c) => t + (c.hours ?? 0), 0);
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

  it('tem pelo menos 1 item em cada parte, de 00 a 13', () => {
    const empty = numbers.filter(
      (n) => !aluraCourses.some((course) => course.partNumber === n),
    );
    expect(numbers).toHaveLength(14);
    expect(empty).toEqual([]);
  });

  it('não aponta recurso de parte para categoria, formação ou artigo da Alura', () => {
    const category = resources.filter((r) =>
      /alura\.com\.br\/(cursos-online-|formacao-|artigos\/)/.test(r.url),
    );
    expect(category.map((r) => r.url)).toEqual([]);
  });
});
