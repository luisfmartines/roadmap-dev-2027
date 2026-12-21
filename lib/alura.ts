import type { Count, CourseStatus } from './progress';
import {
  AVULSO,
  type AluraCareer,
  type AluraCourse,
  type Level,
  type Part,
  type Resource,
} from './schema';

/** Status salvos em progress.courses: id do item → status. */
export type CourseStatuses = Record<string, CourseStatus>;

/** Subtítulos de uma seção: os três níveis e, por último, os avulsos. */
export type CourseGroupKey = Level | 'avulsos';
export const COURSE_GROUPS: CourseGroupKey[] = [
  'jr',
  'pleno',
  'senior',
  'avulsos',
];

export type PartCourses = {
  part: Pick<Part, 'number' | 'title' | 'tone'>;
  courses: AluraCourse[];
};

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
  return parts.map(({ number, title, tone }) => ({
    part: { number, title, tone },
    courses: sorted.filter((course) => course.partNumber === number),
  }));
}

/** Itens de uma parte em Jr, Pleno, Sênior e Avulsos; grupos vazios saem. */
export function groupCourses(
  courses: AluraCourse[],
): { key: CourseGroupKey; courses: AluraCourse[] }[] {
  const sorted = byOrder(courses);
  return COURSE_GROUPS.map((key) => ({
    key,
    courses: sorted.filter((course) =>
      key === 'avulsos'
        ? isAvulso(course)
        : !isAvulso(course) && course.seniority === key,
    ),
  })).filter((group) => group.courses.length > 0);
}

/** Soma das cargas; itens sem carga (null) contam zero. */
export function sumHours(courses: Pick<AluraCourse, 'hours'>[]): number {
  return courses.reduce((total, course) => total + (course.hours ?? 0), 0);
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
 * Feitos de cada carreira, pelo slug. O total é o campo `courses` da
 * carreira; um item de duas carreiras conta para as duas.
 */
export function careerCounts(
  careers: AluraCareer[],
  courses: AluraCourse[],
  statuses: CourseStatuses,
): Record<string, Count> {
  return Object.fromEntries(
    careers.map((career) => [
      career.slug,
      {
        done: courses.filter(
          (course) =>
            course.careers.includes(career.name) && isDone(course, statuses),
        ).length,
        total: career.courses,
      },
    ]),
  );
}

/** Primeiro item, pela ordem, que ainda não está Feito; null se todos estão. */
export function nextCourse(
  courses: AluraCourse[],
  statuses: CourseStatuses,
): AluraCourse | null {
  return byOrder(courses).find((course) => !isDone(course, statuses)) ?? null;
}

export type PartAluraSummary = { courses: number; hours: number };

/** Número da parte → quantos itens da Alura e quantas horas. */
export function aluraSummaryByPart(
  courses: AluraCourse[],
): Record<string, PartAluraSummary> {
  const summary: Record<string, PartAluraSummary> = {};
  for (const course of courses) {
    const entry = (summary[course.partNumber] ??= { courses: 0, hours: 0 });
    entry.courses += 1;
    entry.hours += course.hours ?? 0;
  }
  return summary;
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

/**
 * Acha, nas partes e nos tópicos, o recurso de cada URL, na ordem pedida.
 * Lança se alguma URL não existir: o build falha em vez de sumir um cartão.
 */
export function resourcesByUrl(parts: Part[], urls: string[]): Resource[] {
  const all = parts.flatMap((part) => [
    ...part.resources,
    ...part.topics.flatMap((topic) => topic.resources),
  ]);
  return urls.map((url) => {
    const resource = all.find((item) => item.url === url);
    if (!resource) {
      throw new Error(`Recurso não encontrado em content/parts.ts: ${url}`);
    }
    return resource;
  });
}
