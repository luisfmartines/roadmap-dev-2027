import { z } from 'zod';

const text = z.string().min(1);
const httpsUrl = z.url({ protocol: /^https$/ });
const partNumber = z.string().regex(/^(0[1-9]|1[0-6])$/, 'use "01" a "16"');
/**
 * Fase da parte: 1 (entrar como júnior), 2 (crescer até pleno, à escolha) ou
 * "continua" (em paralelo, do começo ao fim).
 */
const phase = z.literal([1, 2, 'continua']);
/** Como a parte é chamada na tela; cada fase usa um rótulo só. */
const partLabel = z.enum(['Etapa', 'Módulo', 'Trilha']);
const LABEL_BY_PHASE = {
  1: 'Etapa',
  2: 'Módulo',
  continua: 'Trilha',
} as const;
/** Prioridades que só a fase 2 usa. */
const PHASE_2_PRIORITIES: ReadonlySet<string> = new Set([
  'escolha',
  'por último',
]);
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
const topicId = z
  .string()
  .regex(/^\d{2}(-[a-z0-9]+)+$/, 'use o formato "02-nestjs"');
/** Tópicos que um curso ou material cobre. Que existem é conferido em lib/content.ts. */
const coveredTopics = z
  .array(topicId)
  .min(1)
  .refine((ids) => new Set(ids).size === ids.length, 'tópico repetido');
