import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { aluraCourses } from '@/content/alura';
import type { Level, Part, Topic } from './schema';
import { STORAGE_KEY } from './storageKey';
import { THEMES, type Theme } from './theme';

export { STORAGE_KEY };
// Reexportado: os componentes de cliente já importam daqui.
export { fillTemplate } from './template';

export const LEVEL_FILTERS = ['todos', 'jr', 'pleno', 'senior'] as const;
export type LevelFilter = (typeof LEVEL_FILTERS)[number];
export type CourseStatus = 'todo' | 'doing' | 'done';

export type Progress = {
  /** id do tópico → feito. */
  topics: Record<string, boolean>;
  /** Número da parte ("00"…"13") → projeto feito. */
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
// `schemaVersion`. Sem ele (ou com outro valor), o dado é da numeração antiga
// das partes (v1) e é migrado ao ler. O resultado é gravado com
// schemaVersion 2, então a migração roda uma vez só.

export const PROGRESS_SCHEMA_VERSION = 2;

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
 * precisa ser gravado de volta. Qualquer coisa inválida vira estado vazio,
 * sem migração.
 */
export function loadProgress(
  raw: string | null,
  courseIds?: ReadonlySet<string>,
): {
  progress: Progress;
  migrated: boolean;
} {
  if (!raw) return { progress: emptyProgress(), migrated: false };
  try {
    const data: unknown = JSON.parse(raw);
    const result = progressSchema.safeParse(data);
    if (!result.success) return { progress: emptyProgress(), migrated: false };
    const version =
      typeof data === 'object' && data !== null && 'schemaVersion' in data
        ? data.schemaVersion
        : undefined;
    const current = version === PROGRESS_SCHEMA_VERSION;
    const progress = current ? result.data : migrateProgressV1(result.data);
    const pruned = courseIds ? pruneCourses(progress, courseIds) : progress;
    return { progress: pruned, migrated: !current || pruned !== progress };
  } catch {
    return { progress: emptyProgress(), migrated: false };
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

  function read(): Progress {
    try {
      const { progress, migrated } = loadProgress(
        getStorage()?.getItem(STORAGE_KEY) ?? null,
        courseIds,
      );
      // Grava já no formato novo (e sem cursos removidos): não roda de novo.
      if (migrated) save(progress);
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

/** Soma de várias partes, ex.: as de um trimestre. */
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
