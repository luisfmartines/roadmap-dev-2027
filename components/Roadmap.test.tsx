import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { continuousTrack, parts, site } from '@/lib/content';
import { Roadmap } from './Roadmap';

const replace = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace }) }));

const [a, b] = parts[1]!.topics;
const other = parts[2]!.topics[0]!;
const button = (title: string) => screen.getByRole('button', { name: title });

describe('Roadmap', () => {
  beforeEach(() => {
    replace.mockClear();
    window.history.replaceState(null, '', '/');
  });
  afterEach(() => vi.useRealTimers());

  it('separa as fases com título e conta a 2 e as contínuas à parte', () => {
    render(<Roadmap parts={parts} labels={site.rotulos} />);
    const headings = screen.getAllByTestId('phase-heading');
    expect(headings.map((el) => el.textContent)).toEqual([
      'Fase 1 · Entrar como júnior',
      'Fase 2 · Crescer até pleno (escolha o que precisar)0 de 33 tópicos · 0 de 6 projetos',
      'Contínuas0 de 7 tópicos · 0 de 2 projetos',
    ]);
    const nodes = screen.getAllByTestId('part-node');
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    for (const [heading, after] of [
      [headings[1]!, 8],
      [headings[2]!, 14],
    ] as const) {
      expect(follows(nodes[after - 1]!, heading)).toBe(true);
      expect(follows(heading, nodes[after]!)).toBe(true);
    }
    expect(nodes[0]).toHaveTextContent('Etapa 01');
    expect(nodes[8]).toHaveTextContent('Módulo 09');
    expect(nodes[14]).toHaveTextContent('Trilha 15');
  });

  it('"Ver tópicos" da trilha abre o primeiro tópico da parte 15', () => {
    render(
      <Roadmap parts={parts} labels={site.rotulos} track={continuousTrack} />,
    );
    const first = parts.find((p) => p.number === '15')!.topics[0]!;
    const link = screen.getByRole('link', {
      name: /^Ver tópicos\s*da trilha 15$/,
    });
    expect(link).toHaveAttribute('href', `?topic=${first.id}`);
    fireEvent.click(link);
    expect(button(first.title)).toHaveAttribute('aria-expanded', 'true');
  });

  it('abre um tópico por parte e grava o atual na URL', () => {
    render(<Roadmap parts={parts} labels={site.rotulos} />);

    fireEvent.click(button(a!.title));
    expect(button(a!.title)).toHaveAttribute('aria-expanded', 'true');
    expect(replace).toHaveBeenLastCalledWith(`/?topic=${a!.id}`, {
      scroll: false,
    });

    fireEvent.click(button(b!.title));
    expect(button(a!.title)).toHaveAttribute('aria-expanded', 'false');
    expect(button(b!.title)).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(button(other.title));
    expect(button(b!.title)).toHaveAttribute('aria-expanded', 'true');
    expect(button(other.title)).toHaveAttribute('aria-expanded', 'true');
  });

  it('fecha pelo clique e pelo Esc, removendo ?topic=', () => {
    render(<Roadmap parts={parts} labels={site.rotulos} />);

    fireEvent.click(button(a!.title));
    window.history.replaceState(null, '', `/?topic=${a!.id}`);
    fireEvent.click(button(a!.title));
    expect(button(a!.title)).toHaveAttribute('aria-expanded', 'false');
    expect(replace).toHaveBeenLastCalledWith('/', { scroll: false });

    fireEvent.click(button(a!.title));
    window.history.replaceState(null, '', `/?topic=${a!.id}`);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button(a!.title)).toHaveAttribute('aria-expanded', 'false');
    expect(replace).toHaveBeenLastCalledWith('/', { scroll: false });
  });

  it('abre o tópico de ?topic= ao carregar e rola até ele', () => {
    vi.useFakeTimers();
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.history.replaceState(null, '', `/?topic=${other.id}`);

    render(<Roadmap parts={parts} labels={site.rotulos} />);
    expect(button(other.title)).toHaveAttribute('aria-expanded', 'true');

    act(() => vi.runAllTimers());
    expect(scrollIntoView).toHaveBeenCalledWith(
      expect.objectContaining({ block: 'center' }),
    );
    expect(replace).not.toHaveBeenCalled();
  });

  it('ignora ?topic= com id desconhecido', () => {
    window.history.replaceState(null, '', '/?topic=99-nada');
    render(<Roadmap parts={parts} labels={site.rotulos} />);
    expect(
      screen
        .queryAllByRole('button', { expanded: true })
        .filter((el) => el.closest('article')),
    ).toHaveLength(0);
    expect(replace).not.toHaveBeenCalled();
  });

  it('Esc fecha primeiro o nó ou o projeto em foco e só depois o tópico', () => {
    render(<Roadmap parts={parts} labels={site.rotulos} />);
    fireEvent.click(button(a!.title));

    for (const testId of ['part-node', 'project-block']) {
      const trigger = screen.getAllByTestId(testId)[1]!;
      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      fireEvent.keyDown(trigger, { key: 'Escape' });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveFocus();
      expect(button(a!.title)).toHaveAttribute('aria-expanded', 'true');
    }

    // Nada mais aberto no bloco em foco: o Esc chega ao roadmap.
    fireEvent.keyDown(screen.getAllByTestId('project-block')[1]!, {
      key: 'Escape',
    });
    expect(button(a!.title)).toHaveAttribute('aria-expanded', 'false');
  });

  describe('abaixo de 768px', () => {
    // O jsdom não tem matchMedia nem o modal do <dialog>.
    beforeEach(() => {
      vi.stubGlobal('matchMedia', (query: string) => ({
        matches: query.includes('max-width'),
        addEventListener: () => {},
        removeEventListener: () => {},
      }));
      HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
      };
      HTMLDialogElement.prototype.close = function () {
        this.open = false;
      };
    });
    afterEach(() => vi.unstubAllGlobals());

    it('abre o tópico no painel, não no cartão, e o fecha com Esc', () => {
      render(<Roadmap parts={parts} labels={site.rotulos} />);
      const trigger = button(a!.title);
      fireEvent.click(trigger);

      const panel = screen.getByRole('dialog', { name: a!.title });
      expect(panel).toHaveTextContent(a!.summary);
      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
      expect(trigger).toHaveAttribute('aria-controls', panel.id);
      expect(trigger.closest('article')).not.toHaveTextContent(a!.summary);

      fireEvent.keyDown(panel, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    });

    it('fechar o painel não faz surgir outro tópico aberto antes', () => {
      render(<Roadmap parts={parts} labels={site.rotulos} />);
      fireEvent.click(button(a!.title));
      // Outra parte, como se aberta no desktop antes de estreitar a janela.
      fireEvent.click(button(other.title));
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(button(a!.title)).toHaveAttribute('aria-expanded', 'false');
    });
  });
});
