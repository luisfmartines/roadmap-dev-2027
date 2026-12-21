import { z } from 'zod';
import {
  aluraCareers as rawAluraCareers,
  aluraCourses as rawAluraCourses,
  aluraTotalHours as rawAluraTotalHours,
} from '@/content/alura';
import { certifications as rawCertifications } from '@/content/certifications';
import rawOgCache from '@/content/og-cache.json';
import { parts as rawParts } from '@/content/parts';
import { quarters as rawQuarters } from '@/content/quarters';
import { site as rawSite } from '@/content/site';
import { resourcesByUrl } from './alura';
import { withOgImages } from './og';
import {
  aluraCatalogSchema,
  certificationSchema,
  ogCacheSchema,
  partsSchema,
  quarterSchema,
  siteSchema,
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
// Carreiras, itens e total de horas validados juntos: as regras cruzadas
// (carreira citada existe, contagem por carreira, soma das horas) dependem
// das três coisas.
const alura = load('content/alura.ts', aluraCatalogSchema, {
  careers: rawAluraCareers,
  courses: rawAluraCourses,
  totalHours: rawAluraTotalHours,
});
export const aluraCourses = alura.courses;
export const aluraCareers = alura.careers;
export const aluraTotalHours = alura.totalHours;
export const certifications = load(
  'content/certifications.ts',
  z.array(certificationSchema),
  rawCertifications,
);
export const quarters = load(
  'content/quarters.ts',
  z.array(quarterSchema),
  rawQuarters,
);

/** Cartões de "Complementos gratuitos", lidos de content/parts.ts. */
export const freeResources = resourcesByUrl(
  parts,
  site.alura.complementos.urls,
);
