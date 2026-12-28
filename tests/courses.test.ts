// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  doneCount,
  matchesOrigin,
  nextCourse,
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

describe('nextCourse', () => {
  it('é o primeiro que não está Feito, inclusive gratuito', () => {
    expect(nextCourse(plan, {})).toEqual(plan[0]);
    // "Em andamento" ainda não é Feito.
    expect(nextCourse(plan, { [plan[0]!.id]: 'doing' })).toEqual(plan[0]);
    const next = nextCourse(plan, done(plan[0]!.id, plan[1]!.id));
    expect(next).toMatchObject({ id: 'uv-projects', source: 'gratuito' });
  });

  it('é null com a fase 1 toda feita: não passa para a fase 2', () => {
    expect(nextCourse(plan, done(...plan.map((c) => c.id)))).toBeNull();
  });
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
