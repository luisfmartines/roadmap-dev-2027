import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { parts, site, stages } from '@/lib/content';
import { progressStore } from '@/lib/progress';
import { stageParts } from '@/lib/stages';
import { StageTimeline } from './StageTimeline';

const labels = site.etapas;
const items = stages.map((stage) => ({
  stage,
  parts: stageParts([stage.number], parts),
}));

const trigger = (number: string) =>
  screen.getByRole('button', { name: new RegExp(`^Etapa ${number}\\b`) });

const content = (number: string) =>
  document.getElementById(trigger(number).getAttribute('aria-controls')!)!;

describe('StageTimeline', () => {
  beforeEach(() => progressStore.reset());

  it('mostra as 8 etapas fechadas, com nó, entregável e "avance quando"', () => {
    render(<StageTimeline items={items} labels={labels} />);
    expect(screen.getAllByTestId('stage-node')).toHaveLength(8);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(8);
    for (const { stage } of items) {
      const button = trigger(stage.number);
      expect(button).toHaveAttribute('aria-expanded', 'false');
      expect(button).toHaveTextContent(stage.title);
      // Fora do bloco recolhido: visíveis com o cartão fechado.
      for (const text of [stage.deliverable, stage.advanceWhen]) {
        const element = screen.getByText(text);
        expect(element.closest('[inert]')).toBeNull();
      }
    }
  });

  it('abre o cartão com o link da parte e os cursos', () => {
    render(<StageTimeline items={items} labels={labels} />);
    const second = items[1]!;
    fireEvent.click(trigger('02'));
    expect(trigger('02')).toHaveAttribute('aria-expanded', 'true');

    const links = within(content('02')).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      `/?topic=${second.parts[0]!.topics[0]!.id}`,
    ]);
    for (const course of second.stage.courses) {
      expect(content('02')).toHaveTextContent(course);
    }
  });

  it('mostra o marco logo depois da etapa 05, e só nela', () => {
    render(<StageTimeline items={items} labels={labels} />);
    const milestone = screen.getByTestId('stage-milestone');
    expect(milestone).toHaveTextContent('Comece a se candidatar toda semana');
    expect(milestone.closest('li')).toContainElement(trigger('05'));
  });

  it('Esc fecha o cartão e devolve o foco ao botão', () => {
    render(<StageTimeline items={items} labels={labels} />);
    fireEvent.click(trigger('02'));
    const link = within(content('02')).getAllByRole('link')[0]!;
    link.focus();
    fireEvent.keyDown(link, { key: 'Escape' });
    expect(trigger('02')).toHaveAttribute('aria-expanded', 'false');
    expect(trigger('02')).toHaveFocus();
  });

  it('destaca com "Agora" só a primeira etapa com item pendente', () => {
    for (const part of items[0]!.parts) {
      progressStore.setProject(part.number, true);
      for (const { id } of part.topics) progressStore.setTopic(id, true);
    }
    render(<StageTimeline items={items} labels={labels} />);
    expect(screen.getAllByText(labels.agora)).toHaveLength(1);
    expect(trigger('02')).toHaveTextContent(labels.agora);
    expect(trigger('02').closest('article')).toHaveAttribute('data-current');
  });

  it('mostra o progresso da etapa', () => {
    const second = items[1]!;
    const [first] = second.parts;
    progressStore.setTopic(first!.topics[0]!.id, true);
    progressStore.setProject(first!.number, true);
    render(<StageTimeline items={items} labels={labels} />);

    const bar = screen.getByRole('progressbar', {
      name: 'Progresso da etapa 02',
    });
    const total = second.parts.reduce((sum, p) => sum + p.topics.length + 1, 0);
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAttribute('aria-valuemax', String(total));
    expect(bar).toHaveAttribute('aria-valuetext', `2 de ${total} itens`);
  });
});
