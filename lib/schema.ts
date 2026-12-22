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

/** Assunto fora da Alura, com onde estudar. */
const gapItem = z.strictObject({
  nome: text,
  /** Ressalva curta, ex.: "só dentro do curso de Prometheus e Grafana". */
  detalhe: text.optional(),
  links: z.array(z.strictObject({ label: text, url: httpsUrl })).min(1),
});

export const siteSchema = z.strictObject({
  titulo: text,
  subtitulo: text,
  /** Resumo para buscadores e compartilhamento. */
  descricao: text,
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
    descricao: text,
    lead: text,
    /** Topo: totais, progresso geral e o botão "Próximo curso". */
    topo: z.strictObject({
      /** Ex.: "92 itens · 878h". */
      totais: template('itens', 'horas'),
      progresso: template('feitos', 'total'),
      /** aria-label da barra do progresso geral. */
      barra: text,
      proximo: text,
      /** Linha abaixo do botão com o item da vez, ex.: "1. Linux". */
      item: template('ordem', 'curso'),
      /** No lugar do botão quando todos os itens estão feitos. */
      tudoFeito: text,
    }),
    /** Bloco "Carreiras de origem". */
    carreiras: z.strictObject({
      titulo: text,
      /** Rótulo acima do nome da carreira principal. */
      principal: text,
      progresso: template('feitos', 'total'),
      /** aria-label da barra de uma carreira. */
      barra: template('carreira'),
    }),
    /** Seções por parte. */
    secoes: z.strictObject({
      /** Resumo no botão da seção, ex.: "2 de 6 feitos · 56h". */
      resumo: template('feitos', 'total', 'horas'),
      grupos: z.strictObject({
        jr: text,
        pleno: text,
        senior: text,
        avulsos: text,
      }),
    }),
    cursos: z.strictObject({
      /** Ex.: "12h". */
      horas: template('horas'),
      /** Carga quando o item não informa. */
      semCarga: text,
      /** Lido antes do número de ordem, para leitores de tela. */
      rotuloOrdem: text,
      /** aria-label do seletor de status de um item. */
      rotuloStatus: template('curso'),
      /** Selo de carreira e nível, ex.: "Node · N2". */
      selo: template('carreira', 'nivel'),
      /** Selo dos itens avulsos. */
      avulso: text,
      /** Lido antes dos selos, para leitores de tela. */
      rotuloSelo: text,
      /** Nome da carreira (como em content/alura.ts) → nome curto do selo. */
      siglas: z.record(text, text),
      opcoes: z.strictObject({ todo: text, doing: text, done: text }),
    }),
    /** Bloco "Trilha contínua de algoritmos"; título e resumo vêm de continuousTrack. */
    trilha: z.strictObject({
      /** Link externo para a lista de problemas. */
      praticar: text,
    }),
    /** Bloco "O que a Alura não cobre", abaixo das seções por parte. */
    naoCobre: z.strictObject({
      titulo: text,
      itens: z.array(gapItem).min(1),
      /** O que a Alura cobre só em parte. */
      parcial: z.strictObject({
        titulo: text,
        itens: z.array(gapItem).min(1),
      }),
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
    descricao: text,
    /** Ano do plano: antes dele, o Q1 fica em destaque; depois, nenhum. */
    ano: z.number().int().min(2000),
    /** Linha abaixo do título: o plano é o ritmo ideal, não um prazo. */
    ritmo: text,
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
    /** aria-label do botão de tema, ligado (aria-pressed) no escuro. */
    temaEscuro: text,
    /** Texto das páginas que ainda não têm conteúdo. */
    emBreve: text,
    projeto: text,
    /** Termos do detalhe do projeto. */
    requisitos: text,
    stack: text,
    entregavel: text,
    /** Lido após o nome de um link externo, para leitores de tela. */
    novaAba: text,
    /** Resumo da Alura no nó da parte, no roadmap. */
    alura: z.strictObject({
      /** Ex.: "6 cursos da Alura · 56h". */
      resumo: template('cursos', 'horas'),
      /** Link para a seção da parte em /alura. */
      ver: text,
      /** Completa o link para leitores de tela, ex.: "da parte 03". */
      verParte: template('parte'),
    }),
    /** Aviso da trilha contínua, no roadmap. */
    trilha: z.strictObject({
      /** Link que abre o primeiro tópico da última parte da trilha. */
      verTopicos: text,
      /** Completa o link para leitores de tela, ex.: "da parte 12". */
      verTopicosParte: template('parte'),
      /** Link externo para a lista de problemas. */
      praticar: text,
    }),
    /** Painel com o conteúdo do tópico: bottom sheet ou drawer. */
    painel: z.strictObject({
      verDetalhes: text,
      /** aria-label do botão; começa com o texto visível. */
      verDetalhesDe: template('titulo'),
      /** aria-label do botão de fechar. */
      fechar: text,
    }),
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

/**
 * Prática que corre em paralelo às partes, de `fromPart` a `toPart`. Que as
 * duas partes existem é conferido em lib/content.ts, junto com as partes.
 */
export const continuousTrackSchema = z
  .strictObject({
    title: text,
    summary: text,
    fromPart: partNumber,
    toPart: partNumber,
    url: httpsUrl,
  })
  .refine(({ fromPart, toPart }) => fromPart < toPart, {
    message: 'fromPart deve vir antes de toPart',
    path: ['toPart'],
  });

/** Nível dentro da carreira da Alura; "—" para itens avulsos. */
const careerLevel = z.enum(['Base', 'N1', 'N2', 'N3', '—']);

/** Valor de `careers` dos itens que não vêm de nenhuma carreira. */
export const AVULSO = 'Avulso';

export const aluraCourseSchema = z
  .strictObject({
    /** Posição na ordem de estudo, de 1 a N, sem buracos. */
    order: z.int().min(1),
    partNumber,
    /**
     * Chave em progress.courses. Vem do endereço da Alura e mantém as
     * maiúsculas dele (ex.: "banco-dados-aws-rds-dynamodB").
     */
    id: z
      .string()
      .regex(/^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$/, 'id de curso inválido'),
    name: text,
    /** Carga horária; null quando a Alura não informa (trilhas). */
    hours: z.number().positive().nullable(),
    /** Carreira(s) de origem, pelo nome, ou ["Avulso"]. */
    careers: z
      .array(text)
      .min(1)
      .refine((names) => new Set(names).size === names.length, {
        message: 'carreira repetida',
      }),
    careerLevel,
    seniority: level,
    checkpoint: z.boolean(),
    url: httpsUrl,
  })
  .refine(
    ({ careers, careerLevel }) =>
      careers.includes(AVULSO)
        ? careers.length === 1 && careerLevel === '—'
        : careerLevel !== '—',
    {
      message: 'use ["Avulso"] com nível "—", e "—" só em item avulso',
      path: ['careerLevel'],
    },
  );

export const aluraCareerSchema = z.strictObject({
  slug,
  name: text,
  url: httpsUrl,
  role: z.enum(['principal', 'complementar']),
  /** Quantos itens de aluraCourses vêm desta carreira. */
  courses: z.int().min(1),
  note: text,
});

/** Carreiras sem slug nem nome repetido e com exatamente uma principal. */
export const aluraCareersSchema = z
  .array(aluraCareerSchema)
  .refine(
    (careers) => new Set(careers.map((c) => c.slug)).size === careers.length,
    'slug de carreira repetido',
  )
  .refine(
    (careers) => new Set(careers.map((c) => c.name)).size === careers.length,
    'nome de carreira repetido',
  )
  .refine(
    (careers) => careers.filter((c) => c.role === 'principal').length === 1,
    'use exatamente uma carreira principal',
  );

/** Itens sem id nem URL repetidos, com order 1…N e as partes em sequência. */
export const aluraCoursesSchema = z
  .array(aluraCourseSchema)
  .refine(
    (courses) => new Set(courses.map((c) => c.id)).size === courses.length,
    'id de curso repetido',
  )
  .refine(
    (courses) => new Set(courses.map((c) => c.url)).size === courses.length,
    'URL de curso repetida',
  )
  .superRefine((courses, ctx) => {
    courses.forEach((course, index) => {
      if (course.order !== index + 1) {
        ctx.addIssue({
          code: 'custom',
          message: `esperado order ${index + 1}`,
          path: [index, 'order'],
        });
      }
      const previous = courses[index - 1];
      if (previous && previous.partNumber > course.partNumber) {
        ctx.addIssue({
          code: 'custom',
          message: `parte ${course.partNumber} depois da ${previous.partNumber}`,
          path: [index, 'partNumber'],
        });
      }
    });
  });

/**
 * content/alura.ts inteiro: as carreiras citadas nos itens existem, cada
 * carreira tem em `courses` o número de itens que vêm dela (um item de duas
 * carreiras conta para as duas) e o total de horas bate com a soma.
 */
export const aluraCatalogSchema = z
  .strictObject({
    careers: aluraCareersSchema,
    courses: aluraCoursesSchema,
    totalHours: z.number().min(0),
  })
  .superRefine(({ careers, courses, totalHours }, ctx) => {
    const names = new Set(careers.map((career) => career.name));
    courses.forEach((course, index) => {
      course.careers.forEach((name, position) => {
        if (name !== AVULSO && !names.has(name)) {
          ctx.addIssue({
            code: 'custom',
            message: `carreira inexistente: ${name}`,
            path: ['courses', index, 'careers', position],
          });
        }
      });
    });

    careers.forEach((career, index) => {
      const count = courses.filter((c) =>
        c.careers.includes(career.name),
      ).length;
      if (count !== career.courses) {
        ctx.addIssue({
          code: 'custom',
          message: `${career.name}: courses = ${career.courses}, mas há ${count} itens`,
          path: ['careers', index, 'courses'],
        });
      }
    });

    const sum = courses.reduce((total, c) => total + (c.hours ?? 0), 0);
    if (sum !== totalHours) {
      ctx.addIssue({
        code: 'custom',
        message: `total de horas ${totalHours}, mas a soma dá ${sum}`,
        path: ['totalHours'],
      });
    }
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
  tone,
  months: text,
  focus: text,
  partNumbers: z.array(partNumber).min(1),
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
export type ContinuousTrack = z.infer<typeof continuousTrackSchema>;
export type AluraCourse = z.infer<typeof aluraCourseSchema>;
export type AluraCareer = z.infer<typeof aluraCareerSchema>;
export type AluraCatalog = z.infer<typeof aluraCatalogSchema>;
export type Certification = z.infer<typeof certificationSchema>;
/** Trimestre como escrito em content/quarters.ts. */
export type QuarterContent = z.infer<typeof quarterSchema>;
/** Trimestre com os cursos da Alura das suas partes, derivados em lib/content.ts. */
export type Quarter = QuarterContent & { courses: string[] };
