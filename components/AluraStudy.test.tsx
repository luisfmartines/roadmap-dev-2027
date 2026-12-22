import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { coursesByPart } from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  parts,
  site,
} from '@/lib/content';
import { progressStore, STORAGE_KEY } from '@/lib/progress';
import { AluraStudy } from './AluraStudy';

const first = aluraCourses[0]!;
const second = aluraCourses[1]!;

function renderStudy() {
  return render(
    <AluraStudy
      sections={coursesByPart(parts, aluraCourses)}
      courses={aluraCourses}
      careers={aluraCareers}
      totalHours={aluraTotalHours}
      labels={site.alura}
      newTabLabel={site.rotulos.novaAba}
    />,
  );
}

const toggle = (part: string) =>
  document.getElementById(`parte-${part}-titulo`)!;
const statusOf = (name: string) =>
  within(screen.getByRole('group', { name: `Status de ${name}` }));
const careerBar = (slug: string) =>
  within(screen.getByTestId(`career-${slug}`)).getByRole('progressbar');

describe('AluraStudy', () => {
  beforeEach(() => {
    progressStore.reset();
    window.location.hash = '';
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('mostra totais, progresso geral e o próximo item', () => {
    renderStudy();
    expect(screen.getByText('106 itens · 1038h')).toBeInTheDocument();
    expect(screen.getByTestId('alura-progress')).toHaveTextContent(
      '0 de 106 feitos',
    );
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `Próximo curso1. ${first.name}`,
    );
  });

  it('lista as 9 carreiras, com a principal em destaque e a nota de cada uma', () => {
    renderStudy();
    for (const career of aluraCareers) {
      const card = screen.getByTestId(`career-${career.slug}`);
      expect(card).toHaveTextContent(career.note);
      expect(
        within(card).getByRole('link', { name: new RegExp(career.name) }),
      ).toHaveAttribute('href', career.url);
    }
    const main = aluraCareers.find((c) => c.role === 'principal')!;
    expect(screen.getByTestId(`career-${main.slug}`)).toHaveAttribute(
      'data-principal',
    );
    expect(screen.getByTestId(`career-${main.slug}`)).toHaveTextContent(
      `0 de ${main.courses} cursos`,
    );
  });

  it('tem uma seção por parte, recolhida, menos a do próximo item', () => {
    renderStudy();
    for (const part of parts) {
      expect(document.getElementById(`parte-${part.number}`)).not.toBeNull();
      expect(toggle(part.number)).toHaveAttribute(
        'aria-expanded',
        part.number === first.partNumber ? 'true' : 'false',
      );
    }
    expect(toggle('00')).toHaveTextContent('0 de 6 feitos · 56h');
  });

  it('mostra subtítulos por nível e selos de carreira e nível', () => {
    renderStudy();
    fireEvent.click(toggle('13'));
    const section = within(document.getElementById('parte-13')!);
    expect(
      section.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toEqual(['Jr', 'Sênior', 'Avulsos']);
    expect(section.getAllByText('Node · N1').length).toBeGreaterThan(0);
    expect(
      section.getAllByText('Avulso', { selector: '[aria-hidden]' }),
    ).toHaveLength(2);
  });

  it('marcar Feito atualiza a carreira, o geral e o próximo item, e salva', () => {
    renderStudy();
    expect(careerBar('devops-engineering')).toHaveAttribute(
      'aria-valuenow',
      '0',
    );

    fireEvent.click(
      statusOf(first.name).getByRole('button', { name: 'Feito' }),
    );

    expect(careerBar('devops-engineering')).toHaveAttribute(
      'aria-valuenow',
      '1',
    );
    expect(screen.getByTestId('alura-progress')).toHaveTextContent(
      '1 de 106 feitos',
    );
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `2. ${second.name}`,
    );
    expect(toggle('00')).toHaveTextContent('1 de 6 feitos');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).courses).toEqual({
      [first.id]: 'done',
    });
  });

  it('um item de duas carreiras conta para as duas', () => {
    const git = aluraCourses.find((c) => c.careers.length === 2)!;
    progressStore.setCourse(git.id, 'done');
    renderStudy();
    const [a, b] = git.careers.map(
      (name) => aluraCareers.find((c) => c.name === name)!.slug,
    );
    expect(careerBar(a!)).toHaveAttribute('aria-valuenow', '1');
    expect(careerBar(b!)).toHaveAttribute('aria-valuenow', '1');
  });

  it('"Próximo curso" abre a seção fechada, rola e foca o item', () => {
    for (const course of aluraCourses.filter((c) => c.partNumber === '00')) {
      progressStore.setCourse(course.id, 'done');
    }
    renderStudy();
    const next = aluraCourses.find((c) => c.partNumber === '01')!;
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(toggle('01'));
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(screen.getByTestId('next-course'));
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'true');
    const row = document.getElementById(`curso-${next.id}`)!;
    expect(row).toHaveAttribute('data-next');
    expect(row.scrollIntoView).toHaveBeenCalled();
    expect(within(row).getByRole('link')).toHaveFocus();
  });

  it('abre a seção do hash "#parte-NN"', () => {
    window.location.hash = '#parte-07';
    renderStudy();
    expect(toggle('07')).toHaveAttribute('aria-expanded', 'true');
  });

  it('troca o botão por um aviso quando tudo está Feito', () => {
    for (const course of aluraCourses) {
      progressStore.setCourse(course.id, 'done');
    }
    renderStudy();
    expect(screen.queryByTestId('next-course')).toBeNull();
    expect(screen.getByText(site.alura.topo.tudoFeito)).toBeInTheDocument();
  });
});
