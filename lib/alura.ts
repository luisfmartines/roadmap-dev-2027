import type { AluraCourse, Part, Resource } from './schema';

export type PartCourses = {
  part: Pick<Part, 'number' | 'title' | 'tone'>;
  courses: AluraCourse[];
};

/** Uma entrada por parte, na ordem das partes, com os cursos de cada uma. */
export function coursesByPart(
  parts: Part[],
  courses: AluraCourse[],
): PartCourses[] {
  return parts.map(({ number, title, tone }) => ({
    part: { number, title, tone },
    courses: courses.filter((course) => course.partNumber === number),
  }));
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
