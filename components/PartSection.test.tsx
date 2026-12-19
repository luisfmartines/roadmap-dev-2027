import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { parts, site } from '@/lib/content';
import { PartSection } from './PartSection';

const part = parts[1]!;

describe('PartSection', () => {
  it('separa os tópicos por lado e mostra o nó e o projeto', () => {
    const { container } = render(
      <PartSection
        part={part}
        projectLabel="PROJETO PRÁTICO"
        levelLabels={site.rotulos.niveis}
      />,
    );

    for (const side of ['left', 'right'] as const) {
      const column = container.querySelector<HTMLElement>(
        `[data-side="${side}"]`,
      );
      const expected = part.topics
        .filter((topic) => topic.side === side)
        .map((topic) => topic.title);
      const titles = within(column!)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent);
      expect(titles).toEqual(expected);
    }

    const node = screen.getByTestId('part-node');
    expect(node).toHaveTextContent(part.number);
    expect(node).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('PROJETO PRÁTICO')).toBeInTheDocument();
    expect(screen.getByText(part.project.title)).toBeInTheDocument();
  });

  it('mostra o selo de nível de cada tópico com nome acessível', () => {
    render(
      <PartSection
        part={part}
        projectLabel="PROJETO PRÁTICO"
        levelLabels={site.rotulos.niveis}
      />,
    );

    const nomes = { jr: 'Júnior', pleno: 'Pleno', senior: 'Sênior' };
    const siglas = { jr: 'JR', pleno: 'PLENO', senior: 'SÊNIOR' };
    const selos = screen.getAllByRole('img', { name: /^Nível: / });
    // No DOM vem a coluna da esquerda inteira e depois a da direita.
    const emOrdem = [
      ...part.topics.filter((topic) => topic.side === 'left'),
      ...part.topics.filter((topic) => topic.side === 'right'),
    ];
    expect(selos).toHaveLength(emOrdem.length);
    emOrdem.forEach((topic, index) => {
      expect(selos[index]).toHaveAccessibleName(`Nível: ${nomes[topic.level]}`);
      expect(selos[index]).toHaveTextContent(siglas[topic.level]);
    });
  });
});
