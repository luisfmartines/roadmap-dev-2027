import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { aluraCourses, parts } from '@/lib/content';
import {
  createProgressStore,
  emptyProgress,
  fillTemplate,
  levelCounts,
  loadProgress,
  migrateProgressV1,
  parseProgress,
  partCount,
  pruneCourses,
  projectCount,
  STORAGE_KEY,
  topicCount,
  useProgress,
  type Progress,
} from '@/lib/progress';
import { V1_TOPIC_IDS } from './fixtures/v1TopicIds';

/** Storage em memória, como o localStorage. */
function memoryStorage(initial: Record<string, string> = {}): Storage {
  const data = new Map(Object.entries(initial));
  return {
    get length() {
      return data.size;
    },
    key: (i) => [...data.keys()][i] ?? null,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, String(value)),
    removeItem: (key) => void data.delete(key),
    clear: () => data.clear(),
  };
}

/** Storage em que tudo lança, como com cookies bloqueados ou cota cheia. */
function brokenStorage(): Storage {
  const fail = () => {
    throw new DOMException('bloqueado', 'SecurityError');
  };
  return {
    length: 0,
    key: fail,
    getItem: fail,
    setItem: fail,
    removeItem: fail,
    clear: fail,
  };
}

const part = parts[0]!;
const topic = part.topics[0]!;

describe('progresso', () => {
  it('marca um tópico e grava em "roadmap:v1"', () => {
    const storage = memoryStorage();
    const store = createProgressStore(() => storage);

    store.setTopic(topic.id, true);

    expect(store.getSnapshot().topics[topic.id]).toBe(true);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!).topics).toEqual({
      [topic.id]: true,
    });
    // Outra instância (recarregar a página) lê o mesmo estado.
    const reloaded = createProgressStore(() => storage);
    expect(reloaded.getSnapshot().topics[topic.id]).toBe(true);
  });

  it('desmarca e remove a entrada', () => {
    const storage = memoryStorage();
    const store = createProgressStore(() => storage);

    store.setTopic(topic.id, true);
    store.setProject(part.number, true);
    store.setTopic(topic.id, false);
    store.setProject(part.number, false);

    expect(store.getSnapshot().topics).toEqual({});
    expect(store.getSnapshot().projects).toEqual({});
  });

  it('com o storage quebrado não lança e segue em memória', () => {
    const store = createProgressStore(brokenStorage);

    expect(() => store.getSnapshot()).not.toThrow();
    expect(store.getSnapshot()).toEqual(emptyProgress());

    expect(() => store.setTopic(topic.id, true)).not.toThrow();
    expect(store.getSnapshot().topics[topic.id]).toBe(true);
    expect(() => store.reset()).not.toThrow();
    expect(store.getSnapshot().topics).toEqual({});
  });

  it('sem storage algum (getStorage lança) também funciona', () => {
    const store = createProgressStore(() => {
      throw new Error('sem window');
    });
    store.setCourse('nestjs', 'doing');
    expect(store.getSnapshot().courses).toEqual({ nestjs: 'doing' });
  });

  it('ignora a chave antiga e JSON inválido', () => {
    const old = memoryStorage({
      roadmap: JSON.stringify({ topics: { [topic.id]: true } }),
      'roadmap:v0': JSON.stringify({ topics: { [topic.id]: true } }),
    });
    expect(createProgressStore(() => old).getSnapshot()).toEqual(
      emptyProgress(),
    );

    expect(parseProgress('{quebrado')).toEqual(emptyProgress());
    expect(parseProgress('null')).toEqual(emptyProgress());
  });

  it('um campo inválido não apaga os outros', () => {
    const progress = parseProgress(
      JSON.stringify({
        topics: { [topic.id]: true },
        courses: { x: 'talvez' },
        filter: 'estagiario',
      }),
    );
    expect(progress.topics).toEqual({ [topic.id]: true });
    expect(progress.courses).toEqual({});
    expect(progress.filter).toBe('todos');
  });

  it('zera o progresso e mantém o filtro', () => {
    const store = createProgressStore(() => memoryStorage());
    store.setTopic(topic.id, true);
    store.setProject(part.number, true);
    store.setCourse('nestjs', 'done');
    store.setFilter('pleno');

    store.reset();

    expect(store.getSnapshot()).toEqual({
      ...emptyProgress(),
      filter: 'pleno',
    });
  });

  it('avisa os inscritos e relê no evento storage de outra aba', () => {
    const storage = memoryStorage();
    const store = createProgressStore(() => storage);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.setTopic(topic.id, true);
    expect(listener).toHaveBeenCalledTimes(1);

    // Outra aba desmarcou.
    storage.setItem(STORAGE_KEY, JSON.stringify(emptyProgress()));
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));
    expect(listener).toHaveBeenCalledTimes(2);
    expect(store.getSnapshot().topics).toEqual({});

    // Chaves de outros apps não interessam.
    window.dispatchEvent(new StorageEvent('storage', { key: 'outra' }));
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('useProgress acompanha o store', () => {
    const store = createProgressStore(() => memoryStorage());
    const { result } = renderHook(() => useProgress(store));
    expect(result.current.ready).toBe(true);

    act(() => store.setTopic(topic.id, true));
    expect(result.current.progress.topics[topic.id]).toBe(true);
  });
});

