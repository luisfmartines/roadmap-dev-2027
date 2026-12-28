import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Page from '@/app/alura/page';
import {
  courses,
  coursesByPart,
  coursesByPhase,
  freeCourses,
  parts,
} from '@/lib/content';
import { progressStore, STORAGE_KEY } from '@/lib/progress';

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const plan = coursesByPhase(1);
const [first, second] = plan;

/** Seletor do card na lista; o do "Próximo curso" fica em `next()`. */
const statusOf = (id: string) =>
  within(within(row(id)).getByRole('group', { hidden: true }));
const next = () => screen.getByTestId('next-course');
const mark = (id: string, name: string) =>
  fireEvent.click(statusOf(id).getByRole('button', { name, hidden: true }));
const toggleOf = (part: string) =>
  document.querySelector<HTMLButtonElement>(`#parte-${part} h3 button`)!;
const openParts = () =>
  [...document.querySelectorAll('[id^="parte-"] h3 button')]
    .filter((button) => button.getAttribute('aria-expanded') === 'true')
    .map((button) => button.closest('section')!.id.slice(-2));
const filter = (name: string) =>
  within(
    screen.getByRole('group', { name: 'Filtrar cursos por origem' }),
  ).getByRole('button', { name });
const cardIds = () =>
  screen.getAllByTestId('course-card').map((card) => card.id);
const row = (id: string) => document.getElementById(`curso-${id}`)!;

