import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { parts, site } from '@/lib/content';
import { progressStore } from '@/lib/progress';
import { ProgressSummary } from './ProgressSummary';

const labels = site.rotulos.progresso;

describe('ProgressSummary', () => {
  beforeEach(() => progressStore.reset());

  it('mostra só a contagem e a barra, sem filtro nem contagem por nível', () => {
    render(<ProgressSummary parts={parts} labels={labels} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByText(/Jr|Pleno/)).toBeNull();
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
});
