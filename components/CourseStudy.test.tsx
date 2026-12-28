import { fireEvent, render, screen, within } from '@testing-library/react';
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

const statusOf = (name: string) =>
  within(screen.getByRole('group', { name: `Status de ${name}` }));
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
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `Próximo curso1. ${first!.name}`,
    );
  });

  it('lista os 101 cursos por fase e parte, na ordem do arquivo e sem recolher nada', () => {
    const { container } = render(<Page />);
    expect(cardIds()).toEqual(courses.map((c) => `curso-${c.id}`));
    expect(container.querySelector('[aria-expanded], [inert]')).toBeNull();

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
      ).toEqual(own.map((part) => `${part.number} ${part.title}`));
      expect(within(region).getAllByTestId('course-card')).toHaveLength(
        coursesByPhase(phase).length,
      );
    }
    expect(
      screen.getByText('253h de cursos da Alura · escolha o que precisar'),
    ).toBeInTheDocument();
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
      fireEvent.click(
        statusOf(course.name).getByRole('button', { name: 'Feito' }),
      );
    }
    expect(row(free.id)).toHaveAttribute('data-status', 'done');
    expect(screen.getByTestId('course-progress')).toHaveTextContent(
      '3 de 63 feitos',
    );
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `4. ${plan[3]!.name}`,
    );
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
    fireEvent.click(
      statusOf(course!.name).getByRole('button', { name: 'Feito' }),
    );
    expect(row(course!.id)).toHaveAttribute('data-status', 'done');
    expect(screen.getByTestId('course-progress')).toHaveTextContent(
      '0 de 63 feitos',
    );
  });

  it('troca o botão por um aviso quando a fase 1 está toda feita', () => {
    for (const course of plan) progressStore.setCourse(course.id, 'done');
    render(<Page />);
    expect(screen.queryByTestId('next-course')).toBeNull();
    expect(
      screen.getByText('Fase 1 toda feita. Bom trabalho!'),
    ).toBeInTheDocument();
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

  it('"Próximo curso" rola e foca o card, saindo do filtro que o esconde', () => {
    window.history.replaceState(null, '', '/alura?origem=gratuitos');
    render(<Page />);
    fireEvent.click(screen.getByTestId('next-course'));
    expect(window.location.search).toBe('');
    const card = row(first!.id);
    expect(card).toHaveAttribute('data-next');
    expect(card.scrollIntoView).toHaveBeenCalled();
    expect(within(card).getByRole('link')).toHaveFocus();
  });
});
