// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  aluraSummaryByPart,
  careerCounts,
  coursesByPart,
  doneCount,
  groupCourses,
  nextCourse,
  partFromHash,
  resourcesByUrl,
  sumHours,
  type CourseStatuses,
} from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  freeResources,
  parts,
  site,
} from '@/lib/content';

const done = (...ids: string[]): CourseStatuses =>
  Object.fromEntries(ids.map((id) => [id, 'done' as const]));

describe('coursesByPart', () => {
  it('devolve as 14 partes em ordem, com os itens de cada uma em order', () => {
    const groups = coursesByPart(parts, aluraCourses);
    expect(groups.map((g) => g.part.number)).toEqual(
      parts.map((part) => part.number),
    );
    expect(groups.flatMap((g) => g.courses)).toEqual(aluraCourses);
    for (const { part, courses } of groups) {
      expect(courses.every((c) => c.partNumber === part.number)).toBe(true);
    }
  });

  it('mantém partes sem item, com lista vazia', () => {
    const groups = coursesByPart(parts, []);
    expect(groups).toHaveLength(parts.length);
    expect(groups.every((g) => g.courses.length === 0)).toBe(true);
  });
});

describe('groupCourses', () => {
  it('separa Jr, Pleno, Sênior e Avulsos, nessa ordem, sem grupos vazios', () => {
    const part13 = aluraCourses.filter((c) => c.partNumber === '13');
    const groups = groupCourses(part13);
    expect(groups.map((g) => g.key)).toEqual(['jr', 'senior', 'avulsos']);
    // O avulso de nível Pleno fica em Avulsos, não em Pleno.
    expect(groups.at(-1)!.courses.map((c) => c.id)).toEqual([
      'ingles-para-devs',
      'ingles-avancado',
    ]);
    expect(groups.flatMap((g) => g.courses)).toHaveLength(part13.length);
  });
});

describe('contagens', () => {
  it('soma as horas, contando zero para carga null', () => {
    expect(sumHours(aluraCourses)).toBe(aluraTotalHours);
    expect(sumHours([{ hours: 4 }, { hours: null }])).toBe(4);
  });

  it('conta só os itens Feito', () => {
    const statuses: CourseStatuses = {
      ...done(aluraCourses[0]!.id),
      [aluraCourses[1]!.id]: 'doing',
    };
    expect(doneCount(aluraCourses, statuses)).toEqual({ done: 1, total: 106 });
  });

  it('conta um item de duas carreiras para as duas', () => {
    const git = aluraCourses.find(
      (c) => c.id === 'git-github-compartilhando-colaborando-projetos',
    )!;
    expect(git.careers).toEqual(['Back-End Node.js', 'Back-End Python']);

    const counts = careerCounts(aluraCareers, aluraCourses, done(git.id));
    expect(counts['desenvolvimento-backend-nodejs']).toEqual({
      done: 1,
      total: 32,
    });
    expect(counts['desenvolvimento-backend-python']).toEqual({
      done: 1,
      total: 6,
    });
    expect(counts['devops-engineering']).toEqual({ done: 0, total: 10 });
  });

  it('fecha 100% de cada carreira quando tudo está Feito', () => {
    const all = done(...aluraCourses.map((c) => c.id));
    for (const [slug, count] of Object.entries(
      careerCounts(aluraCareers, aluraCourses, all),
    )) {
      expect(count.done, slug).toBe(count.total);
    }
  });
});

describe('nextCourse', () => {
  it('é o primeiro item, pela ordem, que não está Feito', () => {
    expect(nextCourse(aluraCourses, {})?.order).toBe(1);
    const statuses: CourseStatuses = {
      ...done(aluraCourses[0]!.id, aluraCourses[2]!.id),
      [aluraCourses[1]!.id]: 'doing',
    };
    // "Em andamento" ainda não é Feito.
    expect(nextCourse(aluraCourses, statuses)?.order).toBe(2);
  });

  it('segue a ordem mesmo com a lista fora de ordem', () => {
    const reversed = [...aluraCourses].reverse();
    expect(nextCourse(reversed, done(aluraCourses[0]!.id))?.order).toBe(2);
  });

  it('é null quando tudo está Feito', () => {
    const all = done(...aluraCourses.map((c) => c.id));
    expect(nextCourse(aluraCourses, all)).toBeNull();
  });
});

describe('aluraSummaryByPart', () => {
  it('conta itens e horas por parte', () => {
    const summary = aluraSummaryByPart(aluraCourses);
    expect(Object.keys(summary).sort()).toEqual(parts.map((p) => p.number));
    expect(summary['00']).toEqual({ courses: 6, hours: 56 });
    const total = Object.values(summary).reduce((t, s) => t + s.courses, 0);
    expect(total).toBe(106);
  });
});

describe('partFromHash', () => {
  it('lê só "#parte-NN"', () => {
    expect(partFromHash('#parte-03')).toBe('03');
    expect(partFromHash('#parte-3')).toBeNull();
    expect(partFromHash('#topico-03')).toBeNull();
    expect(partFromHash('')).toBeNull();
  });
});

describe('resourcesByUrl', () => {
  it('acha os complementos gratuitos nas partes, na ordem pedida', () => {
    expect(freeResources.map((r) => r.url)).toEqual(
      site.alura.complementos.urls,
    );
    expect(freeResources).toHaveLength(7);
  });

  it('lança quando a URL não existe em parts', () => {
    expect(() => resourcesByUrl(parts, ['https://nao-existe.dev'])).toThrow(
      'https://nao-existe.dev',
    );
  });
});
