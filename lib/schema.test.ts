// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  certificationSchema,
  partSchema,
  partsSchema,
  stagePlanSchema,
  resourceSchema,
  aluraCareersSchema,
  aluraCatalogSchema,
  aluraCourseSchema,
  aluraCoursesSchema,
  courseItemSchema,
  courseItemsSchema,
  freeResourceSchema,
  freeResourcesSchema,
  type Part,
} from './schema';

const resource = {
  label: 'Documentação',
  url: 'https://react.dev',
  kind: 'doc' as const,
};

function makePart(number = '01', tone: Part['tone'] = 'navy'): Part {
  return {
    number,
    slug: `parte-${number}`,
    title: 'PARTE DE TESTE',
    summary: 'Resumo.',
    tone,
    phase: 1,
    label: 'Etapa',
    priority: 'alto',
    resources: [resource, resource],
    topics: [1, 2, 3, 4].map((i) => ({
      id: `${number}-topico-${i}`,
      code: `${number}.${i}`,
      title: `Tópico ${i}`,
      side: i <= 2 ? 'left' : 'right',
      level: 'jr',
      summary: 'Resumo.',
      tags: ['tag'],
      resources: [resource],
    })),
    project: {
      title: 'Projeto',
      summary: 'Resumo.',
      requirements: ['a', 'b', 'c', 'd'],
      stack: ['TypeScript'],
      repository: 'Repositório novo',
      deliverable: 'Repositório',
    },
  };
}

/** Altera uma cópia válida e diz se o schema ainda a aceita. */
function accepts(change: (part: Part) => void): boolean {
  const part = structuredClone(makePart());
  change(part);
  return partSchema.safeParse(part).success;
}

describe('resourceSchema', () => {
  it('aceita URL https', () => {
    expect(resourceSchema.safeParse(resource).success).toBe(true);
  });

  it.each(['http://react.dev', 'react.dev', 'ftp://react.dev'])(
    'rejeita %s',
    (url) => {
      expect(resourceSchema.safeParse({ ...resource, url }).success).toBe(
        false,
      );
    },
  );

  it('rejeita chave desconhecida', () => {
    const typo = { ...resource, preco: 'Grátis' };
    expect(resourceSchema.safeParse(typo).success).toBe(false);
  });
});

describe('partSchema', () => {
  it('aceita uma parte válida', () => {
    expect(accepts(() => {})).toBe(true);
  });

  it('exige título em caixa alta', () => {
    expect(accepts((p) => (p.title = 'Parte'))).toBe(false);
  });

  it('exige de 3 a 13 tópicos', () => {
    const withCount = (n: number) =>
      accepts((p) => {
        p.topics = Array.from({ length: n }, (_, i) => ({
          ...p.topics[0]!,
          id: `01-topico-${i + 1}`,
          code: `01.${i + 1}`,
        }));
      });
    expect([2, 3, 13, 14].map(withCount)).toEqual([false, true, true, false]);
  });

  it('aceita de 0 a 3 recursos por tópico', () => {
    expect(accepts((p) => (p.topics[0]!.resources = []))).toBe(true);
    expect(
      accepts((p) => (p.topics[0]!.resources = Array(3).fill(resource))),
    ).toBe(true);
    expect(
      accepts((p) => (p.topics[0]!.resources = Array(4).fill(resource))),
    ).toBe(false);
  });

  it('exige de 2 a 4 recursos na parte', () => {
    expect(accepts((p) => (p.resources = [resource]))).toBe(false);
    expect(accepts((p) => (p.resources = Array(5).fill(resource)))).toBe(false);
  });

  it('exige nível jr, pleno ou senior no tópico', () => {
    expect(accepts((p) => (p.topics[0]!.level = 'senior'))).toBe(true);
    expect(
      accepts((p) => {
        (p.topics[0] as { level: string }).level = 'junior';
      }),
    ).toBe(false);
  });

  it('exige de 4 a 10 requisitos no projeto', () => {
    const withCount = (n: number) =>
      accepts((p) => (p.project.requirements = Array(n).fill('a')));
    expect([3, 4, 10, 11].map(withCount)).toEqual([false, true, true, false]);
  });

  it('exige fase 1, 2 ou "continua", com o rótulo dela', () => {
    const withPhase = (phase: unknown, label: unknown) =>
      accepts((p) => Object.assign(p, { phase, label }));
    expect(withPhase(1, 'Etapa')).toBe(true);
    expect(withPhase(2, 'Módulo')).toBe(true);
    expect(withPhase('continua', 'Trilha')).toBe(true);
    expect(withPhase(1, 'Módulo')).toBe(false);
    expect(withPhase(2, 'Trilha')).toBe(false);
    expect(withPhase(1, 'Parte')).toBe(false);
    for (const phase of [0, 3, '1', undefined]) {
      expect(withPhase(phase, 'Etapa'), String(phase)).toBe(false);
    }
  });

  it('aceita as prioridades "escolha" e "por último" só na fase 2', () => {
    for (const priority of ['escolha', 'por último'] as const) {
      expect(accepts((p) => (p.priority = priority))).toBe(false);
      expect(
        accepts((p) =>
          Object.assign(p, { priority, phase: 2, label: 'Módulo' }),
        ),
      ).toBe(true);
    }
  });

  it('exige code igual ao número da parte + posição', () => {
    expect(accepts((p) => (p.topics[1]!.code = '01.3'))).toBe(false);
  });

  it('exige id de tópico com o prefixo da parte', () => {
    expect(accepts((p) => (p.topics[0]!.id = '02-topico'))).toBe(false);
    expect(accepts((p) => (p.topics[0]!.id = '01-Com Espaço'))).toBe(false);
  });

  it('aceita número de parte de 01 a 16', () => {
    expect(partSchema.safeParse(makePart('16')).success).toBe(true);
    expect(partSchema.safeParse(makePart('00')).success).toBe(false);
    expect(partSchema.safeParse(makePart('17')).success).toBe(false);
  });
});

