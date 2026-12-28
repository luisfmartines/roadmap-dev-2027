import type { Count, CourseStatus } from './progress';
import { fillTemplate } from './template';
import {
  AVULSO,
  type AluraCareer,
  type AluraCourse,
  type FreeResource,
  type Labels,
  type Part,
} from './schema';

/** Status salvos em progress.courses: id do item → status. */
export type CourseStatuses = Record<string, CourseStatus>;

export type PartCourses = {
  part: Pick<Part, 'number' | 'title' | 'tone'>;
  /** Principais: os que contam no progresso. */
  courses: AluraCourse[];
  /** De apoio: ficam recolhidos e fora da conta. */
  support: AluraCourse[];
};

/** Só os cursos que contam em totais, barras e "Próximo curso". */
export function mainCourses<T extends Pick<AluraCourse, 'track'>>(
  courses: T[],
): T[] {
  return courses.filter((course) => course.track === 'principal');
}

export function isAvulso(course: Pick<AluraCourse, 'careers'>): boolean {
  return course.careers.includes(AVULSO);
}

export function isDone(
  course: Pick<AluraCourse, 'id'>,
  statuses: CourseStatuses,
): boolean {
  return statuses[course.id] === 'done';
}

/** Ordena por `order` sem alterar a lista recebida. */
function byOrder<T extends Pick<AluraCourse, 'order'>>(courses: T[]): T[] {
  return [...courses].sort((a, b) => a.order - b.order);
}

/** Uma entrada por parte, na ordem das partes, com os itens em `order`. */
export function coursesByPart(
  parts: Pick<Part, 'number' | 'title' | 'tone'>[],
  courses: AluraCourse[],
): PartCourses[] {
  const sorted = byOrder(courses);
  return parts.map(({ number, title, tone }) => {
    const own = sorted.filter((course) => course.partNumber === number);
    return {
      part: { number, title, tone },
      courses: mainCourses(own),
      support: own.filter((course) => course.track === 'apoio'),
    };
  });
}

/**
 * Soma das cargas, sem os itens que não informam. É null quando há itens e
 * nenhum informa a carga: "0h" diria outra coisa.
 */
export function sumHours(courses: Pick<AluraCourse, 'hours'>[]): number | null {
  const known = courses.flatMap(({ hours }) => (hours === null ? [] : [hours]));
  if (courses.length > 0 && known.length === 0) return null;
  return known.reduce((total, hours) => total + hours, 0);
}

/** Carga em texto: "12h" ou "carga não informada". */
export function formatHours(
  hours: number | null,
  labels: Labels['carga'],
): string {
  return hours === null
    ? labels.semCarga
    : fillTemplate(labels.horas, { horas: hours });
}

export function doneCount(
  courses: Pick<AluraCourse, 'id'>[],
  statuses: CourseStatuses,
): Count {
  return {
    done: courses.filter((course) => isDone(course, statuses)).length,
    total: courses.length,
  };
}

/**
 * Principais feitos de cada carreira, pelo slug. O campo `courses` da
 * carreira não serve de total, porque inclui os de apoio. Um item de duas
 * carreiras conta para as duas.
 */
export function careerCounts(
  careers: AluraCareer[],
  courses: AluraCourse[],
  statuses: CourseStatuses,
): Record<string, Count> {
  const main = mainCourses(courses);
  return Object.fromEntries(
    careers.map((career) => [
      career.slug,
      doneCount(
        main.filter((course) => course.careers.includes(career.name)),
        statuses,
      ),
    ]),
  );
}

/** Primeiro principal, pela ordem, que ainda não está Feito, ou null. */
export function nextCourse(
  courses: AluraCourse[],
  statuses: CourseStatuses,
): AluraCourse | null {
  return (
    byOrder(mainCourses(courses)).find((course) => !isDone(course, statuses)) ??
    null
  );
}

export type PartAluraSummary = { courses: number; hours: number | null };

/** Número da parte → quantos cursos principais e quantas horas. */
export function aluraSummaryByPart(
  courses: AluraCourse[],
): Record<string, PartAluraSummary> {
  const byPart = Map.groupBy(mainCourses(courses), (c) => c.partNumber);
  return Object.fromEntries(
    [...byPart].map(([number, items]) => [
      number,
      { courses: items.length, hours: sumHours(items) },
    ]),
  );
}

/** Um item de "Onde estudar". */
export type StudyItem = Pick<FreeResource, 'name' | 'url' | 'language'> & {
  /** null: não informada. Os materiais gratuitos não informam. */
  hours: number | null;
  /** Quem oferece o material gratuito; null para cursos da Alura. */
  provider: string | null;
  /** Curso de apoio da Alura. */
  support: boolean;
};

/**
 * id do tópico → onde estudar: cursos principais, de apoio e materiais
 * gratuitos cujo campo `topics` inclui o tópico, nessa ordem.
 */
export function studyByTopic(
  courses: AluraCourse[],
  free: FreeResource[],
): Record<string, StudyItem[]> {
  const sorted = byOrder(courses);
  const support = sorted.filter((course) => course.track === 'apoio');
  const items = [
    ...[...mainCourses(sorted), ...support].map((course) => ({
      topics: course.topics,
      item: {
        name: course.name,
        url: course.url,
        language: 'pt' as const,
        hours: course.hours,
        provider: null,
        support: course.track === 'apoio',
      },
    })),
    ...free.map(({ topics, name, url, language, provider }) => ({
      topics,
      item: { name, url, language, hours: null, provider, support: false },
    })),
  ];
  const byTopic: Record<string, StudyItem[]> = {};
  for (const { topics, item } of items) {
    for (const topic of topics) (byTopic[topic] ??= []).push(item);
  }
  return byTopic;
}

/** Materiais gratuitos por parte, na ordem das partes; as sem material saem. */
export function freeByPart(
  parts: Pick<Part, 'number' | 'title' | 'tone'>[],
  free: FreeResource[],
) {
  return parts
    .map(({ number, title, tone }) => ({
      part: { number, title, tone },
      items: free.filter((item) => item.partNumber === number),
    }))
    .filter(({ items }) => items.length > 0);
}

/** id da seção da parte em /alura, alvo do link "Ver cursos". */
export function aluraPartId(partNumber: string): string {
  return `parte-${partNumber}`;
}

/** id da linha do item, alvo do botão "Próximo curso". */
export function aluraCourseDomId(courseId: string): string {
  return `curso-${courseId}`;
}

/** Número da parte num hash "#parte-NN", ou null. */
export function partFromHash(hash: string): string | null {
  return /^#parte-(\d{2})$/.exec(hash)?.[1] ?? null;
}
