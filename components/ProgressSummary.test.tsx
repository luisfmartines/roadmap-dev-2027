import { act, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { parts, site } from '@/lib/content';
import { progressStore } from '@/lib/progress';
import type { Part } from '@/lib/schema';
import { ProgressSummary } from './ProgressSummary';

const labels = site.rotulos.progresso;
const chips = () =>
  within(screen.getByRole('group', { name: labels.filtro.rotulo }))
    .getAllByRole('button')
    .map((chip) => chip.textContent);

describe('ProgressSummary', () => {
  beforeEach(() => progressStore.reset());

  it('esconde o filtro e o contador Sênior quando nenhum tópico é Sênior', () => {
    render(<ProgressSummary parts={parts} labels={labels} />);
    expect(chips()).toEqual(['Todos', 'Jr', 'Pleno']);
    expect(screen.queryByText(/Sênior/)).not.toBeInTheDocument();
    expect(screen.getByText('Jr 0/62')).toBeInTheDocument();
  });

  it('conta só a fase 1 no topo', () => {
    const phase2 = parts.find((part) => part.phase === 2)!;
    const continuous = parts.find((part) => part.phase === 'continua')!;
    for (const part of [phase2, continuous]) {
      progressStore.setTopic(part.topics[0]!.id, true);
      progressStore.setProject(part.number, true);
    }
    render(<ProgressSummary parts={parts} labels={labels} />);
    const bar = screen.getByRole('progressbar', { name: labels.barraTotal });
    expect(bar).toHaveAttribute('aria-valuemax', '70');
    expect(bar).toHaveAttribute('aria-valuenow', '0');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      '0 de 62 tópicos · 0 de 8 projetos',
    );

    act(() => progressStore.setTopic(parts[0]!.topics[0]!.id, true));
    expect(bar).toHaveAttribute('aria-valuenow', '1');
  });

  it('volta a mostrar os dois se algum tópico for Sênior', () => {
    const withSenior: Part[] = structuredClone(parts);
    withSenior[0]!.topics[0]!.level = 'senior';
    render(<ProgressSummary parts={withSenior} labels={labels} />);
    expect(chips()).toEqual(['Todos', 'Jr', 'Pleno', 'Sênior']);
    expect(screen.getByText('Jr 0/61 · Sênior 0/1')).toBeInTheDocument();
  });
});
