// Só tipos de ./progress: esta página roda no servidor, e progress.ts usa
// hooks do React.
import type { CountablePart } from './progress';
import type { Part } from './schema';

/**
 * Parte vinculada a uma etapa: só o que o chip e a contagem usam, para a
 * página não mandar as partes inteiras ao navegador.
 */
export type StagePart = Pick<Part, 'number' | 'title' | 'tone'> &
  CountablePart & {
    /** Roadmap com o primeiro tópico da parte aberto. */
    href: string;
  };

/** Link para o roadmap com o primeiro tópico da parte aberto. */
export function firstTopicHref(part: Pick<Part, 'topics'>): string {
  const topic = part.topics[0];
  return topic ? `/?topic=${encodeURIComponent(topic.id)}` : '/';
}

/**
 * Partes de uma etapa (ou da faixa contínua), na ordem de `partNumbers`.
 * Lança se alguma não existir: o build falha em vez de sumir um chip.
 */
export function stageParts(
  partNumbers: readonly string[],
  parts: Part[],
): StagePart[] {
  return partNumbers.map((number) => {
    const part = parts.find((item) => item.number === number);
    if (!part) throw new Error(`Parte ${number} não existe.`);
    return {
      number: part.number,
      title: part.title,
      tone: part.tone,
      topics: part.topics.map(({ id }) => ({ id })),
      href: firstTopicHref(part),
    };
  });
}
