import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { aluraCourses } from '@/content/alura';
import type { Level, Part, Topic } from './schema';
import { BACKUP_KEY, STORAGE_KEY } from './storageKey';
import { THEMES, type Theme } from './theme';

export { BACKUP_KEY, STORAGE_KEY };
// Reexportado: os componentes de cliente já importam daqui.
export { fillTemplate } from './template';

export const LEVEL_FILTERS = ['todos', 'jr', 'pleno', 'senior'] as const;
export type LevelFilter = (typeof LEVEL_FILTERS)[number];
export type CourseStatus = 'todo' | 'doing' | 'done';

export type Progress = {
  /** id do tópico → feito. */
  topics: Record<string, boolean>;
  /** Número da parte ("01"…"16") → projeto feito. */
  projects: Record<string, boolean>;
  courses: Record<string, CourseStatus>;
  /** Nível em destaque no roadmap. */
  filter: LevelFilter;
  /** Tema escolhido; sem escolha, vale o do sistema. */
  theme?: Theme;
};

// Cada campo inválido cai no padrão sozinho: um curso corrompido não apaga
// os tópicos marcados.
const progressSchema = z.object({
  topics: z.record(z.string(), z.boolean()).catch({}),
  projects: z.record(z.string(), z.boolean()).catch({}),
  courses: z.record(z.string(), z.enum(['todo', 'doing', 'done'])).catch({}),
  filter: z.enum(LEVEL_FILTERS).catch('todos'),
  theme: z.enum(THEMES).optional().catch(undefined),
});

export function emptyProgress(): Progress {
  return { topics: {}, projects: {}, courses: {}, filter: 'todos' };
}

// ——— Migração do formato salvo ———
//
// A chave continua "roadmap:v1"; o formato do dado é marcado por
// `schemaVersion`. Sem ele (ou com um valor que não é número), o dado é da
// numeração antiga das partes (v1) e passa por v1 → v2 → v4; com 2, só por
// v2 → v4; com 3, por v3 → v4. O dado antigo é copiado para BACKUP_KEY e o
// resultado é gravado com schemaVersion 4, então a migração roda uma vez só.

export const PROGRESS_SCHEMA_VERSION = 4;

/**
 * Renumeração das partes da v1 para a v2. Aplicada a cada id uma vez só, sem
 * encadear: o antigo 08- vira 09-, e não 10-.
 */
const PART_RENUMBERING: Readonly<Record<string, string>> = {
  '11': '07',
  '08': '09',
  '09': '10',
  '10': '11',
};

/**
 * Tópicos da v1 que não existem mais: a antiga parte 07 (Next.js, que virou
 * um tópico da parte 01) e o tópico de Amazon Bedrock. Ids da v1.
 */
const REMOVED_V1_TOPICS: ReadonlySet<string> = new Set([
  '07-app-router-server-components',
  '07-data-fetching-cache',
  '07-route-handlers-server-actions',
  '07-autenticacao',
  '07-seo-metadata',
  '07-deploy-vercel',
  '10-amazon-bedrock',
]);

/** Projetos da v1 que não existem mais: o blog da antiga parte 07. */
const REMOVED_V1_PROJECTS: ReadonlySet<string> = new Set(['07']);

/**
 * Tópicos que mudaram de id na v2 além do número da parte (ids da v1 → v2).
 * Os dois primeiros viraram um tópico só: fica feito se qualquer um estava.
 */
const RENAMED_V1_TOPICS: Readonly<Record<string, string>> = {
  '01-componentes-props-estado': '01-componentes-hooks-estado',
  '01-hooks-regras': '01-componentes-hooks-estado',
  '02-nestjs': '02-express-nestjs',
  '04-playwright-e2e': '04-e2e-cypress-playwright',
  '12-comunicar-raciocinio': '12-entrevistas-simuladas-ingles',
  '13-agil-code-review-mentoria': '13-agil-code-review',
  '13-produto-discovery': '13-lideranca-mentoria-produto',
};

function renumberPart(number: string): string {
  return PART_RENUMBERING[number] ?? number;
}

