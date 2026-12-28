import { render, screen, within } from '@testing-library/react';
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
    expect(screen.getByText('Jr 0/67 · Pleno 0/13')).toBeInTheDocument();
  });

  it('volta a mostrar os dois se algum tópico for Sênior', () => {
    const withSenior: Part[] = structuredClone(parts);
    withSenior[0]!.topics[0]!.level = 'senior';
    render(<ProgressSummary parts={withSenior} labels={labels} />);
    expect(chips()).toEqual(['Todos', 'Jr', 'Pleno', 'Sênior']);
    expect(
      screen.getByText('Jr 0/66 · Pleno 0/13 · Sênior 0/1'),
    ).toBeInTheDocument();
  });
});
