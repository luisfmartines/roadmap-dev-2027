import type { Count, CourseStatus } from './progress';
import type { CourseItem, Part } from './schema';

/** Status salvos em progress.courses: id do item → status. */
export type CourseStatuses = Record<string, CourseStatus>;

/** Filtro de origem da aba Cursos. "todos" é o padrão e não vai para a URL. */
export const COURSE_ORIGINS = ['todos', 'alura', 'gratuitos'] as const;
export type CourseOrigin = (typeof COURSE_ORIGINS)[number];

/** O curso aparece com este filtro? */
export function matchesOrigin(
  course: Pick<CourseItem, 'source'>,
  origin: CourseOrigin,
): boolean {
  if (origin === 'todos') return true;
  return course.source === (origin === 'alura' ? 'alura' : 'gratuito');
}

/** O que os títulos de parte usam. */
export type CoursePart = Pick<Part, 'number' | 'title' | 'tone'>;

export function isDone(
  course: Pick<CourseItem, 'id'>,
  statuses: CourseStatuses,
): boolean {
  return statuses[course.id] === 'done';
}

export function doneCount(
  courses: readonly Pick<CourseItem, 'id'>[],
  statuses: CourseStatuses,
): Count {
  return {
    done: courses.filter((course) => isDone(course, statuses)).length,
    total: courses.length,
  };
}

/** O curso da vez; `doing` diz se ele já está Em andamento. */
export type CurrentCourse = { course: CourseItem; doing: boolean };

/**
 * Curso do cartão "Próximo curso": o primeiro Em andamento, em qualquer fase,
 * ou o primeiro A fazer da fase 1; null se não houver nenhum dos dois.
 * `courses` é a lista inteira, na ordem do plano. A parte dele é a "parte
 * atual", a que abre sozinha na lista.
 */
export function currentCourse(
  courses: readonly CourseItem[],
  statuses: CourseStatuses,
): CurrentCourse | null {
  const doing = courses.find(({ id }) => statuses[id] === 'doing');
  if (doing) return { course: doing, doing: true };
  const todo = courses.find(
    ({ id, phase }) => phase === 1 && (statuses[id] ?? 'todo') === 'todo',
  );
  return todo ? { course: todo, doing: false } : null;
}

/** Soma das cargas informadas. Os gratuitos não informam e ficam de fora. */
export function sumHours(courses: readonly Pick<CourseItem, 'hours'>[]) {
  return courses.reduce((total, { hours }) => total + (hours ?? 0), 0);
}

/** Resumo dos cursos de uma parte, no nó dela no roadmap. */
export type PartCourseSummary = { courses: number; hours: number };

/** id da seção da parte em /alura, alvo do link "Ver cursos". */
export function coursePartId(partNumber: string): string {
  return `parte-${partNumber}`;
}

/** Parte pedida no endereço ("#parte-03" → "03"), ou null. */
export function partFromHash(hash: string): string | null {
  return /^#parte-(\d{2})$/.exec(hash)?.[1] ?? null;
}

/** id do card do curso, alvo do cartão "Próximo curso". */
export function courseDomId(courseId: string): string {
  return `curso-${courseId}`;
}