describe('aba Cursos', () => {
  beforeEach(() => {
    progressStore.reset();
    window.history.replaceState(null, '', '/alura');
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('mostra totais da fase 1, progresso e o próximo curso', () => {
    render(<Page />);
    expect(
      screen.getByText('63 cursos na fase 1 · 393h de cursos da Alura'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('course-progress')).toHaveTextContent(
      '0 de 63 feitos',
    );
    const card = within(next());
    expect(card.getByText('Próximo curso')).toBeInTheDocument();
    expect(card.getByText('Parte 01 · Alura · 12h')).toBeInTheDocument();
    expect(card.getByRole('button', { name: first!.name })).toBeInTheDocument();
    const link = card.getByRole('link', { name: /^Abrir curso/ });
    expect(link).toHaveAttribute('href', first!.url);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('lista os 101 cursos por fase e parte, na ordem do arquivo, um cartão por parte', () => {
    render(<Page />);
    expect(cardIds()).toEqual(courses.map((c) => `curso-${c.id}`));

    const phases = [
      ['Fase 1 · Entrar como júnior', 1],
      ['Fase 2 · Crescer até pleno', 2],
      ['Contínuas', 'continua'],
    ] as const;
    for (const [name, phase] of phases) {
      const own = parts.filter((part) => part.phase === phase);
      const region = screen.getByRole('region', { name });
      expect(
        within(region)
          .getAllByRole('heading', { level: 3 })
          .map((h) => h.textContent),
      ).toEqual(
        own.map(
          (part) =>
            `${part.number} ${part.title} 0 de ${coursesByPart(part.number).length} feitos`,
        ),
      );
      expect(within(region).getAllByTestId('course-card')).toHaveLength(
        coursesByPhase(phase).length,
      );
    }
    expect(screen.getByText('253h de cursos da Alura')).toBeInTheDocument();
    expect(screen.getByText('23h de cursos da Alura')).toBeInTheDocument();
  });

  it('cada card diz a origem e só mostra a carga informada', () => {
    render(<Page />);
    for (const course of courses) {
      const text = within(row(course.id)).getByText(
        course.hours === null
          ? course.origin
          : `${course.origin} · ${course.hours}h`,
      );
      expect(text).toBeInTheDocument();
    }
  });

  it('não tem "Avulso", rótulo de peso, trilha de inglês nem carreira', () => {
    const { container } = render(<Page />);
    for (const name of ['Todos', 'Gratuitos']) {
      fireEvent.click(filter(name));
      expect(container).not.toHaveTextContent(
        /avulso|apoio|aprofundar|só se travar|carga não informada|inglês para dev|carreiras de origem/i,
      );
    }
  });

  it('gratuito usa os mesmos status, conta no progresso e é salvo', () => {
    render(<Page />);
    const free = plan.find((c) => c.source === 'gratuito')!;
    for (const course of [first!, second!, free]) {
      mark(course.id, 'Feito');
    }
    expect(row(free.id)).toHaveAttribute('data-status', 'done');
    expect(screen.getByTestId('course-progress')).toHaveTextContent(
      '3 de 63 feitos',
    );
    expect(next()).toHaveTextContent(plan[3]!.name);
    expect(
      within(document.getElementById('parte-01')!).getByTestId('part-summary'),
    ).toHaveTextContent(`3 de ${coursesByPart('01').length} feitos`);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).courses).toEqual({
      [first!.id]: 'done',
      [second!.id]: 'done',
      [free.id]: 'done',
    });
  });

  it('curso da fase 2 não conta no progresso', () => {
    render(<Page />);
    const [course] = coursesByPhase(2);
    mark(course!.id, 'Feito');
    expect(row(course!.id)).toHaveAttribute('data-status', 'done');
    expect(screen.getByTestId('course-progress')).toHaveTextContent(
      '0 de 63 feitos',
    );
  });

  it('com a fase 1 toda feita mostra o aviso, sem botão, e nada abre', () => {
    for (const course of plan) progressStore.setCourse(course.id, 'done');
    render(<Page />);
    expect(screen.queryByTestId('next-course')).toBeNull();
    expect(screen.queryByText('Abrir curso')).toBeNull();
    expect(screen.getByText('Fase 1 concluída')).toBeInTheDocument();
    expect(openParts()).toEqual([]);
  });

  it('sem carga informada, mostra só a parte e a origem', () => {
    const free = plan.find((c) => c.source === 'gratuito')!;
    progressStore.setCourse(free.id, 'doing');
    render(<Page />);
    expect(
      within(next()).getByText(`Parte ${free.partNumber} · ${free.origin}`),
    ).toBeInTheDocument();
  });

  it('concluir pelo cartão mostra o seguinte no lugar, com o foco no seletor', () => {
    render(<Page />);
    const button = within(next()).getByRole('button', { name: 'Feito' });
    button.focus();
    fireEvent.click(button);
    expect(next()).toHaveTextContent(second!.name);
    expect(row(first!.id)).toHaveAttribute('data-status', 'done');
    expect(within(next()).getByRole('button', { name: 'Feito' })).toHaveFocus();
  });

  it('abre só a parte atual; em andamento vale em qualquer fase', () => {
    const course = coursesByPhase(2)[0]!;
    progressStore.setCourse(course.id, 'doing');
    render(<Page />);
    expect(next()).toHaveTextContent(`Continue de onde parou${course.name}`);
    expect(openParts()).toEqual([course.partNumber]);
  });

  it('abre a parte nova quando a atual muda, sem fechar nenhuma', () => {
    render(<Page />);
    expect(openParts()).toEqual(['01']);
    fireEvent.click(toggleOf('05'));
    expect(openParts()).toEqual(['01', '05']);
    for (const course of coursesByPart('01')) mark(course.id, 'Feito');
    expect(openParts()).toEqual(['01', '02', '05']);
    fireEvent.click(toggleOf('02'));
    expect(openParts()).toEqual(['01', '05']);
  });

  it('o fechado fica inert, ligado ao botão por aria-controls', () => {
    render(<Page />);
    const content = (part: string) =>
      document.getElementById(toggleOf(part).getAttribute('aria-controls')!)!;
    expect(content('01').closest('[inert]')).toBeNull();
    expect(content('02').closest('[inert]')).not.toBeNull();
    expect(content('02')).toContainElement(row(coursesByPart('02')[0]!.id));
  });

  it('o link "#parte-03" abre também a parte pedida', () => {
    window.history.replaceState(null, '', '/alura#parte-03');
    render(<Page />);
    expect(openParts()).toEqual(['01', '03']);
  });

  it('o filtro guarda a origem na URL e troca a lista', () => {
    render(<Page />);
    expect(filter('Todos')).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(filter('Alura'));
    expect(window.location.search).toBe('?origem=alura');
    expect(cardIds()).toEqual(
      courses.filter((c) => c.source === 'alura').map((c) => `curso-${c.id}`),
    );

    fireEvent.click(filter('Gratuitos'));
    expect(window.location.search).toBe('?origem=gratuitos');
    expect(screen.queryByTestId('course-card')).toBeNull();
    expect(screen.getAllByTestId('free-card').map((c) => c.id)).toEqual(
      freeCourses.map((c) => `curso-${c.id}`),
    );

    fireEvent.click(filter('Todos'));
    expect(window.location.search).toBe('');
    expect(cardIds()).toHaveLength(101);
  });

  it('abre direto em ?origem=gratuitos', () => {
    window.history.replaceState(null, '', '/alura?origem=gratuitos');
    render(<Page />);
    expect(filter('Gratuitos')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByTestId('free-card')).toHaveLength(31);
  });

  it('card gratuito mostra os dados e deixa o status fora do link', () => {
    window.history.replaceState(null, '', '/alura?origem=gratuitos');
    render(<Page />);
    const titles = new Map(
      parts.flatMap((p) => p.topics.map((t) => [t.id, t.title])),
    );
    for (const course of freeCourses) {
      const card = within(row(course.id));
      const link = card.getByRole('link');
      expect(link).toHaveAttribute('href', course.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveTextContent(course.name);
      expect(within(link).queryByRole('button')).toBeNull();
      expect(card.getAllByRole('button')).toHaveLength(3);
      expect(card.getByText(course.provider)).toBeInTheDocument();
      expect(card.getByText(course.kind)).toBeInTheDocument();
      expect(
        within(card.getByRole('list', { name: 'Ensina' }))
          .getAllByRole('listitem')
          .map((li) => li.textContent),
      ).toEqual(course.topics.map((id) => titles.get(id)));
      expect(card.queryAllByText('em inglês')).toHaveLength(
        course.language === 'en' ? 1 : 0,
      );
    }
  });

  it('o nome no "Próximo curso" abre a parte e foca o card, saindo do filtro que o esconde', () => {
    vi.useFakeTimers();
    try {
      window.history.replaceState(null, '', '/alura?origem=gratuitos');
      render(<Page />);
      const name = within(next()).getByRole('button', { name: first!.name });
      fireEvent.click(name);
      expect(window.location.search).toBe('');

      fireEvent.click(toggleOf('01'));
      expect(openParts()).toEqual([]);
      fireEvent.click(name);
      expect(openParts()).toEqual(['01']);
      const card = row(first!.id);
      expect(card).toHaveAttribute('data-next');
      expect(within(card).getByRole('link')).toHaveFocus();
      act(() => void vi.runAllTimers());
      expect(card.scrollIntoView).toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