describe('migração do progresso salvo (v1 → v2)', () => {
  /** Progresso gravado pela versão com a numeração antiga das partes. */
  const v1 = {
    topics: {
      '00-git-pull-requests': true,
      // Viraram um tópico só (01-componentes-hooks-estado).
      '01-hooks-regras': true,
      '02-nestjs': true,
      // Antiga parte 07, de Next.js: não existe mais.
      '07-app-router-server-components': true,
      '07-deploy-vercel': true,
      '08-fastapi': true,
      '09-embeddings': true,
      '10-mcp': true,
      '10-amazon-bedrock': true,
      '11-kafka': true,
    },
    projects: { '00': true, '07': true, '08': true, '10': true, '11': true },
    courses: { 'nodejs-event-loop': 'doing' },
    filter: 'pleno',
    theme: 'dark',
  };

  const v2 = {
    topics: {
      '00-git-pull-requests': true,
      '01-componentes-hooks-estado': true,
      '02-express-nestjs': true,
      '09-fastapi': true,
      '10-embeddings': true,
      '11-mcp': true,
      '07-kafka': true,
    },
    projects: { '00': true, '09': true, '11': true, '07': true },
    courses: { 'nodejs-event-loop': 'doing' },
    filter: 'pleno',
    theme: 'dark',
  };

  it('troca os prefixos de uma vez, sem encadear, e descarta o que saiu', () => {
    expect(parseProgress(JSON.stringify(v1))).toEqual(v2);
  });

  it('no tópico que juntou dois, vale o mais avançado dos antigos', () => {
    const merged = '01-componentes-hooks-estado';
    const from = (topics: Record<string, boolean>) =>
      migrateProgressV1({ ...emptyProgress(), topics }).topics;

    expect(from({ '01-componentes-props-estado': true })).toEqual({
      [merged]: true,
    });
    expect(
      from({ '01-componentes-props-estado': false, '01-hooks-regras': true }),
    ).toEqual({ [merged]: true });
    expect(from({ '01-hooks-regras': false })).toEqual({});
  });

  it('leva todo tópico da v1 a um tópico que existe, menos os removidos', () => {
    const current = new Set(parts.flatMap((p) => p.topics.map((t) => t.id)));
    const topics = Object.fromEntries(V1_TOPIC_IDS.map((id) => [id, true]));
    const migrated = Object.keys(
      migrateProgressV1({ ...emptyProgress(), topics }).topics,
    );

    expect(migrated.filter((id) => !current.has(id))).toEqual([]);
    // 106 antigos − 6 de Next.js − Bedrock − 1 da fusão na parte 01.
    expect(migrated).toHaveLength(98);
  });

  it('grava com schemaVersion 2 e não migra de novo', () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(v1) });

    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v2);
    const saved = JSON.parse(storage.getItem(STORAGE_KEY)!);
    expect(saved).toEqual({ schemaVersion: 2, ...v2 });

    // Relido, o 09-fastapi da v2 continua 09-, e não vira 10-.
    expect(loadProgress(storage.getItem(STORAGE_KEY))).toEqual({
      progress: v2,
      migrated: false,
    });
    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v2);
  });

  it('toda gravação já sai com schemaVersion 2', () => {
    const storage = memoryStorage();
    createProgressStore(() => storage).setTopic('08-java-moderno', true);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!)).toMatchObject({
      schemaVersion: 2,
      topics: { '08-java-moderno': true },
    });
  });

  it('migra em memória mesmo se não conseguir gravar', () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(v1) });
    storage.setItem = () => {
      throw new DOMException('cheio', 'QuotaExceededError');
    };
    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v2);
  });

  it('não grava nada quando não há o que migrar', () => {
    const storage = memoryStorage();
    createProgressStore(() => storage).getSnapshot();
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
  });
});