/** Id de tópico da v1 → v2, ou null se o tópico não existe mais. */
function migrateTopicId(id: string): string | null {
  if (REMOVED_V1_TOPICS.has(id)) return null;
  const renamed = RENAMED_V1_TOPICS[id];
  if (renamed) return renamed;
  const match = /^(\d{2})-(.+)$/.exec(id);
  return match ? `${renumberPart(match[1]!)}-${match[2]}` : id;
}

/**
 * Progresso da v1 → v2: troca os ids dos tópicos e os números dos projetos e
 * descarta o que não existe mais. Função pura; cursos, filtro e tema não
 * mudam.
 */
export function migrateProgressV1(progress: Progress): Progress {
  const topics: Record<string, boolean> = {};
  for (const [id, done] of Object.entries(progress.topics)) {
    const next = migrateTopicId(id);
    // Tópico que juntou dois: vale o status mais avançado (feito ganha).
    if (next && done) topics[next] = true;
  }
  const projects: Record<string, boolean> = {};
  for (const [number, done] of Object.entries(progress.projects)) {
    if (REMOVED_V1_PROJECTS.has(number) || !done) continue;
    projects[renumberPart(number)] = true;
  }
  return { ...progress, topics, projects };
}

/**
 * Tópicos da v2 (a do site publicado) que continuam na v4: o "Mapa de
 * progresso A" de docs/conteudo-v4.md. Os que não estão aqui saíram.
 */
export const V2_TO_V4_TOPICS: Readonly<Record<string, string>> = {
  '00-desenvolvimento-com-ia': '01-desenvolvimento-com-ia',
  '00-git-pull-requests': '01-git-pull-requests',
  '00-terminal-linux': '01-terminal-linux',
  '00-typescript-estrito': '04-typescript-estrito',
  '01-componentes-hooks-estado': '04-componentes-hooks-estado',
  '01-formularios-validacao': '04-formularios-validacao',
  '01-react-query': '04-react-query',
  '02-autenticacao-autorizacao': '02-autenticacao-autorizacao',
  '02-design-apis-rest': '02-design-apis-rest',
  '02-erros-logs': '03-erros-logs',
  '03-indices-explain': '09-indices-explain',
  '03-modelagem-relacional': '02-modelagem-relacional',
  '03-sql-avancado': '09-sql-avancado',
  '03-transacoes-locks': '09-transacoes-locks',
  '04-testcontainers': '09-testcontainers',
  '05-docker-compose': '03-docker-compose',
  '05-dockerfile-multi-stage': '03-dockerfile-multi-stage',
  '05-github-actions': '03-github-actions',
  '05-kubernetes-basico': '14-kubernetes-basico',
  '05-logs-metricas-health-checks': '03-logs-metricas-health-checks',
  '05-variaveis-segredos': '03-variaveis-segredos',
  '06-ecs-fargate': '03-ecs-fargate',
  '06-iam': '03-iam',
  '06-rds-dynamodb': '11-banco-producao',
  '06-s3': '11-s3',
  '06-terraform-cdk': '11-terraform',
  '07-filas-sqs-rabbitmq': '11-filas-sqs',
  '07-resiliencia': '12-resiliencia',
  '09-fastapi': '02-fastapi',
  '09-pydantic': '02-pydantic',
  '09-pytest': '01-pytest',
  '09-python-moderno': '01-python-moderno',
  '09-sqlalchemy-alembic': '02-sqlalchemy-alembic',
  '09-uv-empacotamento-docker': '01-uv-ruff',
  '10-chunking-busca-hibrida': '12-chunking-busca-hibrida',
  '10-embeddings': '05-embeddings',
  '10-evals-ci': '07-evals-ci',
  '10-evals-golden-set': '07-evals-golden-set',
  '10-prompting-structured-output': '05-saida-estruturada',
  '10-reranking-citacoes': '05-reranking-citacoes',
  '10-tokens-contexto-custo': '05-tokens-contexto-custo',
  '10-vector-databases-pgvector': '05-vector-databases-pgvector',
  '11-agentes-multiagente': '06-agentes-multiagente',
  '11-agentes-producao': '06-agentes-producao',
  '11-avaliacao-agentes': '07-avaliacao-agentes',
  '11-guardrails-prompt-injection': '06-guardrails-prompt-injection',
  '11-langgraph': '06-langgraph',
  '11-mcp': '06-mcp',
  '11-observabilidade-llm': '07-observabilidade-llm',
  '11-tool-calling': '06-tool-calling',
  '12-arrays-hash-two-pointers': '15-arrays-hash-two-pointers',
  '12-entrevistas-simuladas-ingles': '15-entrevistas-simuladas',
  '12-grafos-bfs-dfs': '15-grafos-bfs-dfs',
  '12-pilhas-filas-arvores': '15-pilhas-filas-arvores',
  '12-system-design-cache-filas-lb': '12-system-design-cache-filas-lb',
  '13-adrs-trade-offs': '12-adrs-trade-offs',
  '13-clean-code-solid': '09-clean-code-solid',
  '13-curriculo-linkedin-portfolio': '16-curriculo-linkedin-portfolio',
};

