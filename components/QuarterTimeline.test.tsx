import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parts, quarters, site } from '@/lib/content';
import { progressStore } from '@/lib/progress';
import { quarterParts } from '@/lib/quarters';
import { QuarterTimeline } from './QuarterTimeline';

const labels = site.trimestres;
const items = quarters.map((quarter) => ({
  quarter,
  parts: quarterParts(quarter, parts),
}));

const trigger = (id: string) =>
  screen.getByRole('button', { name: new RegExp(`^${id}\\b`) });

describe('QuarterTimeline', () => {
  beforeEach(() => progressStore.reset());
  afterEach(() => vi.useRealTimers());

  it('mostra os 4 trimestres fechados, com nó e cartão', () => {
    render(<QuarterTimeline items={items} labels={labels} />);
    expect(screen.getAllByTestId('quarter-node')).toHaveLength(4);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    for (const { quarter } of items) {
      expect(trigger(quarter.id)).toHaveAttribute('aria-expanded', 'false');
    }
  });

  it('abre o cartão com chips das partes, cursos, entregável e marcos', () => {
    render(<QuarterTimeline items={items} labels={labels} />);
    const q1 = items[0]!;
    fireEvent.click(trigger('Q1'));
    expect(trigger('Q1')).toHaveAttribute('aria-expanded', 'true');

    const card = document.getElementById(
      trigger('Q1').getAttribute('aria-controls')!,
    )!;
    const links = within(card).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      q1.parts.map((part) => `/?topic=${part.topics[0]!.id}`),
    );
    expect(card).toHaveTextContent(q1.quarter.deliverable);
    for (const milestone of q1.quarter.milestones) {
      expect(card).toHaveTextContent(milestone);
    }
    for (const course of q1.quarter.courses) {
      expect(card).toHaveTextContent(course);
    }
  });

  it('Esc fecha o cartão e devolve o foco ao botão', () => {
    render(<QuarterTimeline items={items} labels={labels} />);
    fireEvent.click(trigger('Q2'));
    const content = document.getElementById(
      trigger('Q2').getAttribute('aria-controls')!,
    )!;
    const link = within(content).getAllByRole('link')[0]!;
    link.focus();
    fireEvent.keyDown(link, { key: 'Escape' });
    expect(trigger('Q2')).toHaveAttribute('aria-expanded', 'false');
    expect(trigger('Q2')).toHaveFocus();
  });

  it('destaca o trimestre atual com o selo "Agora"', () => {
    vi.useFakeTimers({ now: new Date(labels.ano, 7, 10), toFake: ['Date'] });
    render(<QuarterTimeline items={items} labels={labels} />);
    expect(screen.getAllByText(labels.agora)).toHaveLength(1);
    expect(trigger('Q3')).toHaveTextContent(labels.agora);
    expect(trigger('Q3').closest('article')).toHaveAttribute('data-current');
  });

  it('mostra o progresso das partes vinculadas', () => {
    const q2 = items[1]!;
    const [first] = q2.parts;
    progressStore.setTopic(first!.topics[0]!.id, true);
    progressStore.setProject(first!.number, true);
    render(<QuarterTimeline items={items} labels={labels} />);

    const bar = screen.getByRole('progressbar', {
      name: `Progresso das partes de ${q2.quarter.id}`,
    });
    const total = q2.parts.reduce((sum, p) => sum + p.topics.length + 1, 0);
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAttribute('aria-valuemax', String(total));
    expect(bar).toHaveAttribute(
      'aria-valuetext',
      `2 de ${total} itens das partes`,
    );
  });
});
