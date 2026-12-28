import { fireEvent, render, screen, within } from '@testing-library/react';
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { studyByTopic } from '@/lib/alura';
import { aluraCourses, freeResources, parts, site } from '@/lib/content';
import { PartSection } from './PartSection';

const part = parts[1]!;

describe('PartSection', () => {
  it('separa os tópicos por lado e mostra o nó e o projeto', () => {
    const { container } = render(
      <PartSection part={part} labels={site.rotulos} />,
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
    render(<PartSection part={part} labels={site.rotulos} />);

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

  it('abre a parte e o projeto pelo botão, com aria-expanded', () => {
    render(<PartSection part={part} labels={site.rotulos} />);

    const node = screen.getByTestId('part-node');
    fireEvent.click(node);
    expect(node).toHaveAttribute('aria-expanded', 'true');
    const summary = document.getElementById(
      node.getAttribute('aria-controls')!,
    )!;
    expect(summary).toHaveTextContent(part.summary);
    expect(summary.parentElement).not.toHaveAttribute('inert');

    const project = screen.getByTestId('project-block');
    expect(project).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(project);
    expect(project).toHaveAttribute('aria-expanded', 'true');
    for (const requirement of part.project.requirements) {
      expect(screen.getByText(requirement)).toBeInTheDocument();
    }
  });

  it('mostra o tópico aberto com recursos e avisa o clique', () => {
    const onToggle = vi.fn();
    // Nem todo tópico tem recursos próprios: usa um que tenha.
    const topic = part.topics.find((t) => t.resources.length > 0)!;
    const closed = part.topics.find((t) => t.id !== topic.id)!;
    render(
      <PartSection
        part={part}
        labels={site.rotulos}
        openTopicId={topic.id}
        onToggleTopic={onToggle}
      />,
    );

    const button = screen.getByRole('button', { name: topic.title });
    expect(button).toHaveAttribute('aria-expanded', 'true');
    const content = document.getElementById(
      button.getAttribute('aria-controls')!,
    )!;
    expect(content.parentElement).not.toHaveAttribute('inert');
    expect(content).toHaveTextContent(topic.summary);

    const links = within(content).getAllByRole('link');
    expect(links).toHaveLength(topic.resources.length);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    // Os outros tópicos ficam fechados e fora da árvore de acessibilidade.
    const other = screen.getByRole('button', { name: closed.title });
    expect(other).toHaveAttribute('aria-expanded', 'false');
    expect(
      document.getElementById(other.getAttribute('aria-controls')!)!
        .parentElement,
    ).toHaveAttribute('inert');

    fireEvent.click(other);
    expect(onToggle).toHaveBeenCalledWith(closed.id);
  });

  it('mostra "Onde estudar" com link, origem, carga e idioma', () => {
    // Um curso de apoio e um gratuito quaisquer, ligados aqui ao tópico: o
    // teste não depende de quais o conteúdo liga a ele.
    const topic = part.topics[0]!;
    const course = {
      ...aluraCourses.find((c) => c.track === 'apoio')!,
      hours: 8,
      topics: [topic.id],
    };
    const free = {
      ...freeResources.find((r) => r.provider === 'HTTPX')!,
      topics: [topic.id],
    };
    const study = studyByTopic([course], [free]);
    render(
      <PartSection
        part={part}
        labels={site.rotulos}
        openTopicId={topic.id}
        studyByTopic={study}
      />,
    );
    const list = within(
      document.getElementById(`topico-${topic.id}`)!,
    ).getByRole('list', { name: 'Onde estudar' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent(
      'Alura · 8h · português · só se travar no tópico',
    );
    expect(items[1]).toHaveTextContent(
      'HTTPX · grátis · carga não informada · inglês',
    );
    study[topic.id]!.forEach((item, index) => {
      expect(within(items[index]!).getByRole('link')).toHaveAttribute(
        'href',
        item.url,
      );
    });
  });

  it('no nó, resume um curso só no singular e a carga não informada', () => {
    render(
      <PartSection
        part={part}
        labels={site.rotulos}
        alura={{ courses: 1, hours: null }}
      />,
    );
    expect(screen.getByTestId('part-alura')).toHaveTextContent(
      '1 curso da Alura · carga não informada',
    );
  });

  describe('entrada', () => {
    afterEach(() => vi.unstubAllGlobals());

    it('revela a seção uma vez, ao cruzar 15% da tela, com --i escalonado', () => {
      let trigger: (
        entries: Partial<IntersectionObserverEntry>[],
      ) => void = () => {};
      const observe = vi.fn();
      const disconnect = vi.fn();
      const options: (IntersectionObserverInit | undefined)[] = [];
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          constructor(
            callback: (entries: Partial<IntersectionObserverEntry>[]) => void,
            init?: IntersectionObserverInit,
          ) {
            trigger = callback;
            options.push(init);
          }
          observe = observe;
          disconnect = disconnect;
        },
      );

      const { container } = render(
        <PartSection part={part} labels={site.rotulos} />,
      );
      const section = container.querySelector('section')!;
      expect(section).not.toHaveAttribute('data-revealed');
      expect(observe).toHaveBeenCalledWith(section);
      expect(options[0]).toEqual({ threshold: 0.15 });

      act(() => trigger([{ isIntersecting: false }]));
      expect(section).not.toHaveAttribute('data-revealed');

      act(() => trigger([{ isIntersecting: true }]));
      expect(section).toHaveAttribute('data-revealed');
      expect(disconnect).toHaveBeenCalled();

      // Nó = 0, tópicos 1…n na ordem do conteúdo, projeto = n + 1.
      const i = (element: Element | null) =>
        (element as HTMLElement).style.getPropertyValue('--i');
      expect(
        i(screen.getByTestId('part-node').parentElement!.parentElement),
      ).toBe('0');
      part.topics.forEach((topic, index) => {
        const item = document.getElementById(
          `topico-${topic.id}`,
        )!.parentElement;
        expect(i(item)).toBe(String(index + 1));
      });
      expect(
        i(screen.getByTestId('project-block').parentElement!.parentElement),
      ).toBe(String(part.topics.length + 1));
    });
  });
});
