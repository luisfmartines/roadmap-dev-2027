// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  certificationSchema,
  partSchema,
  partsSchema,
  quarterSchema,
  resourceSchema,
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
    topics: [1, 2, 3, 4].map((i) => ({
      id: `${number}-topico-${i}`,
      code: `${number}.${i}`,
      title: `Tópico ${i}`,
      side: i <= 2 ? 'left' : 'right',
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

  it('exige de 1 a 4 recursos por tópico', () => {
    expect(accepts((p) => (p.topics[0]!.resources = []))).toBe(false);
    expect(
      accepts((p) => (p.topics[0]!.resources = Array(5).fill(resource))),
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

  it('rejeita número de parte fora de 00 a 11', () => {
    expect(partSchema.safeParse(makePart('12')).success).toBe(false);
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
  it('aceita curso da Alura sem carga horária', () => {
    const course = {
      id: 'curso',
      partNumber: '00',
      name: 'Curso',
      url: 'https://www.alura.com.br',
    };
    expect(aluraCourseSchema.safeParse(course).success).toBe(true);
  });

  it('rejeita prioridade de certificação desconhecida', () => {
    const certification = {
      name: 'Certificação',
      price: 'Grátis',
      priority: 'Urgente',
      when: 'Q1',
      note: 'Nota',
    };
    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });

  it('rejeita trimestre fora de Q1 a Q4', () => {
    const quarter = {
      id: 'Q5',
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
