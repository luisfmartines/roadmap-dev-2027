// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  certificationSchema,
  partSchema,
  partsSchema,
  quarterSchema,
  resourceSchema,
  aluraCareersSchema,
  aluraCourseSchema,
  type Part,
} from './schema';

const resource = {
  label: 'Documentação',
  url: 'https://react.dev',
  kind: 'doc' as const,
};

function makePart(number = '00', tone: Part['tone'] = 'navy'): Part {
  return {
    number,
    slug: `parte-${number}`,
    title: 'PARTE DE TESTE',
    summary: 'Resumo.',
    tone,
    quarter: 'Q1',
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

  it('exige de 4 a 8 tópicos', () => {
    expect(accepts((p) => p.topics.pop())).toBe(false);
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

  it('exige de 4 a 6 requisitos no projeto', () => {
    expect(accepts((p) => p.project.requirements.pop())).toBe(false);
    expect(accepts((p) => p.project.requirements.push('e', 'f', 'g'))).toBe(
      false,
    );
  });

  it('exige code igual ao número da parte + posição', () => {
    expect(accepts((p) => (p.topics[1]!.code = '00.3'))).toBe(false);
  });

  it('exige id de tópico com o prefixo da parte', () => {
    expect(accepts((p) => (p.topics[0]!.id = '01-topico'))).toBe(false);
    expect(accepts((p) => (p.topics[0]!.id = '00-Com Espaço'))).toBe(false);
  });

  it('aceita número de parte de 00 a 13', () => {
    expect(partSchema.safeParse(makePart('13')).success).toBe(true);
    expect(partSchema.safeParse(makePart('14')).success).toBe(false);
  });
});

describe('partsSchema', () => {
  const valid = () => [makePart('00', 'navy'), makePart('01', 'amber')];

  it('aceita partes em sequência com tons diferentes', () => {
    expect(partsSchema.safeParse(valid()).success).toBe(true);
  });

  it('rejeita partes fora de sequência', () => {
    expect(partsSchema.safeParse(valid().reverse()).success).toBe(false);
  });

  it('rejeita vizinhas com o mesmo tom', () => {
    const parts = [makePart('00', 'navy'), makePart('01', 'navy')];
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

describe('schemas de cursos, certificações e trimestres', () => {
  const course = {
    id: 'curso',
    partNumber: '00',
    name: 'Curso',
    url: 'https://www.alura.com.br/curso',
    career: 'Back-End Node.js',
    careerLevel: 'N1',
  };

  it('aceita curso da Alura sem carga horária', () => {
    expect(aluraCourseSchema.safeParse(course).success).toBe(true);
  });

  it('exige carreira e nível no curso', () => {
    const semCarreira = { ...course, career: undefined };
    expect(aluraCourseSchema.safeParse(semCarreira).success).toBe(false);
    const nivelInvalido = { ...course, careerLevel: 'N4' };
    expect(aluraCourseSchema.safeParse(nivelInvalido).success).toBe(false);
  });

  it('liga "Avulso" ao nível "—"', () => {
    const avulso = { ...course, career: 'Avulso', careerLevel: '—' };
    expect(aluraCourseSchema.safeParse(avulso).success).toBe(true);
    expect(
      aluraCourseSchema.safeParse({ ...avulso, careerLevel: 'N1' }).success,
    ).toBe(false);
    expect(
      aluraCourseSchema.safeParse({ ...course, careerLevel: '—' }).success,
    ).toBe(false);
  });

  const career = (role: string, slug: string) => ({
    slug,
    name: 'Carreira',
    url: `https://www.alura.com.br/carreiras/${slug}`,
    role,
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

  const certification = {
    name: 'Certificação',
    price: 'Grátis',
    priority: 'Alta',
    when: 'Q1',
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

  it('rejeita trimestre fora de Q1 a Q4', () => {
    const quarter = {
      id: 'Q5',
      tone: 'navy',
      months: 'jan–mar',
      focus: 'Base',
      partNumbers: ['00'],
      courses: [],
      deliverable: 'Entrega',
      milestones: [],
    };
    expect(quarterSchema.safeParse(quarter).success).toBe(false);
  });
});
