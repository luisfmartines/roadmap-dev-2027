import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import type { Level, Part, Topic } from './schema';
import { STORAGE_KEY } from './storageKey';
import { THEMES, type Theme } from './theme';

export { STORAGE_KEY };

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

/** JSON do storage → estado. Qualquer coisa inválida vira estado vazio. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress();
  try {
    const result = progressSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : emptyProgress();
  } catch {
    return emptyProgress();
  }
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
 * estado continua funcionando só em memória.
 */
export function createProgressStore(getStorage: () => Storage | null) {
  let state: Progress | null = null;
  const listeners = new Set<() => void>();

  function read(): Progress {
    try {
      return parseProgress(getStorage()?.getItem(STORAGE_KEY) ?? null);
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
    try {
      getStorage()?.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Sem storage: segue em memória.
    }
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

export const progressStore = createProgressStore(browserStorage);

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

/** Troca cada {nome} do texto pelo valor correspondente. */
export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