describe('partsSchema', () => {
  const valid = () => [makePart('01', 'navy'), makePart('02', 'amber')];

  it('aceita partes em sequência com tons diferentes', () => {
    expect(partsSchema.safeParse(valid()).success).toBe(true);
  });

  it('rejeita partes fora de sequência', () => {
    expect(partsSchema.safeParse(valid().reverse()).success).toBe(false);
  });

  it('rejeita vizinhas com o mesmo tom', () => {
    const parts = [makePart('01', 'navy'), makePart('02', 'navy')];
    expect(partsSchema.safeParse(parts).success).toBe(false);
  });

  it('rejeita slug de parte repetido', () => {
    const parts = valid();
    parts[1]!.slug = parts[0]!.slug;
    expect(partsSchema.safeParse(parts).success).toBe(false);
  });

  it('rejeita id de tópico repetido', () => {
    const parts = valid();
    parts[1]!.topics[1]!.id = parts[1]!.topics[0]!.id;
    expect(partsSchema.safeParse(parts).success).toBe(false);
  });
});

describe('schemas de cursos, certificações e etapas', () => {
  const course = {
    order: 1,
    partNumber: '01',
    id: 'curso',
    name: 'Curso',
    hours: 8,
    careers: ['Back-End Node.js'],
    careerLevel: 'N1',
    seniority: 'jr',
    checkpoint: false,
    url: 'https://www.alura.com.br/curso',
    phase: 1,
    topics: ['00-terminal-linux'],
  };
  const avulso = {
    ...course,
    id: 'trilha',
    hours: null,
    careers: ['Avulso'],
    careerLevel: '—',
    url: 'https://www.alura.com.br/trilha',
  };

  it('aceita item com e sem carga horária (null)', () => {
    expect(aluraCourseSchema.safeParse(course).success).toBe(true);
    expect(aluraCourseSchema.safeParse(avulso).success).toBe(true);
    const semCampo = { ...course, hours: undefined };
    expect(aluraCourseSchema.safeParse(semCampo).success).toBe(false);
  });

  it('exige todos os campos e recusa campo a mais', () => {
    for (const key of Object.keys(course)) {
      const sem: Record<string, unknown> = { ...course };
      delete sem[key];
      expect(aluraCourseSchema.safeParse(sem).success, key).toBe(false);
    }
    const antigo = { ...course, career: 'Back-End Node.js' };
    expect(aluraCourseSchema.safeParse(antigo).success).toBe(false);
  });

  it('valida carreiras, nível e senioridade', () => {
    const nenhuma = { ...course, careers: [] };
    expect(aluraCourseSchema.safeParse(nenhuma).success).toBe(false);
    const nivel = { ...course, careerLevel: 'N4' };
    expect(aluraCourseSchema.safeParse(nivel).success).toBe(false);
    const senioridade = { ...course, seniority: 'estagio' };
    expect(aluraCourseSchema.safeParse(senioridade).success).toBe(false);
  });

  it('valida phase e topics', () => {
    const ok = (change: object) =>
      aluraCourseSchema.safeParse({ ...course, ...change }).success;
    expect(ok({ phase: 'continua' })).toBe(true);
    expect(ok({ phase: 3 })).toBe(false);
    expect(ok({ track: 'principal' })).toBe(false);
    expect(ok({ topics: [] })).toBe(false);
    expect(ok({ topics: ['terminal'] })).toBe(false);
    expect(ok({ topics: ['00-a', '00-a'] })).toBe(false);
  });

  it('valida material gratuito e recusa id ou URL repetidos', () => {
    const free = {
      id: 'cs50-sql',
      partNumber: '02',
      name: 'CS50 SQL',
      provider: 'Harvard',
      kind: 'Curso',
      language: 'en',
      url: 'https://cs50.harvard.edu/sql',
      topics: ['02-modelagem-relacional'],
    };
    const ok = (change: object) =>
      freeResourceSchema.safeParse({ ...free, ...change }).success;
    expect(ok({})).toBe(true);
    expect(ok({ language: 'es' })).toBe(false);
    expect(ok({ kind: 'Livro' })).toBe(false);
    expect(ok({ url: 'http://cs50.harvard.edu/sql' })).toBe(false);
    expect(ok({ topics: [] })).toBe(false);

    const list = (change: object) =>
      freeResourcesSchema.safeParse([free, { ...free, ...change }]).success;
    expect(list({ id: 'outro', url: 'https://outro.dev' })).toBe(true);
    expect(list({ url: 'https://outro.dev' })).toBe(false);
    expect(list({ id: 'outro' })).toBe(false);
  });

  it('valida a lista única: origem, carga, order e ids', () => {
    const item = {
      id: 'curso',
      order: 1,
      partNumber: '01',
      phase: 1,
      name: 'Curso',
      url: 'https://www.alura.com.br/curso',
      source: 'alura',
      origin: 'Alura',
      provider: 'Alura',
      kind: 'Curso',
      language: 'pt',
      hours: 8,
      topics: ['01-terminal-linux'],
    };
    const free = {
      ...item,
      id: 'guia',
      order: 2,
      url: 'https://guia.dev',
      source: 'gratuito',
      origin: 'Gratuito · Guia',
      provider: 'Guia',
      hours: null,
    };
    expect(courseItemSchema.safeParse(free).success).toBe(true);
    expect(
      courseItemSchema.safeParse({ ...free, origin: 'Avulso' }).success,
    ).toBe(false);
    const list = (second: object) =>
      courseItemsSchema.safeParse([item, second]).success;
    expect(list(free)).toBe(true);
    expect(list({ ...free, order: 3 })).toBe(false);
    expect(list({ ...free, id: 'curso' })).toBe(false);
    expect(list({ ...free, url: item.url })).toBe(false);
  });

  it('liga "Avulso" ao nível "—"', () => {
    const avulsoComNivel = { ...avulso, careerLevel: 'N1' };
    expect(aluraCourseSchema.safeParse(avulsoComNivel).success).toBe(false);
    const carreiraSemNivel = { ...course, careerLevel: '—' };
    expect(aluraCourseSchema.safeParse(carreiraSemNivel).success).toBe(false);
    const misturado = { ...avulso, careers: ['Avulso', 'Back-End Node.js'] };
    expect(aluraCourseSchema.safeParse(misturado).success).toBe(false);
  });

  it('exige order contínuo a partir de 1 e partes em sequência', () => {
    const second = { ...avulso, order: 2 };
    expect(aluraCoursesSchema.safeParse([course, second]).success).toBe(true);
    const buraco = { ...avulso, order: 3 };
    expect(aluraCoursesSchema.safeParse([course, buraco]).success).toBe(false);
    const voltou = { ...second, partNumber: '01' };
    const depois = { ...course, partNumber: '02' };
    expect(aluraCoursesSchema.safeParse([depois, voltou]).success).toBe(false);
  });

  const career = (role: string, slug: string, courses = 1) => ({
    slug,
    name: slug === 'a' ? 'Back-End Node.js' : `Carreira ${slug}`,
    url: `https://www.alura.com.br/carreiras/${slug}`,
    role,
    courses,
    note: 'Nota.',
  });

  it('exige exatamente uma carreira principal', () => {
    const ok = [career('principal', 'a'), career('complementar', 'b')];
    expect(aluraCareersSchema.safeParse(ok).success).toBe(true);
    const nenhuma = [career('complementar', 'a')];
    expect(aluraCareersSchema.safeParse(nenhuma).success).toBe(false);
    const duas = [career('principal', 'a'), career('principal', 'b')];
    expect(aluraCareersSchema.safeParse(duas).success).toBe(false);
  });

  describe('catálogo da Alura', () => {
    const second = { ...avulso, order: 2 };
    const catalog = {
      careers: [career('principal', 'a')],
      courses: [course, second],
      totalHours: 8,
    };

    it('aceita catálogo coerente', () => {
      expect(aluraCatalogSchema.safeParse(catalog).success).toBe(true);
    });

    it('recusa carreira citada que não existe', () => {
      const fantasma = { ...course, careers: ['Fantasma'] };
      expect(
        aluraCatalogSchema.safeParse({
          ...catalog,
          courses: [fantasma, second],
        }).success,
      ).toBe(false);
    });

    it('recusa contagem de carreira diferente de courses', () => {
      expect(
        aluraCatalogSchema.safeParse({
          ...catalog,
          careers: [career('principal', 'a', 2)],
        }).success,
      ).toBe(false);
    });

    it('soma só as horas da fase 1', () => {
      const fase2 = { ...second, hours: 10, phase: 2 };
      expect(
        aluraCatalogSchema.safeParse({ ...catalog, courses: [course, fase2] })
          .success,
      ).toBe(true);
    });

    it('recusa total de horas diferente da soma', () => {
      expect(
        aluraCatalogSchema.safeParse({ ...catalog, totalHours: 9 }).success,
      ).toBe(false);
    });
  });

  const certification = {
    name: 'Certificação',
    price: 'Grátis',
    priority: 'Alta',
    when: 'No começo',
    level: 'jr',
    note: 'Nota',
  };

  it('aceita certificação válida', () => {
    expect(certificationSchema.safeParse(certification).success).toBe(true);
  });

  it('rejeita prioridade de certificação desconhecida', () => {
    const invalid = { ...certification, priority: 'Urgente' };
    expect(certificationSchema.safeParse(invalid).success).toBe(false);
  });

  it('exige nível na certificação', () => {
    const semNivel = { ...certification, level: undefined };
    expect(certificationSchema.safeParse(semNivel).success).toBe(false);
  });

  it('na aba Etapas, exige 4 itens na regra e marco em parte válida', () => {
    const plan = {
      phase1: { title: 'Fase 1', milestones: [{ after: '05', text: 'Marco' }] },
      phase2: { title: 'Fase 2', summary: 'Texto' },
      continuous: { title: 'Contínuas', summary: 'Texto' },
      rule: { title: 'Regra', items: ['a', 'b', 'c', 'd'] },
    };
    expect(stagePlanSchema.safeParse(plan).success).toBe(true);
    const oneItem = { ...plan, rule: { title: 'Regra', items: ['a'] } };
    expect(stagePlanSchema.safeParse(oneItem).success).toBe(false);
    const badPart = {
      ...plan,
      phase1: { title: 'Fase 1', milestones: [{ after: '17', text: 'x' }] },
    };
    expect(stagePlanSchema.safeParse(badPart).success).toBe(false);
  });
});
