// Só tipos de ./progress: esta página roda no servidor, e progress.ts usa
// hooks do React.
import type { CountablePart } from './progress';
import type { Part, Quarter } from './schema';

/**
 * Parte vinculada a um trimestre: só o que o chip e a contagem usam, para a
 * página não mandar as partes inteiras ao navegador.
 */
export type QuarterPart = Pick<Part, 'number' | 'title' | 'tone'> &
  CountablePart & {
    /** Roadmap com o primeiro tópico da parte aberto. */
    href: string;
  };

/**
 * Trimestre em destaque na data: antes do ano do plano, o Q1 (é o próximo a
 * começar); dentro dele, o do mês; depois dele, nenhum.
 */
export function currentQuarter(date: Date, year: number): Quarter['id'] | null {
  if (date.getFullYear() < year) return 'Q1';
  if (date.getFullYear() > year) return null;
  const index = Math.floor(date.getMonth() / 3);
  return (['Q1', 'Q2', 'Q3', 'Q4'] as const)[index]!;
}

/** Link para o roadmap com o primeiro tópico da parte aberto. */
export function firstTopicHref(part: Pick<Part, 'topics'>): string {
  const topic = part.topics[0];
  return topic ? `/?topic=${encodeURIComponent(topic.id)}` : '/';
}

/**
 * Partes vinculadas ao trimestre, na ordem de `partNumbers`. Lança se alguma
 * não existir: o build falha em vez de sumir um chip.
 */
export function quarterParts(quarter: Quarter, parts: Part[]): QuarterPart[] {
  return quarter.partNumbers.map((number) => {
    const part = parts.find((item) => item.number === number);
    if (!part) {
      throw new Error(`Parte ${number} de ${quarter.id} não existe.`);
    }
    return {
      number: part.number,
      title: part.title,
      tone: part.tone,
      topics: part.topics.map(({ id }) => ({ id })),
      href: firstTopicHref(part),
    };
  });
}
