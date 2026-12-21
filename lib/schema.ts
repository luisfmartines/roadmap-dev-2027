import { z } from 'zod';

const text = z.string().min(1);
const httpsUrl = z.url({ protocol: /^https$/ });
const partNumber = z.string().regex(/^(0\d|1[0-3])$/, 'use "00" a "13"');
const quarterId = z.enum(['Q1', 'Q2', 'Q3', 'Q4']);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug inválido');
/** Cor de destaque, ligada às variáveis --<tom>-100/600 do globals.css. */
const tone = z.enum([
  'navy',
  'amber',
  'violet',
  'green',
  'blue',
  'red',
  'teal',
  'sand',
]);
/** Fase da carreira em que as vagas passam a cobrar o assunto. */
const level = z.enum(['jr', 'pleno', 'senior']);
/** Texto do selo de nível: sigla visível e nome completo para leitores de tela. */
const levelLabel = z.strictObject({ sigla: text, ariaLabel: text });
/** Texto com marcadores {nome}, trocados por fillTemplate. Todos obrigatórios. */
const template = (...keys: string[]) =>
  text.refine(
    (value) => keys.every((key) => value.includes(`{${key}}`)),
    `use os marcadores ${keys.map((key) => `{${key}}`).join(', ')}`,
  );

export const siteSchema = z.strictObject({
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
  /** Página "Estude na Alura". */
  alura: z.strictObject({
    lead: text,
    /** Bloco "Sua carreira", logo abaixo do lead. */
    carreira: z.strictObject({
      titulo: text,
      /** Rótulo acima do nome da carreira principal. */
      principal: text,
      complementares: text,
      /** Texto do link para a carreira principal. */
      abrir: text,
    }),
    cursos: z.strictObject({
      /** Cabeçalhos da tabela; no celular, rótulos dentro do cartão. */
      curso: text,
      carga: text,
      status: text,
      /** Célula de carga quando o curso não informa. */
      semCarga: text,
      /** Parte sem curso na Alura. */
      semCursos: text,
      /** aria-label do seletor de status de um curso. */
      rotuloStatus: template('curso'),
      /** Selo de carreira de origem e nível, ex.: "Back-End Node.js · N2". */
      selo: template('carreira', 'nivel'),
      /** Nome da coluna do selo para leitores de tela, antes do texto. */
      rotuloSelo: text,
      opcoes: z.strictObject({ todo: text, doing: text, done: text }),
    }),
    /** Bloco "O que a Alura não cobre", abaixo das seções por parte. */
    naoCobre: z.strictObject({
      titulo: text,
      itens: z.array(text).min(1),
      nota: text,
    }),
    complementos: z.strictObject({
      titulo: text,
      /** URLs de recursos que já existem em content/parts.ts. */
      urls: z
        .array(httpsUrl)
        .min(1)
        .refine((urls) => new Set(urls).size === urls.length, 'URL repetida'),
    }),
    certificacoes: z.strictObject({
      titulo: text,
      nome: text,
      preco: text,
      prioridade: text,
      quando: text,
    }),
    rodape: text,
  }),
  /** Página "Trimestres 2027". */
  trimestres: z.strictObject({
    /** Ano do plano: antes dele, o Q1 fica em destaque; depois, nenhum. */
    ano: z.number().int().min(2000),
    faixa: text,
    agora: text,
    foco: text,
    partes: text,
    cursos: text,
    semCursos: text,
    entregavel: text,
    marcos: text,
    /** Progresso das partes vinculadas, visível no cartão. */
    progresso: template('feitos', 'total'),
    /** aria-label da barra de progresso do trimestre. */
    barra: template('trimestre'),
  }),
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
    progresso: z.strictObject({
      /** aria-label do checkbox de tópico e de projeto. */
      marcarFeito: template('titulo'),
      resumo: template('feitos', 'total', 'projetosFeitos', 'projetos'),
      /** Um item do progresso por nível, ex.: "Jr 12/40". */
      porNivel: template('nivel', 'feitos', 'total'),
      barraTotal: text,
      /** Lido no nó da parte quando todos os tópicos e o projeto estão feitos. */
      parteConcluida: text,
      filtro: z.strictObject({
        rotulo: text,
        todos: text,
        jr: text,
        pleno: text,
        senior: text,
      }),
      zerar: z.strictObject({
        botao: text,
        titulo: text,
        texto: text,
        confirmar: text,
        cancelar: text,
        aviso: text,
      }),
    }),
  }),
});

export const resourceSchema = z.strictObject({
  label: text,
  url: httpsUrl,
  kind: z.enum(['alura', 'doc', 'video', 'course', 'tool']),
  price: text.optional(),
});

/**
 * content/og-cache.json, gerado por scripts/fetch-og.ts: URL do recurso →
 * imagem de prévia (null quando a página não tem ou a busca falhou).
 */
export const ogCacheSchema = z.record(
  httpsUrl,
  z.strictObject({
    image: httpsUrl.nullable(),
    fetchedAt: z.iso.datetime(),
  }),
);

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
    tone,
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

/** Nível dentro da carreira da Alura; "—" para cursos avulsos. */
const careerLevel = z.enum(['Base', 'N1', 'N2', 'N3', '—']);

export const aluraCourseSchema = z
  .strictObject({
    id: slug,
    partNumber,
    name: text,
    hours: text.optional(),
    url: httpsUrl,
    /** Carreira de origem do curso, ou "Avulso". */
    career: text,
    careerLevel,
  })
  .refine(
    ({ career, careerLevel }) =>
      (career === 'Avulso') === (careerLevel === '—'),
    {
      message: 'use nível "—" só (e sempre) em curso avulso',
      path: ['careerLevel'],
    },
  );

export const aluraCareerSchema = z.strictObject({
  slug,
  name: text,
  url: httpsUrl,
  role: z.enum(['principal', 'complementar']),
  note: text,
});

/** Carreiras sem slug repetido e com exatamente uma principal. */
export const aluraCareersSchema = z
  .array(aluraCareerSchema)
  .refine(
    (careers) => new Set(careers.map((c) => c.slug)).size === careers.length,
    'slug de carreira repetido',
  )
  .refine(
    (careers) => careers.filter((c) => c.role === 'principal').length === 1,
    'use exatamente uma carreira principal',
  );

/** Cursos sem id nem URL repetidos. */
export const aluraCoursesSchema = z
  .array(aluraCourseSchema)
  .refine(
    (courses) => new Set(courses.map((c) => c.id)).size === courses.length,
    'id de curso repetido',
  )
  .refine(
    (courses) => new Set(courses.map((c) => c.url)).size === courses.length,
    'URL de curso repetida',
  );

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
  tone,
  months: text,
  focus: text,
  partNumbers: z.array(partNumber).min(1),
  courses: z.array(text),
  deliverable: text,
  milestones: z.array(text),
});

export type Site = z.infer<typeof siteSchema>;
export type Level = z.infer<typeof level>;
export type Labels = Site['rotulos'];
export type Tab = Site['abas'][number];
export type LevelLabels = Labels['niveis'];
export type ProgressLabels = Labels['progresso'];
export type AluraLabels = Site['alura'];
export type QuarterLabels = Site['trimestres'];
export type Tone = z.infer<typeof tone>;
export type Resource = z.infer<typeof resourceSchema>;
export type OgCache = z.infer<typeof ogCacheSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Part = z.infer<typeof partSchema>;
export type AluraCourse = z.infer<typeof aluraCourseSchema>;
export type AluraCareer = z.infer<typeof aluraCareerSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Quarter = z.infer<typeof quarterSchema>;
