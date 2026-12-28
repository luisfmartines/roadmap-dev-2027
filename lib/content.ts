import { z } from 'zod';
import {
  aluraCareers as rawAluraCareers,
  aluraCourses as rawAluraCourses,
  aluraTotalHours as rawAluraTotalHours,
} from '@/content/alura';
import { certifications as rawCertifications } from '@/content/certifications';
import { freeResources as rawFreeResources } from '@/content/gratuitos';
import rawOgCache from '@/content/og-cache.json';
import {
  continuousTrack as rawContinuousTrack,
  parts as rawParts,
} from '@/content/parts';
import { site as rawSite } from '@/content/site';
import {
  continuousStage as rawContinuousStage,
  stages as rawStages,
} from '@/content/stages';
import { mainCourses } from './alura';
import { withOgImages } from './og';
import {
  aluraCatalogSchema,
  certificationSchema,
  continuousStageSchema,
  continuousTrackSchema,
  freeResourcesSchema,
  ogCacheSchema,
  partsSchema,
  siteSchema,
  stageSchema,
  type Stage,
} from './schema';

// Único ponto de leitura do conteúdo: se algo for inválido, o parse lança
// durante a pré-renderização e o build falha.
function load<T extends z.ZodType>(
  name: string,
  schema: T,
  data: unknown,
): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Conteúdo inválido em ${name}:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

export const site = load('content/site.ts', siteSchema, rawSite);
// Imagens de prévia geradas por scripts/fetch-og.ts (roda no prebuild).
export const ogCache = load('content/og-cache.json', ogCacheSchema, rawOgCache);
export const parts = withOgImages(
  load('content/parts.ts', partsSchema, rawParts),
  ogCache,
);
// A trilha contínua só pode citar partes que existem.
export const continuousTrack = load(
  'content/parts.ts (continuousTrack)',
  continuousTrackSchema.refine(
    ({ fromPart, toPart, topicsPart }) =>
      [fromPart, toPart, topicsPart].every((n) =>
        parts.some((part) => part.number === n),
      ),
    'fromPart, toPart e topicsPart devem ser partes existentes',
  ),
  rawContinuousTrack,
);
// Carreiras, itens e total de horas validados juntos: as regras cruzadas
// (carreira citada existe, contagem por carreira, soma das horas) dependem
// das três coisas.
const alura = load('content/alura.ts', aluraCatalogSchema, {
  careers: rawAluraCareers,
  courses: rawAluraCourses,
  totalHours: rawAluraTotalHours,
});
// Cursos e materiais gratuitos só podem citar tópicos que existem.
const topicIds = new Set(
  parts.flatMap((part) => part.topics.map((topic) => topic.id)),
);
function checkTopics<T extends { id: string; topics: string[] }>(
  name: string,
  items: T[],
): T[] {
  for (const { id, topics } of items) {
    const unknown = topics.filter((topic) => !topicIds.has(topic));
    if (unknown.length > 0) {
      throw new Error(
        `Conteúdo inválido em ${name}: ${id} cita tópico inexistente: ${unknown.join(', ')}`,
      );
    }
  }
  return items;
}
export const aluraCourses = checkTopics('content/alura.ts', alura.courses);
export const aluraCareers = alura.careers;
export const aluraTotalHours = alura.totalHours;
/** Cursos e guias gratuitos, fora da Alura. */
export const freeResources = checkTopics(
  'content/gratuitos.ts',
  load('content/gratuitos.ts', freeResourcesSchema, rawFreeResources),
);
export const certifications = load(
  'content/certifications.ts',
  z.array(certificationSchema),
  rawCertifications,
);
// Cursos de cada etapa: os principais da Alura das partes da etapa, na ordem de estudo.
// Sem cursos em content/alura.ts, a lista fica vazia.
export const stages: Stage[] = load(
  'content/stages.ts',
  z.array(stageSchema),
  rawStages,
).map((stage) => ({
  ...stage,
  courses: mainCourses(aluraCourses)
    .filter((course) => stage.partNumbers.includes(course.partNumber))
    .map((course) => course.name),
}));
export const continuousStage = load(
  'content/stages.ts (continuousStage)',
  continuousStageSchema,
  rawContinuousStage,
);