describe('cursos que saíram de content/alura.ts', () => {
  const ids = new Set(aluraCourses.map((course) => course.id));
  const [first, second] = aluraCourses;
  const saved: { schemaVersion: number } & Progress = {
    schemaVersion: 2,
    ...emptyProgress(),
    topics: { [topic.id]: true },
    courses: {
      [first!.id]: 'done',
      [second!.id]: 'doing',
      'curso-que-saiu': 'done',
      'outro-que-saiu': 'doing',
    },
  };

  it('descarta só os ids que não existem mais e mantém o status dos outros', () => {
    const progress: Progress = { ...emptyProgress(), courses: saved.courses };
    expect(pruneCourses(progress, ids).courses).toEqual({
      [first!.id]: 'done',
      [second!.id]: 'doing',
    });
  });

  it('devolve o mesmo objeto quando não há o que descartar', () => {
    const progress: Progress = {
      ...emptyProgress(),
      courses: { [first!.id]: 'done' },
    };
    expect(pruneCourses(progress, ids)).toBe(progress);
  });

  it('descarta na leitura, grava o resultado e não mexe nos tópicos', () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(saved) });
    const snapshot = createProgressStore(() => storage, ids).getSnapshot();
    expect(snapshot.courses).toEqual({
      [first!.id]: 'done',
      [second!.id]: 'doing',
    });
    expect(snapshot.topics).toEqual({ [topic.id]: true });
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!).courses).toEqual(
      snapshot.courses,
    );
  });

  it('não regrava quando todos os cursos salvos existem', () => {
    const raw = JSON.stringify({
      ...saved,
      courses: { [first!.id]: 'done' },
    });
    expect(loadProgress(raw, ids).migrated).toBe(false);
  });

  it('sem lista de ids, não descarta nada', () => {
    expect(loadProgress(JSON.stringify(saved)).progress.courses).toEqual(
      saved.courses,
    );
  });
});

describe('contagens', () => {
  const progress = {
    ...emptyProgress(),
    topics: Object.fromEntries(part.topics.map((t) => [t.id, true])),
    projects: { [part.number]: true },
  };

  it('parte conta tópicos + projeto', () => {
    expect(partCount(part, emptyProgress())).toEqual({
      done: 0,
      total: part.topics.length + 1,
    });
    expect(partCount(part, progress)).toEqual({
      done: part.topics.length + 1,
      total: part.topics.length + 1,
    });
  });

  it('totais do topo e por nível', () => {
    const all = parts.flatMap((p) => p.topics);
    expect(topicCount(parts, progress)).toEqual({
      done: part.topics.length,
      total: all.length,
    });
    expect(projectCount(parts, progress)).toEqual({ done: 1, total: 14 });

    const levels = levelCounts(parts, progress);
    expect(levels.jr.total + levels.pleno.total + levels.senior.total).toBe(
      all.length,
    );
    expect(levels.jr.done + levels.pleno.done + levels.senior.done).toBe(
      part.topics.length,
    );
  });

  it('fillTemplate troca os marcadores', () => {
    expect(fillTemplate('Marcar {titulo} como feito', { titulo: 'Git' })).toBe(
      'Marcar Git como feito',
    );
    expect(fillTemplate('{a}/{b}', { a: 1 })).toBe('1/{b}');
  });
});
