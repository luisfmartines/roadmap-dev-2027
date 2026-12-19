import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { parts } from '@/lib/content';
import { PartSection } from './PartSection';

const part = parts[1]!;

describe('PartSection', () => {
  it('separa os tópicos por lado e mostra o nó e o projeto', () => {
    const { container } = render(
      <PartSection part={part} projectLabel="PROJETO PRÁTICO" />,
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
});
