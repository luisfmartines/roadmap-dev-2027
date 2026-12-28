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

/** Primeiro curso, na ordem da lista, que ainda não está Feito, ou null. */
export function nextCourse(
  courses: readonly CourseItem[],
  statuses: CourseStatuses,
): CourseItem | null {
  return courses.find((course) => !isDone(course, statuses)) ?? null;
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

/** id do card do curso, alvo do botão "Próximo curso". */
export function courseDomId(courseId: string): string {
  return `curso-${courseId}`;
}
