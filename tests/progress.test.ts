import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { parts } from '@/lib/content';
import {
  createProgressStore,
  emptyProgress,
  fillTemplate,
  levelCounts,
  parseProgress,
  partCount,
  projectCount,
  STORAGE_KEY,
  topicCount,
  useProgress,
} from '@/lib/progress';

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
