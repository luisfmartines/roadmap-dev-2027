// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  currentCourse,
  doneCount,
  matchesOrigin,
  partFromHash,
  sumHours,
  type CourseStatuses,
} from '@/lib/courses';
import {
  courses,
  coursesByPart,
  coursesByPhase,
  coursesByTopic,
  freeCourses,
  hoursByPhase,
  parts,
} from '@/lib/content';
import { originHref, parseOrigin } from '@/lib/useUrlOrigin';

const plan = coursesByPhase(1);

const done = (...ids: string[]): CourseStatuses =>
  Object.fromEntries(ids.map((id) => [id, 'done' as const]));

describe('recortes da lista única', () => {
  it('as partes, em ordem, somam a lista inteira, na ordem do arquivo', () => {
    expect(parts.flatMap((part) => coursesByPart(part.number))).toEqual(
      courses,
    );
  });

  it('um tópico mostra os cursos que o citam, na mesma ordem', () => {
    const list = coursesByTopic('02-fastapi');
    expect(list.map((c) => c.id)).toEqual([
      'api-rest-fastapi-bancodedados-python-web',
      'fastapi-do-zero',
    ]);
  });
});

describe('contagens', () => {
  it('soma só as cargas informadas', () => {
    expect(sumHours([{ hours: 4 }, { hours: null }])).toBe(4);
    expect(sumHours(plan)).toBe(hoursByPhase(1));
  });

  it('conta só os cursos Feito, da Alura e gratuitos', () => {
    const free = plan.find((c) => c.source === 'gratuito')!;
    const statuses: CourseStatuses = {
      ...done(plan[0]!.id, free.id),
      [plan[1]!.id]: 'doing',
    };
    expect(doneCount(plan, statuses)).toEqual({ done: 2, total: plan.length });
  });
});

describe('currentCourse', () => {
  const [first, second] = plan;
  const phase2 = coursesByPhase(2);

  it('sem nada em andamento, é o primeiro A fazer da fase 1', () => {
    expect(currentCourse(courses, {})).toEqual({ course: first, doing: false });
    const next = currentCourse(courses, done(first!.id, second!.id));
    expect(next?.course).toMatchObject({
      id: 'uv-projects',
      source: 'gratuito',
    });
  });

  it('o primeiro Em andamento, na ordem do plano e em qualquer fase, vem antes', () => {
    const later = phase2[0]!;
    expect(currentCourse(courses, { [later.id]: 'doing' })).toEqual({
      course: later,
      doing: true,
    });
    expect(
      currentCourse(courses, { [later.id]: 'doing', [plan[20]!.id]: 'doing' }),
    ).toEqual({ course: plan[20], doing: true });
  });

  it('com a fase 1 toda feita é null, a menos que haja um em andamento', () => {
    const all = done(...plan.map((c) => c.id));
    expect(currentCourse(courses, all)).toBeNull();
    expect(
      currentCourse(courses, { ...all, [phase2[3]!.id]: 'doing' })?.course,
    ).toEqual(phase2[3]);
  });
});

it('partFromHash lê só "#parte-NN"', () => {
  expect(partFromHash('#parte-03')).toBe('03');
  expect(partFromHash('#curso-x')).toBeNull();
  expect(partFromHash('')).toBeNull();
});

describe('filtro de origem', () => {
  it('separa Alura e gratuitos', () => {
    const count = (origin: Parameters<typeof matchesOrigin>[1]) =>
      courses.filter((c) => matchesOrigin(c, origin)).length;
    expect(count('todos')).toBe(courses.length);
    expect(count('gratuitos')).toBe(freeCourses.length);
    expect(count('alura')).toBe(courses.length - freeCourses.length);
  });

  it('lê ?origem= e trata valor desconhecido como "todos"', () => {
    expect(parseOrigin('?origem=gratuitos')).toBe('gratuitos');
    expect(parseOrigin('?origem=alura')).toBe('alura');
    expect(parseOrigin('?origem=outra')).toBe('todos');
    expect(parseOrigin('')).toBe('todos');
  });

  it('troca só o próprio parâmetro, e "todos" o remove', () => {
    const at = (search: string) => ({ pathname: '/alura', search, hash: '' });
    expect(originHref(at(''), 'gratuitos')).toBe('/alura?origem=gratuitos');
    expect(originHref(at('?a=1&origem=alura'), 'gratuitos')).toBe(
      '/alura?a=1&origem=gratuitos',
    );
    expect(originHref(at('?origem=alura'), 'todos')).toBe('/alura');
    expect(originHref({ ...at(''), hash: '#parte-03' }, 'alura')).toBe(
      '/alura?origem=alura#parte-03',
    );
  });
});
