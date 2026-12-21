import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parts, site } from '@/lib/content';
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