/** O mesmo a partir da v3: o "Mapa de progresso B" de docs/conteudo-v4.md. */
export const V3_TO_V4_TOPICS: Readonly<Record<string, string>> = {
  '00-desenvolvimento-com-ia': '01-desenvolvimento-com-ia',
  '00-git-pull-requests': '01-git-pull-requests',
  '00-terminal-linux': '01-terminal-linux',
  '00-variaveis-segredos': '03-variaveis-segredos',
  '01-classes-dataclasses': '01-classes-dataclasses',
  '01-fundamentos-python': '01-fundamentos-python',
  '01-python-moderno': '01-python-moderno',
  '01-uv-ruff': '01-uv-ruff',
  '02-indices-explain': '09-indices-explain',
  '02-modelagem-relacional': '02-modelagem-relacional',
  '02-select-join-group': '02-select-join-group',
  '02-sql-avancado': '09-sql-avancado',
  '02-sql-parametros': '02-sql-parametros',
  '02-transacoes-locks': '09-transacoes-locks',
  '03-autenticacao-autorizacao': '02-autenticacao-autorizacao',
  '03-design-apis-rest': '02-design-apis-rest',
  '03-erros-logs': '03-erros-logs',
  '03-fastapi': '02-fastapi',
  '03-pydantic': '02-pydantic',
  '03-pytest': '01-pytest',
  '03-sqlalchemy-alembic': '02-sqlalchemy-alembic',
  '03-webhooks': '08-webhooks',
  '04-apis-llm': '05-apis-llm',
  '04-erros-retry-limites': '05-erros-retry-limites',
  '04-privacidade-dados': '05-privacidade-dados',
  '04-prompt-engineering': '05-prompt-engineering',
  '04-saida-estruturada': '05-saida-estruturada',
  '04-tokens-contexto-custo': '05-tokens-contexto-custo',
  '05-avaliacao-rag': '07-avaliacao-rag',
  '05-chunking-busca-hibrida': '12-chunking-busca-hibrida',
  '05-embeddings': '05-embeddings',
  '05-ingestao-chunking': '05-ingestao-chunking',
  '05-rag-langchain': '05-rag-langchain',
  '05-rag-sem-framework': '05-rag-sem-framework',
  '05-reranking-citacoes': '05-reranking-citacoes',
  '05-vector-databases-pgvector': '05-vector-databases-pgvector',
  '06-banco-producao': '11-banco-producao',
  '06-docker-compose': '03-docker-compose',
  '06-dockerfile-multi-stage': '03-dockerfile-multi-stage',
  '06-ecs-fargate': '03-ecs-fargate',
  '06-github-actions': '03-github-actions',
  '06-iam': '03-iam',
  '06-logs-metricas-health-checks': '03-logs-metricas-health-checks',
  '06-s3': '11-s3',
  '07-chat-streaming': '05-chat-streaming',
  '07-componentes-hooks-estado': '04-componentes-hooks-estado',
  '07-estados-ia': '04-estados-ia',
  '07-formularios-validacao': '04-formularios-validacao',
  '07-react-query': '04-react-query',
  '07-typescript-estrito': '04-typescript-estrito',
  '08-agentes-multiagente': '06-agentes-multiagente',
  '08-agentes-producao': '06-agentes-producao',
  '08-aprovacao-humana': '06-aprovacao-humana',
  '08-erros-ferramentas': '06-erros-ferramentas',
  '08-langgraph': '06-langgraph',
  '08-mcp': '06-mcp',
  '08-n8n': '08-n8n',
  '08-tool-calling': '06-tool-calling',
  '09-avaliacao-agentes': '07-avaliacao-agentes',
  '09-evals-ci': '07-evals-ci',
  '09-evals-golden-set': '07-evals-golden-set',
  '09-guardrails-prompt-injection': '06-guardrails-prompt-injection',
  '09-lgpd': '10-lgpd',
  '09-llm-as-judge': '07-llm-as-judge',
  '09-observabilidade-llm': '07-observabilidade-llm',
  '09-permissoes-ferramentas': '10-permissoes-ferramentas',
  '10-arrays-hash-two-pointers': '15-arrays-hash-two-pointers',
  '10-entrevistas-simuladas': '15-entrevistas-simuladas',
  '10-grafos-bfs-dfs': '15-grafos-bfs-dfs',
  '10-pilhas-filas-arvores': '15-pilhas-filas-arvores',
  '11-candidaturas': '16-candidaturas',
  '11-curriculo-linkedin-portfolio': '16-curriculo-linkedin-portfolio',
  '11-estudo-de-caso': '16-estudo-de-caso',
};

