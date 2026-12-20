import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { aluraCourses, site } from '@/lib/content';
import { progressStore, STORAGE_KEY } from '@/lib/progress';
import { CourseTable } from './CourseTable';

const labels = site.alura.cursos;
const courses = aluraCourses.filter((course) => course.partNumber === '02');
const first = courses[0]!;

function renderTable() {
  return render(
    <>
      <h2 id="titulo">Parte</h2>
      <CourseTable
        courses={courses}
        labels={labels}
        newTabLabel={site.rotulos.novaAba}
        labelledBy="titulo"
      />
    </>,
  );
}

const group = (name: string) =>
  screen.getByRole('group', { name: `Status de ${name}` });

describe('CourseTable', () => {
  beforeEach(() => progressStore.reset());

  it('lista os cursos com link em nova aba, selo da carreira e carga vazia como "—"', () => {
    renderTable();
    expect(screen.getByRole('table', { name: 'Parte' })).toBeInTheDocument();
    const link = screen.getByRole('link', { name: new RegExp(first.name) });
    expect(link).toHaveAttribute('href', first.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getAllByText(labels.semCarga)).toHaveLength(
      courses.filter((course) => !course.hours).length,
    );
    expect(screen.getAllByText('Back-End Node.js · N1').length).toBeGreaterThan(
      0,
    );
    expect(screen.getByText('Avulso')).toBeInTheDocument();
  });

  it('começa em "A fazer" e grava o status escolhido no storage', () => {
    renderTable();
    const status = within(group(first.name));
    expect(status.getByRole('button', { name: 'A fazer' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    fireEvent.click(status.getByRole('button', { name: 'Em andamento' }));
    expect(
      status.getByRole('button', { name: 'Em andamento' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(progressStore.getSnapshot().courses[first.id]).toBe('doing');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).courses).toEqual({
      [first.id]: 'doing',
    });

    fireEvent.click(status.getByRole('button', { name: 'Feito' }));
    expect(progressStore.getSnapshot().courses[first.id]).toBe('done');

    // Voltar para "A fazer" remove a entrada.
    fireEvent.click(status.getByRole('button', { name: 'A fazer' }));
    expect(progressStore.getSnapshot().courses).toEqual({});
  });
});
