import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { parts, site, stages } from '@/lib/content';
import { progressStore } from '@/lib/progress';
import { stageParts } from '@/lib/stages';
import { StageTimeline } from './StageTimeline';

const labels = site.etapas;
const items = stages.map((stage) => ({
  stage,
  parts: stageParts(stage.partNumbers, parts),
}));

const trigger = (number: number) =>
  screen.getByRole('button', { name: new RegExp(`^Etapa ${number}\\b`) });

const content = (number: number) =>
  document.getElementById(trigger(number).getAttribute('aria-controls')!)!;

describe('StageTimeline', () => {
  beforeEach(() => progressStore.reset());

  it('mostra as 4 etapas fechadas, com nó, cartão e o "avance quando"', () => {
    render(<StageTimeline items={items} labels={labels} />);
    expect(screen.getAllByTestId('stage-node')).toHaveLength(4);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    for (const { stage } of items) {
      expect(trigger(stage.number)).toHaveAttribute('aria-expanded', 'false');
      expect(trigger(stage.number)).toHaveTextContent(stage.title);
      expect(screen.getByText(stage.advanceWhen)).toBeInTheDocument();
    }
  });

  it('abre o cartão com chips das partes, cursos, entregável e marcos', () => {
    render(<StageTimeline items={items} labels={labels} />);
    const second = items[1]!;
    fireEvent.click(trigger(2));
    expect(trigger(2)).toHaveAttribute('aria-expanded', 'true');

    const links = within(content(2)).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      second.parts.map((part) => `/?topic=${part.topics[0]!.id}`),
    );
    expect(content(2)).toHaveTextContent(second.stage.deliverable);
    expect(content(2)).toHaveTextContent('Começar as candidaturas');
    for (const course of second.stage.courses) {
      expect(content(2)).toHaveTextContent(course);
    }
  });

  it('não mostra o bloco de marcos em etapa sem marco', () => {
    render(<StageTimeline items={items} labels={labels} />);
    expect(within(content(1)).queryByText(labels.marcos)).toBeNull();
    expect(within(content(2)).getByText(labels.marcos)).toBeInTheDocument();
  });

  it('Esc fecha o cartão e devolve o foco ao botão', () => {
    render(<StageTimeline items={items} labels={labels} />);
    fireEvent.click(trigger(2));
    const link = within(content(2)).getAllByRole('link')[0]!;
    link.focus();
    fireEvent.keyDown(link, { key: 'Escape' });
    expect(trigger(2)).toHaveAttribute('aria-expanded', 'false');
    expect(trigger(2)).toHaveFocus();
  });

  it('destaca com "Agora" só a primeira etapa com item pendente', () => {
    for (const part of items[0]!.parts) {
      progressStore.setProject(part.number, true);
      for (const { id } of part.topics) progressStore.setTopic(id, true);
    }
    render(<StageTimeline items={items} labels={labels} />);
    expect(screen.getAllByText(labels.agora)).toHaveLength(1);
    expect(trigger(2)).toHaveTextContent(labels.agora);
    expect(trigger(2).closest('article')).toHaveAttribute('data-current');
  });

  it('mostra o progresso das partes vinculadas', () => {
    const second = items[1]!;
    const [first] = second.parts;
    progressStore.setTopic(first!.topics[0]!.id, true);
    progressStore.setProject(first!.number, true);
    render(<StageTimeline items={items} labels={labels} />);

    const bar = screen.getByRole('progressbar', {
      name: 'Progresso das partes da etapa 2',
    });
    const total = second.parts.reduce((sum, p) => sum + p.topics.length + 1, 0);
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAttribute('aria-valuemax', String(total));
    expect(bar).toHaveAttribute(
      'aria-valuetext',
      `2 de ${total} itens das partes`,
    );
  });
});
