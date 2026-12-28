// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  aluraSummaryByPart,
  careerCounts,
  coursesByPart,
  doneCount,
  formatHours,
  freeByPart,
  mainCourses,
  nextCourse,
  partFromHash,
  studyByTopic,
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

const main = mainCourses(aluraCourses);
const support = aluraCourses.filter((c) => c.track === 'apoio');

const done = (...ids: string[]): CourseStatuses =>
  Object.fromEntries(ids.map((id) => [id, 'done' as const]));

describe('coursesByPart', () => {
  it('devolve todas as partes em ordem, com principais e apoio separados e em order', () => {
    const groups = coursesByPart(parts, aluraCourses);
    expect(groups.map((g) => g.part.number)).toEqual(
      parts.map((part) => part.number),
    );
    expect(groups.flatMap((g) => g.courses)).toEqual(main);
    expect(groups.flatMap((g) => g.support)).toEqual(support);
    for (const { part, courses, support: extra } of groups) {
      expect(
        [...courses, ...extra].every((c) => c.partNumber === part.number),
      ).toBe(true);
    }
  });

  it('mantém partes sem item, com lista vazia', () => {
    const groups = coursesByPart(parts, []);
    expect(groups).toHaveLength(parts.length);
    expect(groups.every((g) => g.courses.length === 0)).toBe(true);
  });
});

describe('contagens', () => {
  it('soma as horas, sem os itens de carga null', () => {
    expect(sumHours(main)).toBe(aluraTotalHours);
    expect(sumHours([{ hours: 4 }, { hours: null }])).toBe(4);
    expect(sumHours([])).toBe(0);
  });

  it('quando nenhum item informa a carga, diz isso em vez de "0h"', () => {
    const { carga } = site.rotulos;
    expect(sumHours([{ hours: null }])).toBeNull();
    expect(formatHours(null, carga)).toBe('carga não informada');
    expect(formatHours(12, carga)).toBe('12h');
  });

  it('conta só os itens Feito', () => {
    const statuses: CourseStatuses = {
      ...done(aluraCourses[0]!.id),
      [aluraCourses[1]!.id]: 'doing',
    };
    expect(doneCount(main, statuses)).toEqual({
      done: 1,
      total: main.length,
    });
  });

  it('conta um item de duas carreiras para as duas', () => {
    const [a, b] = aluraCareers;
    const shared = { ...main[0]!, careers: [a!.name, b!.name] };
    const counts = careerCounts([a!, b!], [shared], done(shared.id));
    expect(counts[a!.slug]).toEqual({ done: 1, total: 1 });
    expect(counts[b!.slug]).toEqual({ done: 1, total: 1 });
  });

  it('não conta curso de apoio na carreira', () => {
    const course = support.find((c) => !c.careers.includes('Avulso'))!;
    const career = aluraCareers.find((c) => course.careers.includes(c.name))!;
    const count = careerCounts(aluraCareers, aluraCourses, done(course.id))[
      career.slug
    ]!;
    expect(count.done).toBe(0);
    expect(count.total).toBeLessThan(career.courses);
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
  it('é o primeiro principal, pela ordem, que não está Feito', () => {
    expect(nextCourse(aluraCourses, {})?.order).toBe(1);
    const statuses: CourseStatuses = {
      ...done(main[0]!.id, main[2]!.id),
      [main[1]!.id]: 'doing',
    };
    // "Em andamento" ainda não é Feito.
    expect(nextCourse(aluraCourses, statuses)).toEqual(main[1]);
  });

  it('pula os de apoio', () => {
    const part00 = main.filter((c) => c.partNumber === '00');
    const next = nextCourse(aluraCourses, done(...part00.map((c) => c.id)));
    expect(next).toEqual(main.find((c) => c.partNumber === '01'));
  });

  it('segue a ordem mesmo com a lista fora de ordem', () => {
    const reversed = [...aluraCourses].reverse();
    expect(nextCourse(reversed, done(aluraCourses[0]!.id))?.order).toBe(2);
  });

  it('é null quando todo principal está Feito', () => {
    const all = done(...main.map((c) => c.id));
    expect(nextCourse(aluraCourses, all)).toBeNull();
  });
});

describe('aluraSummaryByPart', () => {
  it('conta só os principais e as horas deles por parte', () => {
    const summary = aluraSummaryByPart(aluraCourses);
    expect(Object.keys(summary).sort()).toEqual(parts.map((p) => p.number));
    expect(summary['00']).toEqual({ courses: 3, hours: 34 });
    // Só a trilha de inglês, que não informa a carga.
    expect(summary['11']).toEqual({ courses: 1, hours: null });
    const total = Object.values(summary).reduce((t, s) => t + s.courses, 0);
    expect(total).toBe(main.length);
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

describe('studyByTopic', () => {
  const study = studyByTopic(aluraCourses, freeResources);

  it('dá a cada tópico os cursos e materiais que o citam em topics', () => {
    for (const { id } of parts.flatMap((part) => part.topics)) {
      const urls = [...aluraCourses, ...freeResources]
        .filter((c) => c.topics.includes(id))
        .map((c) => c.url);
      expect(study[id]!.map((item) => item.url).sort(), id).toEqual(
        urls.sort(),
      );
    }
  });

  it('põe principais, depois apoio e por fim os gratuitos', () => {
    expect(
      study['00-desenvolvimento-com-ia']!.map((item) => [
        item.support,
        item.provider,
        item.language,
      ]),
    ).toEqual([
      [false, null, 'pt'],
      [true, null, 'pt'],
      [false, 'Anthropic', 'en'],
    ]);
  });
});

describe('freeByPart', () => {
  it('agrupa todos os gratuitos por parte, sem partes vazias', () => {
    const groups = freeByPart(parts, freeResources);
    expect(groups.flatMap((g) => g.items)).toEqual(freeResources);
    expect(groups.every((g) => g.items.length > 0)).toBe(true);
  });
});
