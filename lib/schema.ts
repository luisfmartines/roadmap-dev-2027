import { z } from 'zod';

const text = z.string().min(1);
const httpsUrl = z.url({ protocol: /^https$/ });
const partNumber = z.string().regex(/^(0\d|1[0-3])$/, 'use "00" a "13"');
const quarterId = z.enum(['Q1', 'Q2', 'Q3', 'Q4']);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug inválido');
/** Fase da carreira em que as vagas passam a cobrar o assunto. */
const level = z.enum(['jr', 'pleno', 'senior']);
/** Texto do selo de nível: sigla visível e nome completo para leitores de tela. */
const levelLabel = z.strictObject({ sigla: text, ariaLabel: text });

export const siteSchema = z
  .strictObject({
    titulo: text,
    subtitulo: text,
    abas: z
      .array(
        z.strictObject({
          id: slug,
          label: text,
          /** Rota interna da aba, ex.: "/" ou "/alura". */
          href: z.string().regex(/^\/([a-z0-9-]+)?$/, 'use "/" ou "/rota"'),
        }),
      )
      .length(3)
      .refine(
        (abas) => new Set(abas.map((aba) => aba.id)).size === abas.length,
        'id de aba repetido',
      )
      .refine(
        (abas) => new Set(abas.map((aba) => aba.href)).size === abas.length,
        'href de aba repetido',
      ),
    rotulos: z.strictObject({
      navegacao: text,
      /** Texto das páginas que ainda não têm conteúdo. */
      emBreve: text,
      projeto: text,
      /** Termos do detalhe do projeto. */
      requisitos: text,
      stack: text,
      entregavel: text,
      /** Lido após o nome de um link externo, para leitores de tela. */
      novaAba: text,
      niveis: z.strictObject({
        jr: levelLabel,
        pleno: levelLabel,
        senior: levelLabel,
      }),
    }),
  });

export const resourceSchema = z.strictObject({
  label: text,
  url: httpsUrl,
  kind: z.enum(['alura', 'doc', 'video', 'course', 'tool']),
  price: text.optional(),
});

export const topicSchema = z.strictObject({
  id: z.string().regex(/^\d{2}(-[a-z0-9]+)+$/, 'use o formato "02-nestjs"'),
  code: z.string().regex(/^\d{2}\.[1-8]$/, 'use o formato "02.3"'),
  title: text,
  side: z.enum(['left', 'right']),
  level,
  summary: text,
  tags: z.array(text).min(1),
  resources: z.array(resourceSchema).max(3),
});

export const projectSchema = z.strictObject({
  title: text,
  summary: text,
  requirements: z.array(text).min(4).max(6),
  stack: z.array(text).min(1),
  deliverable: text,
});

export const partSchema = z
  .strictObject({
    number: partNumber,
    slug,
    title: text.refine(
      (title) => title === title.toLocaleUpperCase('pt-BR'),
      'use caixa alta',
    ),
    summary: text,
    tone: z.enum([
      'navy',
      'amber',
      'violet',
      'green',
      'blue',
      'red',
      'teal',
      'sand',
    ]),
    quarter: quarterId,
    priority: z.enum(['crítico', 'alto', 'diferencial']),
    resources: z.array(resourceSchema).min(2).max(4),
    topics: z.array(topicSchema).min(4).max(8),
    project: projectSchema,
  })
  .superRefine(({ number, topics }, ctx) => {
    topics.forEach((topic, index) => {
      const code = `${number}.${index + 1}`;
      if (topic.code !== code) {
        ctx.addIssue({
          code: 'custom',
          message: `esperado code "${code}"`,
          path: ['topics', index, 'code'],
        });
      }
      if (!topic.id.startsWith(`${number}-`)) {
        ctx.addIssue({
          code: 'custom',
          message: `id deve começar com "${number}-"`,
          path: ['topics', index, 'id'],
        });
      }
    });
  });

/** Regras que só valem olhando o conjunto das partes. */
export const partsSchema = z.array(partSchema).superRefine((parts, ctx) => {
  const slugs = new Set<string>();
  const topicIds = new Set<string>();

  parts.forEach((part, index) => {
    const fail = (message: string, ...path: (string | number)[]) =>
      ctx.addIssue({ code: 'custom', message, path: [index, ...path] });

    const number = String(index).padStart(2, '0');
    if (part.number !== number) fail(`esperada a parte ${number}`, 'number');

    if (slugs.has(part.slug)) fail(`slug repetido: ${part.slug}`, 'slug');
    slugs.add(part.slug);

    if (parts[index - 1]?.tone === part.tone) {
      fail(`mesmo tom da parte anterior: ${part.tone}`, 'tone');
    }

    part.topics.forEach((topic, position) => {
      if (topicIds.has(topic.id)) {
        fail(`id repetido: ${topic.id}`, 'topics', position, 'id');
      }
      topicIds.add(topic.id);
    });
  });
});

export const aluraCourseSchema = z.strictObject({
  id: slug,
  partNumber,
  name: text,
  hours: text.optional(),
  url: httpsUrl,
});

export const certificationSchema = z.strictObject({
  name: text,
  price: text,
  priority: z.enum(['Alta', 'Média', 'Baixa', 'Cortar']),
  when: text,
  level,
  note: text,
});

export const quarterSchema = z.strictObject({
  id: quarterId,
  months: text,
  focus: text,
  partNumbers: z.array(partNumber),
  courses: z.array(text),
  deliverable: text,
  milestones: z.array(text),
});

export type Site = z.infer<typeof siteSchema>;
export type Level = z.infer<typeof level>;
export type Labels = Site['rotulos'];
export type Tab = Site['abas'][number];
export type LevelLabels = Labels['niveis'];
export type Resource = z.infer<typeof resourceSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Part = z.infer<typeof partSchema>;
export type AluraCourse = z.infer<typeof aluraCourseSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Quarter = z.infer<typeof quarterSchema>;