/** Texto com marcadores {nome}, trocados por fillTemplate. Todos obrigatórios. */
const template = (...keys: string[]) =>
  text.refine(
    (value) => keys.every((key) => value.includes(`{${key}}`)),
    `use os marcadores ${keys.map((key) => `{${key}}`).join(', ')}`,
  );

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
      /** Só os principais, ex.: "43 cursos principais · 379h". */
      totais: template('itens', 'carga'),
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
      /** Resumo no botão da seção, só com os principais, ex.: "2 de 3 feitos · 34h". */
      resumo: template('feitos', 'total', 'carga'),
      /** Botão do bloco recolhido com os cursos de apoio. */
      apoio: text,
    }),
    cursos: z.strictObject({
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
    /** Bloco com content/gratuitos.ts, agrupado por parte. */
    gratuitos: z.strictObject({
      titulo: text,
      /** Ex.: "Harvard · inglês". */
      detalhe: template('origem', 'idioma'),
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
  /** Página "Etapas". */
  etapas: z.strictObject({
    descricao: text,
    /** Linha abaixo do título: o que faz avançar de etapa. */
    ritmo: text,
    /** Selo da etapa, ex.: "Etapa 02". */
    etapa: template('numero'),
    /** Selo da primeira etapa com item pendente. */
    agora: text,
    avance: text,
    /** Termo do link para a parte no roadmap. */
    parte: text,
    cursos: text,
    semCursos: text,
    entregavel: text,
    /** Progresso da etapa (tópicos e projeto), visível no cartão. */
    progresso: template('feitos', 'total'),
    /** aria-label da barra de progresso da etapa. */
    barra: template('etapa'),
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
    repositorio: text,
    entregavel: text,
    /** Lido após o nome de um link externo, para leitores de tela. */
    novaAba: text,
    /** Carga horária de um curso ou de uma soma. */
    carga: z.strictObject({
      /** Ex.: "12h". */
      horas: template('horas'),
      /** Quando nenhum item informa a carga. */
      semCarga: text,
    }),
    idiomas: z.strictObject({ pt: text, en: text }),
    /** Bloco "Onde estudar", no conteúdo de cada tópico. */
    estudo: z.strictObject({
      titulo: text,
      /** Origem dos cursos de content/alura.ts. */
      alura: text,
      /** Origem dos materiais de content/gratuitos.ts. */
      gratis: template('origem'),
      /** Marca dos cursos de apoio. */
      apoio: text,
    }),
    /** Resumo da Alura no nó da parte, no roadmap. */
    alura: z.strictObject({
      /** Só os principais, ex.: "3 cursos da Alura · 34h". */
      resumo: template('cursos', 'carga'),
      /** O mesmo quando a parte tem um curso só. */
      resumoUm: template('carga'),
      /** Link para a seção da parte em /alura. */
      ver: text,
    }),
    /** Título e contador de cada fase, no roadmap. */
    fases: z.strictObject({ 1: text, 2: text, continua: text }),
    /** Textos com o nome da parte, conforme o rótulo dela. */
    partes: z.record(
      partLabel,
      z.strictObject({
        /** Completa um link para leitores de tela, ex.: "da etapa 03". */
        de: template('parte'),
        /** Lido no nó quando todos os tópicos e o projeto estão feitos. */
        concluida: text,
      }),
    ),
    /** Aviso da trilha contínua, no roadmap. */
    trilha: z.strictObject({
      /** Link que abre o primeiro tópico da parte `topicsPart` da trilha. */
      verTopicos: text,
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
  id: topicId,
  code: z.string().regex(/^\d{2}\.([1-9]|1[0-3])$/, 'use o formato "02.3"'),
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
  /** O último diz quando o projeto está pronto. */
  requirements: z.array(text).min(4).max(10),
  stack: z.array(text).min(1),
  /** Onde o projeto vive: repositório novo ou o de outra parte. */
  repository: text,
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
    phase,
    label: partLabel,
    priority: z.enum([
      'crítico',
      'alto',
      'médio',
      'diferencial',
      'escolha',
      'por último',
    ]),
    resources: z.array(resourceSchema).min(2).max(4),
    topics: z.array(topicSchema).min(3).max(13),
    project: projectSchema,
  })
  .superRefine(({ number, phase, label, priority, topics }, ctx) => {
    if (label !== LABEL_BY_PHASE[phase]) {
      ctx.addIssue({
        code: 'custom',
        message: `esperado label "${LABEL_BY_PHASE[phase]}"`,
        path: ['label'],
      });
    }
    if (PHASE_2_PRIORITIES.has(priority) && phase !== 2) {
      ctx.addIssue({
        code: 'custom',
        message: `"${priority}" só vale na fase 2`,
        path: ['priority'],
      });
    }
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

    const number = String(index + 1).padStart(2, '0');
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
 * Prática que corre em paralelo às partes, de `fromPart` a `toPart`. Os
 * tópicos dela ficam na parte `topicsPart`, aberta por "Ver tópicos". Que as
 * três partes existem é conferido em lib/content.ts, junto com as partes.
 */
export const continuousTrackSchema = z
  .strictObject({
    title: text,
    summary: text,
    fromPart: partNumber,
    toPart: partNumber,
    topicsPart: partNumber,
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
    /** principal = fazer e contar no progresso; apoio = só se travar no tópico. */
    track: z.enum(['principal', 'apoio']),
    topics: coveredTopics,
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
 * carreiras conta para as duas) e o total de horas bate com a soma dos
 * principais, os únicos que contam no progresso.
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

    const sum = courses
      .filter((c) => c.track === 'principal')
      .reduce((total, c) => total + (c.hours ?? 0), 0);
    if (sum !== totalHours) {
      ctx.addIssue({
        code: 'custom',
        message: `total de horas ${totalHours}, mas a soma dos principais dá ${sum}`,
        path: ['totalHours'],
      });
    }
  });

/** Curso ou guia gratuito, fora da Alura (content/gratuitos.ts). */
export const freeResourceSchema = z.strictObject({
  id: slug,
  partNumber,
  name: text,
  provider: text,
  language: z.enum(['pt', 'en']),
  url: httpsUrl,
  topics: coveredTopics,
});

export const freeResourcesSchema = z
  .array(freeResourceSchema)
  .refine(
    (items) => new Set(items.map((item) => item.id)).size === items.length,
    'id de material repetido',
  )
  .refine(
    (items) => new Set(items.map((item) => item.url)).size === items.length,
    'URL de material repetida',
  );

export const certificationSchema = z.strictObject({
  name: text,
  price: text,
  priority: z.enum(['Alta', 'Média', 'Baixa', 'Cortar']),
  when: text,
  level,
  note: text,
});

/** Textos da aba Etapas (content/stages.ts). As partes vêm de parts.ts. */
export const stagePlanSchema = z.strictObject({
  phase1: z.strictObject({
    title: text,
    /** Avisos entre etapas: `after` é a etapa que vem antes do aviso. */
    milestones: z.array(z.strictObject({ after: partNumber, text })),
  }),
  phase2: z.strictObject({ title: text, summary: text }),
  continuous: z.strictObject({ title: text, summary: text }),
  rule: z.strictObject({ title: text, items: z.array(text).length(4) }),
});

export type Site = z.infer<typeof siteSchema>;
export type Level = z.infer<typeof level>;
export type Labels = Site['rotulos'];
export type Tab = Site['abas'][number];
export type LevelLabels = Labels['niveis'];
export type ProgressLabels = Labels['progresso'];
export type AluraLabels = Site['alura'];
export type StageLabels = Site['etapas'];
export type Tone = z.infer<typeof tone>;
export type Resource = z.infer<typeof resourceSchema>;
export type OgCache = z.infer<typeof ogCacheSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Part = z.infer<typeof partSchema>;
export type Phase = Part['phase'];
export type ContinuousTrack = z.infer<typeof continuousTrackSchema>;
export type AluraCourse = z.infer<typeof aluraCourseSchema>;
export type AluraCareer = z.infer<typeof aluraCareerSchema>;
export type FreeResource = z.infer<typeof freeResourceSchema>;
export type AluraCatalog = z.infer<typeof aluraCatalogSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type StagePlan = z.infer<typeof stagePlanSchema>;
/** Etapa da linha do tempo: uma parte da fase 1, montada em lib/stages.ts. */
export type Stage = Pick<Part, 'number' | 'title' | 'tone'> & {
  /** Título do projeto da parte. */
  deliverable: string;
  /** O "Pronto quando" do projeto; completa "Avance quando". */
  advanceWhen: string;
  /** Cursos principais da Alura da parte, na ordem de estudo. */
  courses: string[];
  /** Avisos logo depois da etapa. */
  milestones: string[];
};
