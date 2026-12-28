// Só tipos de ./progress: esta página roda no servidor, e progress.ts usa
// hooks do React.
import { mainCourses } from './alura';
import type { CountablePart } from './progress';
import type { AluraCourse, Part, Stage, StagePlan } from './schema';

/** Começo do último requisito de todo projeto: o critério de conclusão. */
const READY_PREFIX = 'Pronto quando: ';

/**
 * Uma etapa por parte da fase 1, na ordem delas: o projeto é o entregável e o
 * "Pronto quando" dele, o critério para avançar. Lança se faltar o critério ou
 * se um marco citar parte de fora da fase 1: o build falha.
 */
export function buildStages(
  parts: readonly Part[],
  courses: AluraCourse[],
  milestones: StagePlan['phase1']['milestones'],
): Stage[] {
  const own = parts.filter((part) => part.phase === 1);
  for (const { after } of milestones) {
    if (!own.some((part) => part.number === after)) {
      throw new Error(`Marco depois da parte ${after}, que não é da fase 1.`);
    }
  }
  const main = mainCourses(courses);
  return own.map(({ number, title, tone, project }) => {
    const ready = project.requirements.at(-1);
    if (!ready?.startsWith(READY_PREFIX)) {
      throw new Error(`Projeto da parte ${number} sem "${READY_PREFIX}".`);
    }
    return {
      number,
      title,
      tone,
      deliverable: project.title,
      advanceWhen: ready.slice(READY_PREFIX.length),
      courses: main
        .filter((course) => course.partNumber === number)
        .map((course) => course.name),
      milestones: milestones
        .filter(({ after }) => after === number)
        .map(({ text }) => text),
    };
  });
}

/**
 * Parte como a aba Etapas usa: só o que o chip e a contagem usam, para a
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
 * Partes de uma etapa ou de uma faixa da aba, na ordem de `partNumbers`.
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