/**
 * Troca os ids dos tópicos pelo mapa e descarta os que saíram. O número da
 * parte passou a ser de outro assunto e os mapas não citam projetos: nenhuma
 * marca de projeto continua. Cursos e tema não mudam.
 */
function migrateToV4(
  progress: Progress,
  map: Readonly<Record<string, string>>,
): Progress {
  const topics: Record<string, boolean> = {};
  for (const [id, done] of Object.entries(progress.topics)) {
    const next = map[id];
    if (next && done) topics[next] = true;
  }
  return { ...progress, topics, projects: {} };
}

/**
 * Progresso da v2 → v4. O filtro "senior" vira "todos", porque não há mais
 * tópico Sênior e o chip some.
 */
export function migrateProgressV2(progress: Progress): Progress {
  const filter = progress.filter === 'senior' ? 'todos' : progress.filter;
  return { ...migrateToV4(progress, V2_TO_V4_TOPICS), filter };
}

/** Progresso da v3 → v4. */
export function migrateProgressV3(progress: Progress): Progress {
  return migrateToV4(progress, V3_TO_V4_TOPICS);
}

/**
 * Descarta de `courses` os ids que não estão em `courseIds` (itens que saíram
 * de content/alura.ts); os que continuam mantêm o status. Devolve o mesmo
 * objeto quando não há nada a descartar.
 */
export function pruneCourses(
  progress: Progress,
  courseIds: ReadonlySet<string>,
): Progress {
  const entries = Object.entries(progress.courses);
  const kept = entries.filter(([id]) => courseIds.has(id));
  if (kept.length === entries.length) return progress;
  return { ...progress, courses: Object.fromEntries(kept) };
}

/** Estado → JSON do storage, já marcado com a versão atual do formato. */
export function serializeProgress(progress: Progress): string {
  return JSON.stringify({
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    ...progress,
  });
}

/**
 * JSON do storage → estado, migrando dados antigos e, com `courseIds`,
 * descartando cursos que não existem mais. `migrated` diz se o resultado
 * precisa ser gravado de volta; `upgraded`, se o dado era de um formato
 * anterior e merece cópia antes disso. Qualquer coisa inválida vira estado vazio,
 * sem migração.
 */
