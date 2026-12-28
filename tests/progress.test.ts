import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { courses, freeCourses, parts } from '@/lib/content';
import {
  BACKUP_KEY,
  createProgressStore,
  emptyProgress,
  fillTemplate,
  levelCounts,
  loadProgress,
  migrateProgressV1,
  migrateProgressV2,
  migrateProgressV3,
  parseProgress,
  partCount,
  pruneCourses,
  projectCount,
  STORAGE_KEY,
  topicCount,
  useProgress,
  V2_TO_V4_TOPICS,
  V3_TO_V4_TOPICS,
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
        schemaVersion: 4,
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

describe('migração do progresso salvo (v1 → v2 → v4 e v3 → v4)', () => {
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

  const v3 = {
    topics: {
      '00-git-pull-requests': true,
      '07-componentes-hooks-estado': true,
      '03-fastapi': true,
      '05-embeddings': true,
      '08-mcp': true,
      '00-http-json': true, // sai
    },
    projects: { '00': true, '05': true },
    courses: { 'nodejs-event-loop': 'doing' },
    filter: 'pleno',
    theme: 'dark',
  };

  const v4 = {
    topics: {
      '01-git-pull-requests': true,
      '04-componentes-hooks-estado': true,
      '02-fastapi': true,
      '05-embeddings': true,
      '06-mcp': true,
    },
    // O número das partes mudou de assunto: nenhum projeto continua.
    projects: {},
    courses: { 'nodejs-event-loop': 'doing' },
    filter: 'pleno',
    theme: 'dark',
  };

  it('v1 → v2: troca os prefixos de uma vez, sem encadear, e descarta o que saiu', () => {
    expect(migrateProgressV1(v1 as unknown as Progress)).toEqual(v2);
  });

  it('v2 → v4: troca os ids pelo mapa e descarta projetos e o que saiu', () => {
    expect(migrateProgressV2(v2 as unknown as Progress)).toEqual(v4);
  });

  it('v3 → v4: troca os ids pelo mapa e descarta projetos e o que saiu', () => {
    expect(migrateProgressV3(v3 as unknown as Progress)).toEqual(v4);
  });

  it('lê dado da v1, da v2 e da v3 já como v4', () => {
    expect(parseProgress(JSON.stringify(v1))).toEqual(v4);
    for (const saved of [
      { schemaVersion: 2, ...v2 },
      { schemaVersion: 3, ...v3 },
    ]) {
      expect(loadProgress(JSON.stringify(saved))).toEqual({
        progress: v4,
        migrated: true,
        upgraded: true,
      });
    }
  });

  it('v2 → v4: o filtro Sênior, que sumiu, vira Todos', () => {
    const progress: Progress = { ...emptyProgress(), filter: 'senior' };
    expect(migrateProgressV2(progress).filter).toBe('todos');
  });

  it.each([
    ['v2', V2_TO_V4_TOPICS, 58],
    ['v3', V3_TO_V4_TOPICS, 73],
  ])(
    '%s → v4: todo id do mapa vira um tópico que existe, sem fusões',
    (_, map, size) => {
      const current = new Set(parts.flatMap((p) => p.topics.map((t) => t.id)));
      const targets = Object.values(map);
      expect(targets).toHaveLength(size);
      expect(new Set(targets).size).toBe(size);
      expect(targets.filter((id) => !current.has(id))).toEqual([]);
    },
  );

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
    const v2Progress = migrateProgressV1({ ...emptyProgress(), topics });
    // 106 antigos − 6 de Next.js − Bedrock − 1 da fusão na parte 01.
    expect(Object.keys(v2Progress.topics)).toHaveLength(98);

    const migrated = Object.keys(migrateProgressV2(v2Progress).topics);
    expect(migrated.length).toBeGreaterThan(0);
    expect(migrated.filter((id) => !current.has(id))).toEqual([]);
  });

  it('grava com schemaVersion 4 e não migra de novo', () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(v1) });

    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v4);
    const saved = JSON.parse(storage.getItem(STORAGE_KEY)!);
    expect(saved).toEqual({ schemaVersion: 4, ...v4 });

    // Relido, o 04-componentes-hooks-estado da v4 não é descartado.
    expect(loadProgress(storage.getItem(STORAGE_KEY))).toEqual({
      progress: v4,
      migrated: false,
      upgraded: false,
    });
    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v4);
  });

  it('toda gravação já sai com schemaVersion 4', () => {
    const storage = memoryStorage();
    createProgressStore(() => storage).setTopic('06-mcp', true);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!)).toMatchObject({
      schemaVersion: 4,
      topics: { '06-mcp': true },
    });
  });

  it('migra em memória mesmo se não conseguir gravar', () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(v1) });
    storage.setItem = () => {
      throw new DOMException('cheio', 'QuotaExceededError');
    };
    expect(createProgressStore(() => storage).getSnapshot()).toEqual(v4);
  });

  describe('com um progresso da v2 já salvo', () => {
    const old = JSON.stringify({
      schemaVersion: 2,
      topics: {
        '09-fastapi': true, // muda
        '02-design-apis-rest': true, // fica
        '07-kafka': true, // sai
      },
      projects: { '00': true, '09': true },
      courses: { 'nodejs-event-loop': 'done' },
      filter: 'jr',
    });

    it('troca um id, mantém outro, tira o que saiu e zera os projetos', () => {
      const storage = memoryStorage({ [STORAGE_KEY]: old });
      createProgressStore(() => storage).getSnapshot();
      expect(JSON.parse(storage.getItem(STORAGE_KEY)!)).toEqual({
        schemaVersion: 4,
        topics: { '02-fastapi': true, '02-design-apis-rest': true },
        projects: {},
        courses: { 'nodejs-event-loop': 'done' },
        filter: 'jr',
      });
    });

    it('antes de gravar, copia o dado antigo, igual, em "roadmap:v1:antes-v4"', () => {
      const storage = memoryStorage({ [STORAGE_KEY]: old });
      const writes: string[] = [];
      const setItem = storage.setItem;
      storage.setItem = (key, value) => {
        writes.push(key);
        setItem(key, value);
      };
      createProgressStore(() => storage).getSnapshot();
      expect(writes).toEqual(['roadmap:v1:antes-v4', 'roadmap:v1']);
      expect(storage.getItem(BACKUP_KEY)).toBe(old);
    });

    it('não troca uma cópia que já existe', () => {
      const storage = memoryStorage({
        [STORAGE_KEY]: old,
        [BACKUP_KEY]: 'primeira cópia',
      });
      createProgressStore(() => storage).getSnapshot();
      expect(storage.getItem(BACKUP_KEY)).toBe('primeira cópia');
    });

    it('se a cópia falhar, não grava por cima do dado antigo', () => {
      const storage = memoryStorage({ [STORAGE_KEY]: old });
      const setItem = storage.setItem;
      storage.setItem = (key, value) => {
        if (key === BACKUP_KEY) {
          throw new DOMException('cheio', 'QuotaExceededError');
        }
        setItem(key, value);
      };
      const snapshot = createProgressStore(() => storage).getSnapshot();
      expect(snapshot.topics).toEqual({
        '02-fastapi': true,
        '02-design-apis-rest': true,
      });
      expect(storage.getItem(STORAGE_KEY)).toBe(old);
    });
  });

  // Um id que muda, um que fica e um que sai, em cada versão.
  it.each([
    {
      versao: 'v1, sem schemaVersion',
      raw: {
        topics: {
          '08-fastapi': true, // 09-fastapi na v2: muda
          '02-design-apis-rest': true, // fica
          '11-kafka': true, // sai
        },
      },
      topics: { '02-fastapi': true, '02-design-apis-rest': true },
    },
    {
      versao: 'v2',
      raw: {
        schemaVersion: 2,
        topics: {
          '06-iam': true, // muda
          '02-autenticacao-autorizacao': true, // fica
          '07-kafka': true, // sai
        },
      },
      topics: { '03-iam': true, '02-autenticacao-autorizacao': true },
    },
    {
      versao: 'v3',
      raw: {
        schemaVersion: 3,
        topics: {
          '03-fastapi': true, // muda
          '05-embeddings': true, // fica
          '00-http-json': true, // sai
        },
      },
      topics: { '02-fastapi': true, '05-embeddings': true },
    },
  ])(
    '$versao: grava o resultado e a cópia, zera projetos e não mexe em courses',
    ({ raw, topics }) => {
      const courses = { 'nodejs-event-loop': 'doing' };
      const old = JSON.stringify({
        ...raw,
        projects: { '02': true },
        courses,
        filter: 'jr',
      });
      const storage = memoryStorage({ [STORAGE_KEY]: old });
      createProgressStore(() => storage).getSnapshot();
      expect(JSON.parse(storage.getItem(STORAGE_KEY)!)).toEqual({
        schemaVersion: 4,
        topics,
        projects: {},
        courses,
        filter: 'jr',
      });
      expect(storage.getItem(BACKUP_KEY)).toBe(old);
    },
  );

  it('não altera um progresso que já está na v4', () => {
    // Ids que os mapas A e B trocariam ou tirariam, se rodassem.
    const raw = JSON.stringify({
      schemaVersion: 4,
      topics: { '03-iam': true, '09-lgpd': true, '05-chat-streaming': true },
      projects: { '01': true, '09': true },
      courses: { 'nodejs-event-loop': 'done' },
      filter: 'pleno',
    });
    const storage = memoryStorage({ [STORAGE_KEY]: raw });
    const snapshot = createProgressStore(() => storage).getSnapshot();
    expect(snapshot).toMatchObject({
      topics: { '03-iam': true, '09-lgpd': true, '05-chat-streaming': true },
      projects: { '01': true, '09': true },
    });
    expect(storage.getItem(STORAGE_KEY)).toBe(raw);
    expect(storage.getItem(BACKUP_KEY)).toBeNull();
  });

  it('não faz cópia de dado que já é da v4', () => {
    const storage = memoryStorage({
      [STORAGE_KEY]: JSON.stringify({
        schemaVersion: 4,
        ...emptyProgress(),
        courses: { 'curso-que-saiu': 'done' },
      }),
    });
    createProgressStore(() => storage, new Set()).getSnapshot();
    expect(storage.getItem(BACKUP_KEY)).toBeNull();
  });

  it('não migra dado de uma versão mais nova que a atual', () => {
    const raw = JSON.stringify({
      schemaVersion: 5,
      ...emptyProgress(),
      topics: { '06-mcp': true },
    });
    expect(loadProgress(raw)).toMatchObject({
      progress: { topics: { '06-mcp': true } },
      migrated: false,
    });
  });

  it('não grava nada quando não há o que migrar', () => {
    const storage = memoryStorage();
    createProgressStore(() => storage).getSnapshot();
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
  });
});

describe('cursos que saíram de content/cursos.ts', () => {
  const ids = new Set(courses.map((course) => course.id));
  const [first, second] = courses;
  const saved: { schemaVersion: number } & Progress = {
    schemaVersion: 4,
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

  it('mantém também o status dos gratuitos, na lista usada pelo site', () => {
    const free = freeCourses[0]!;
    const storage = memoryStorage({
      [STORAGE_KEY]: JSON.stringify({
        ...saved,
        courses: {
          [free.id]: 'doing',
          'ingles-para-devs': 'done',
        },
      }),
    });
    const snapshot = createProgressStore(() => storage, ids).getSnapshot();
    expect(snapshot.courses).toEqual({ [free.id]: 'doing' });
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
    expect(projectCount(parts, progress)).toEqual({ done: 1, total: 16 });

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
