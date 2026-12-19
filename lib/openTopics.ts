/**
 * Tópicos abertos, em ordem de abertura (o último é o atual: vai para a URL
 * e é o que o Esc fecha). No máximo um por parte.
 *
 * O schema garante que o id do tópico começa com o número da parte
 * ("02-nestjs" pertence à parte "02").
 */
export type OpenTopics = readonly string[];

export function partOfTopic(topicId: string): string {
  return topicId.slice(0, 2);
}

export function currentTopic(open: OpenTopics): string | null {
  return open.at(-1) ?? null;
}

/** Abre o tópico, fechando o que estiver aberto na mesma parte. */
export function openTopic(open: OpenTopics, topicId: string): OpenTopics {
  const part = partOfTopic(topicId);
  return [...open.filter((id) => partOfTopic(id) !== part), topicId];
}

export function closeTopic(open: OpenTopics, topicId: string): OpenTopics {
  return open.filter((id) => id !== topicId);
}

/** Tópico aberto de uma parte, se houver. */
export function openTopicOfPart(
  open: OpenTopics,
  partNumber: string,
): string | undefined {
  return open.find((id) => partOfTopic(id) === partNumber);
}