export function loadProgress(
  raw: string | null,
  courseIds?: ReadonlySet<string>,
): {
  progress: Progress;
  migrated: boolean;
  upgraded: boolean;
} {
  const empty = { progress: emptyProgress(), migrated: false, upgraded: false };
  if (!raw) return empty;
  try {
    const data: unknown = JSON.parse(raw);
    const result = progressSchema.safeParse(data);
    if (!result.success) return empty;
    const saved =
      typeof data === 'object' && data !== null && 'schemaVersion' in data
        ? data.schemaVersion
        : undefined;
    const version = typeof saved === 'number' ? saved : 1;
    const upgraded = version < PROGRESS_SCHEMA_VERSION;
    let progress = result.data;
    if (upgraded) {
      if (version < 2) progress = migrateProgressV1(progress);
      progress =
        version < 3 ? migrateProgressV2(progress) : migrateProgressV3(progress);
    }
    const pruned = courseIds ? pruneCourses(progress, courseIds) : progress;
    return {
      progress: pruned,
      migrated: upgraded || pruned !== progress,
      upgraded,
    };
  } catch {
    return empty;
  }
}

/** JSON do storage → estado. Qualquer coisa inválida vira estado vazio. */
export function parseProgress(raw: string | null): Progress {
  return loadProgress(raw).progress;
}

/** Guarda só o que está marcado: desmarcar remove a entrada. */
function withFlag(
  record: Record<string, boolean>,
  key: string,
  done: boolean,
): Record<string, boolean> {
  const next = { ...record };
  if (done) next[key] = true;
  else delete next[key];
  return next;
}

export type ProgressStore = ReturnType<typeof createProgressStore>;

/**
 * Estado do progresso lido e gravado em `storage`. Toda leitura e escrita
 * fica em try/catch: se o storage não existir, estiver cheio ou bloqueado, o
 * estado continua funcionando só em memória. Com `courseIds`, cursos salvos
 * que não estão na lista são descartados na leitura.
 */
export function createProgressStore(
  getStorage: () => Storage | null,
  courseIds?: ReadonlySet<string>,
) {
  let state: Progress | null = null;
  const listeners = new Set<() => void>();

  function save(progress: Progress) {
    try {
      getStorage()?.setItem(STORAGE_KEY, serializeProgress(progress));
    } catch {
      // Sem storage: segue em memória.
    }
  }

  /** Guarda o dado antigo como estava. Uma cópia que já existe não muda. */
  function backup(raw: string | null): boolean {
    try {
      const storage = getStorage();
      if (!storage || raw === null) return false;
      if (storage.getItem(BACKUP_KEY) === null) {
        storage.setItem(BACKUP_KEY, raw);
      }
      return true;
    } catch {
      return false;
    }
  }

  function read(): Progress {
    try {
      const raw = getStorage()?.getItem(STORAGE_KEY) ?? null;
      const { progress, migrated, upgraded } = loadProgress(raw, courseIds);
      // Grava já no formato novo (e sem cursos removidos): não roda de novo.
      // Sem a cópia do dado antigo, não grava por cima dele.
      if (migrated && (!upgraded || backup(raw))) save(progress);
      return progress;
    } catch {
      return emptyProgress();
    }
  }

  function emit() {
    listeners.forEach((listener) => listener());
  }

  // Outra aba gravou: relê. key null = localStorage.clear().
  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    state = read();
    emit();
  }

  function getSnapshot(): Progress {
    state ??= read();
    return state;
  }

  function update(change: (current: Progress) => Progress) {
    state = change(getSnapshot());
    save(state);
    emit();
  }

  return {
    getSnapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (listeners.size === 1 && typeof window !== 'undefined') {
        window.addEventListener('storage', onStorage);
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && typeof window !== 'undefined') {
          window.removeEventListener('storage', onStorage);
        }
      };
    },
    setTopic(id: string, done: boolean) {
      update((s) => ({ ...s, topics: withFlag(s.topics, id, done) }));
    },
    setProject(partNumber: string, done: boolean) {
      update((s) => ({
        ...s,
        projects: withFlag(s.projects, partNumber, done),
      }));
    },
    setCourse(id: string, status: CourseStatus) {
      update((s) => {
        const courses = { ...s.courses };
        if (status === 'todo') delete courses[id];
        else courses[id] = status;
        return { ...s, courses };
      });
    },
    setFilter(filter: LevelFilter) {
      update((s) => ({ ...s, filter }));
    },
    setTheme(theme: Theme) {
      update((s) => ({ ...s, theme }));
    },
    /** Zera tópicos, projetos e cursos. Filtro e tema são preferências: ficam. */
    reset() {
      update((s) => ({ ...emptyProgress(), filter: s.filter, theme: s.theme }));
    },
  };
}

function browserStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null; // acessar localStorage pode lançar (cookies bloqueados).
  }
}

// Ids dos itens atuais da Alura. Lidos do arquivo de conteúdo (validado em
// lib/content.ts no build) para não levar o resto do conteúdo ao cliente.
const ALURA_COURSE_IDS: ReadonlySet<string> = new Set(
  aluraCourses.map((course) => course.id),
);

export const progressStore = createProgressStore(
  browserStorage,
  ALURA_COURSE_IDS,
);

// Constante: no servidor e na hidratação o estado é sempre este, igual nos
// dois lados. O salvo entra logo depois, num segundo render.
const SERVER_SNAPSHOT: Progress = Object.freeze(emptyProgress());
const getServerSnapshot = () => SERVER_SNAPSHOT;

/**
 * Progresso salvo. `ready` é false no servidor e durante a hidratação, para
 * distinguir "carregou do storage" de "o usuário acabou de marcar".
 */
export function useProgress(store: ProgressStore = progressStore) {
  const progress = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  );
  return { progress, ready: progress !== SERVER_SNAPSHOT };
}

// ——— Contagens (funções puras) ———

export type Count = { done: number; total: number };

/** O que a contagem de uma parte precisa: o número e os ids dos tópicos. */
export type CountablePart = Pick<Part, 'number'> & {
  topics: readonly Pick<Topic, 'id'>[];
};

/** Tópicos + projeto de uma parte. */
export function partCount(part: CountablePart, progress: Progress): Count {
  const topics = part.topics.filter((t) => progress.topics[t.id]).length;
  const project = progress.projects[part.number] ? 1 : 0;
  return { done: topics + project, total: part.topics.length + 1 };
}

/** Só as partes de uma fase, na mesma ordem. */
export function partsOfPhase<T extends Pick<Part, 'phase'>>(
  parts: readonly T[],
  phase: Part['phase'],
): T[] {
  return parts.filter((part) => part.phase === phase);
}

/** Soma de várias partes, ex.: as de uma etapa. */
export function partsCount(
  parts: readonly CountablePart[],
  progress: Progress,
): Count {
  return parts.reduce(
    (sum, part) => {
      const count = partCount(part, progress);
      return { done: sum.done + count.done, total: sum.total + count.total };
    },
    { done: 0, total: 0 },
  );
}

/**
 * Primeira etapa com tópico ou projeto pendente, ou null se todas estão
 * feitas. É a que fica em destaque na aba Etapas.
 */
export function firstPendingStage<
  T extends { parts: readonly CountablePart[] },
>(items: readonly T[], progress: Progress): T | null {
  return (
    items.find(({ parts }) => {
      const { done, total } = partsCount(parts, progress);
      return done < total;
    }) ?? null
  );
}

export function topicCount(parts: Part[], progress: Progress): Count {
  const topics = parts.flatMap((part) => part.topics);
  return {
    done: topics.filter((t) => progress.topics[t.id]).length,
    total: topics.length,
  };
}

export function projectCount(parts: Part[], progress: Progress): Count {
  return {
    done: parts.filter((part) => progress.projects[part.number]).length,
    total: parts.length,
  };
}

export function levelCounts(
  parts: Part[],
  progress: Progress,
): Record<Level, Count> {
  const counts: Record<Level, Count> = {
    jr: { done: 0, total: 0 },
    pleno: { done: 0, total: 0 },
    senior: { done: 0, total: 0 },
  };
  for (const topic of parts.flatMap((part) => part.topics)) {
    counts[topic.level].total += 1;
    if (progress.topics[topic.id]) counts[topic.level].done += 1;
  }
  return counts;
}
